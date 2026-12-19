import { Router } from 'express';
import crypto from 'node:crypto';
import { readDb, writeDb } from '../data/store.js';
import { getPool, hasDatabase, mapProductRow } from '../data/db.js';

const router = Router();
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'zyvo-backend',
    storage: hasDatabase() ? 'postgresql' : 'json',
    timestamp: new Date().toISOString()
  });
});

router.get('/brand', (_req, res) => {
  const db = readDb();
  res.json(db.brand);
});

router.get(
  '/products',
  asyncHandler(async (req, res) => {
    const { category, search, featured, rentable } = req.query;
    let items = [];

    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products ORDER BY created_at DESC');
      items = rows.map(mapProductRow);
    } else {
      items = readDb().products;
    }

    if (category && category !== 'all') {
      items = items.filter((item) => item.category === category);
    }
    if (featured === 'true') {
      items = items.filter((item) => item.featured);
    }
    if (rentable === 'true') {
      items = items.filter((item) => item.isRentable);
    }
    if (search && String(search).trim()) {
      const q = String(search).trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    res.json({ count: items.length, items });
  })
);

router.get(
  '/products/:id',
  asyncHandler(async (req, res) => {
    let product = null;
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products WHERE id = $1', [req.params.id]);
      if (rows[0]) product = mapProductRow(rows[0]);
    } else {
      product = readDb().products.find((p) => p.id === req.params.id);
    }
    if (!product) return res.status(404).json({ error: 'Piece not found' });
    res.json(product);
  })
);

router.get(
  '/custom-sets',
  asyncHandler(async (_req, res) => {
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM custom_sets ORDER BY created_at DESC');
      return res.json({
        count: rows.length,
        items: rows.map((r) => ({
          id: r.id,
          setName: r.set_name,
          mode: r.mode,
          rentalDays: r.rental_days,
          items: r.items,
          rawTotal: r.raw_total,
          discountRate: Number(r.discount_rate),
          discountAmount: r.discount_amount,
          finalTotal: r.final_total,
          customerName: r.customer_name,
          customerPhone: r.customer_phone,
          customerEmail: r.customer_email,
          eventDate: r.event_date,
          notes: r.notes,
          status: r.status,
          createdAt: r.created_at
        }))
      });
    }
    const db = readDb();
    res.json({ count: db.customSets.length, items: db.customSets });
  })
);

router.post(
  '/custom-sets',
  asyncHandler(async (req, res) => {
    const {
      setName,
      mode = 'buy',
      rentalDays = 3,
      productIds = [],
      customerName,
      customerPhone,
      customerEmail,
      eventDate,
      notes
    } = req.body || {};

    if (!Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ error: 'Please select at least one jewellery piece for My Bridal Set.' });
    }

    let allProducts = [];
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products');
      allProducts = rows.map(mapProductRow);
    } else {
      allProducts = readDb().products;
    }

    const selectedProducts = productIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean);

    if (selectedProducts.length === 0) {
      return res.status(400).json({ error: 'No valid products found in selection.' });
    }

    const days = Math.max(1, Number(rentalDays) || 3);
    const rawTotal = selectedProducts.reduce(
      (sum, p) => sum + (mode === 'rent' ? p.rentalPricePerDay * days : p.price),
      0
    );
    const discountRate = selectedProducts.length >= 2 ? 0.1 : 0;
    const discountAmount = Math.round(rawTotal * discountRate);
    const finalTotal = rawTotal - discountAmount;

    const entry = {
      id: `MBS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      setName: (setName && String(setName).trim()) || 'My Signature Bridal Set',
      mode: mode === 'rent' ? 'rent' : 'buy',
      rentalDays: mode === 'rent' ? days : null,
      items: selectedProducts.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        rentalPricePerDay: p.rentalPricePerDay,
        image: p.image
      })),
      rawTotal,
      discountRate,
      discountAmount,
      finalTotal,
      customerName: customerName || '',
      customerPhone: customerPhone || '',
      customerEmail: customerEmail || '',
      eventDate: eventDate || '',
      notes: notes || '',
      status: 'curated',
      createdAt: new Date().toISOString()
    };

    if (hasDatabase()) {
      await getPool().query(
        `INSERT INTO custom_sets (id, set_name, mode, rental_days, items, raw_total, discount_rate, discount_amount, final_total, customer_name, customer_phone, customer_email, event_date, notes, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
        [
          entry.id,
          entry.setName,
          entry.mode,
          entry.rentalDays,
          JSON.stringify(entry.items),
          entry.rawTotal,
          entry.discountRate,
          entry.discountAmount,
          entry.finalTotal,
          entry.customerName,
          entry.customerPhone,
          entry.customerEmail,
          entry.eventDate,
          entry.notes,
          entry.status
        ]
      );
    } else {
      const db = readDb();
      db.customSets.unshift(entry);
      writeDb(db);
    }

    res.status(201).json({
      message: 'Your bespoke ZYVO Bridal Set has been curated and saved.',
      customSet: entry
    });
  })
);

router.get(
  '/bookings',
  asyncHandler(async (_req, res) => {
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM bookings ORDER BY created_at DESC');
      return res.json({
        count: rows.length,
        items: rows.map((r) => ({
          id: r.id,
          productId: r.product_id,
          productName: r.product_name,
          customerName: r.customer_name,
          customerEmail: r.customer_email,
          customerPhone: r.customer_phone,
          startDate: r.start_date,
          days: r.days,
          fittingPreference: r.fitting_preference,
          estimatedTotal: r.estimated_total,
          notes: r.notes,
          status: r.status,
          createdAt: r.created_at
        }))
      });
    }
    const db = readDb();
    res.json({ count: db.bookings.length, items: db.bookings });
  })
);

router.post(
  '/bookings',
  asyncHandler(async (req, res) => {
    const {
      productId,
      customerName,
      customerEmail,
      customerPhone,
      startDate,
      days = 3,
      fittingPreference = 'Studio Trial',
      notes
    } = req.body || {};

    if (!productId || !customerName || !customerPhone || !startDate) {
      return res.status(400).json({ error: 'productId, customerName, customerPhone, and startDate are required.' });
    }

    let product = null;
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products WHERE id = $1', [productId]);
      if (rows[0]) product = mapProductRow(rows[0]);
    } else {
      product = readDb().products.find((p) => p.id === productId);
    }

    if (!product) {
      return res.status(404).json({ error: 'Selected bridal set not found.' });
    }

    const rentalDays = Math.max(1, Number(days) || 3);
    const estimatedTotal = product.rentalPricePerDay * rentalDays;

    const booking = {
      id: `RNT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      productId: product.id,
      productName: product.name,
      customerName: String(customerName).trim(),
      customerEmail: customerEmail ? String(customerEmail).trim() : '',
      customerPhone: String(customerPhone).trim(),
      startDate,
      days: rentalDays,
      fittingPreference,
      estimatedTotal,
      notes: notes || '',
      status: 'pending_confirmation',
      createdAt: new Date().toISOString()
    };

    if (hasDatabase()) {
      await getPool().query(
        `INSERT INTO bookings (id, product_id, product_name, customer_name, customer_email, customer_phone, start_date, days, fitting_preference, estimated_total, notes, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [
          booking.id,
          booking.productId,
          booking.productName,
          booking.customerName,
          booking.customerEmail,
          booking.customerPhone,
          booking.startDate,
          booking.days,
          booking.fittingPreference,
          booking.estimatedTotal,
          booking.notes,
          booking.status
        ]
      );
    } else {
      const db = readDb();
      db.bookings.unshift(booking);
      writeDb(db);
    }

    res.status(201).json({
      message: 'Bridal rental reservation request received. Our stylist will confirm availability shortly.',
      booking
    });
  })
);

router.get(
  '/waitlist',
  asyncHandler(async (_req, res) => {
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT COUNT(*)::int AS count FROM waitlist');
      return res.json({ count: rows[0].count });
    }
    const db = readDb();
    res.json({ count: db.waitlist.length });
  })
);

router.post(
  '/waitlist',
  asyncHandler(async (req, res) => {
    const { email, name, interest = 'Attire' } = req.body || {};
    if (!email || !String(email).includes('@')) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    if (hasDatabase()) {
      const existing = await getPool().query('SELECT id FROM waitlist WHERE email = $1', [normalizedEmail]);
      if (existing.rows.length > 0) {
        return res.status(200).json({
          alreadyJoined: true,
          message: 'You are already on the ZYVO Attire early-access list.'
        });
      }
      const record = {
        id: `WL-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        email: normalizedEmail,
        name: name ? String(name).trim() : '',
        interest,
        createdAt: new Date().toISOString()
      };
      await getPool().query(
        'INSERT INTO waitlist (id, email, name, interest) VALUES ($1,$2,$3,$4)',
        [record.id, record.email, record.name, record.interest]
      );
      return res.status(201).json({
        alreadyJoined: false,
        message: 'Welcome to the inner circle — you will be first to know when ZYVO Attire opens.',
        record
      });
    }

    const db = readDb();
    if (db.waitlist.some((w) => w.email === normalizedEmail)) {
      return res.status(200).json({
        alreadyJoined: true,
        message: 'You are already on the ZYVO Attire early-access list.'
      });
    }

    const record = {
      id: `WL-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      email: normalizedEmail,
      name: name ? String(name).trim() : '',
      interest,
      createdAt: new Date().toISOString()
    };
    db.waitlist.unshift(record);
    writeDb(db);

    res.status(201).json({
      alreadyJoined: false,
      message: 'Welcome to the inner circle — you will be first to know when ZYVO Attire opens.',
      record
    });
  })
);

router.post(
  '/inquiries',
  asyncHandler(async (req, res) => {
    const { name, email, phone, subject = 'Bridal Consultation', message } = req.body || {};
    if (!name || !message || (!email && !phone)) {
      return res.status(400).json({ error: 'Name, message, and either email or phone are required.' });
    }

    const inquiry = {
      id: `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      name: String(name).trim(),
      email: email ? String(email).trim() : '',
      phone: phone ? String(phone).trim() : '',
      subject,
      message: String(message).trim(),
      createdAt: new Date().toISOString()
    };

    if (hasDatabase()) {
      await getPool().query(
        'INSERT INTO inquiries (id, name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5,$6)',
        [inquiry.id, inquiry.name, inquiry.email, inquiry.phone, inquiry.subject, inquiry.message]
      );
    } else {
      const db = readDb();
      db.inquiries.unshift(inquiry);
      writeDb(db);
    }

    res.status(201).json({
      message: 'Thank you for reaching out to ZYVO. Our concierge will respond within 24 hours.',
      inquiry
    });
  })
);

router.post(
  '/orders',
  asyncHandler(async (req, res) => {
    const { items = [], customerName, customerPhone, customerEmail, shippingAddress } = req.body || {};
    if (!Array.isArray(items) || items.length === 0 || !customerName || !customerPhone) {
      return res.status(400).json({ error: 'Cart items, customerName, and customerPhone are required.' });
    }

    let allProducts = [];
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products');
      allProducts = rows.map(mapProductRow);
    } else {
      allProducts = readDb().products;
    }

    const resolvedItems = items
      .map((entry) => {
        const product = allProducts.find((p) => p.id === entry.productId);
        if (!product) return null;
        const qty = Math.max(1, Number(entry.quantity) || 1);
        const unitPrice = entry.mode === 'rent' ? product.rentalPricePerDay * 3 : product.price;
        return {
          productId: product.id,
          name: product.name,
          mode: entry.mode === 'rent' ? 'rent' : 'buy',
          quantity: qty,
          unitPrice,
          lineTotal: unitPrice * qty
        };
      })
      .filter(Boolean);

    if (resolvedItems.length === 0) {
      return res.status(400).json({ error: 'No valid products in order.' });
    }

    const totalAmount = resolvedItems.reduce((sum, i) => sum + i.lineTotal, 0);

    const order = {
      id: `ZYV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      items: resolvedItems,
      totalAmount,
      customerName: String(customerName).trim(),
      customerPhone: String(customerPhone).trim(),
      customerEmail: customerEmail ? String(customerEmail).trim() : '',
      shippingAddress: shippingAddress ? String(shippingAddress).trim() : '',
      status: 'confirmed_inquiry',
      createdAt: new Date().toISOString()
    };

    if (hasDatabase()) {
      await getPool().query(
        'INSERT INTO orders (id, items, total_amount, customer_name, customer_phone, customer_email, shipping_address, status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
        [
          order.id,
          JSON.stringify(order.items),
          order.totalAmount,
          order.customerName,
          order.customerPhone,
          order.customerEmail,
          order.shippingAddress,
          order.status
        ]
      );
    } else {
      const db = readDb();
      db.orders.unshift(order);
      writeDb(db);
    }

    res.status(201).json({
      message: 'Your ZYVO order request has been placed.',
      order
    });
  })
);

// ---------------- ADMIN PORTAL API ----------------
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'ZYVO2026';

function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-passcode'];
  if (!provided || provided !== ADMIN_PASSCODE) {
    return res.status(401).json({ error: 'Invalid or missing admin passcode.' });
  }
  next();
}

router.post('/admin/login', (req, res) => {
  const { passcode } = req.body || {};
  if (!passcode || passcode !== ADMIN_PASSCODE) {
    return res.status(401).json({ error: 'Incorrect admin passcode.' });
  }
  res.json({ ok: true, message: 'Welcome to ZYVO Admin Portal.' });
});

router.get(
  '/admin/overview',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    if (hasDatabase()) {
      const pool = getPool();
      const [prod, book, sets, ord, wait, inq] = await Promise.all([
        pool.query('SELECT * FROM products ORDER BY created_at DESC'),
        pool.query('SELECT * FROM bookings ORDER BY created_at DESC'),
        pool.query('SELECT * FROM custom_sets ORDER BY created_at DESC'),
        pool.query('SELECT * FROM orders ORDER BY created_at DESC'),
        pool.query('SELECT * FROM waitlist ORDER BY created_at DESC'),
        pool.query('SELECT * FROM inquiries ORDER BY created_at DESC')
      ]);

      const products = prod.rows.map(mapProductRow);
      const bookings = book.rows.map((r) => ({
        id: r.id,
        productId: r.product_id,
        productName: r.product_name,
        customerName: r.customer_name,
        customerEmail: r.customer_email,
        customerPhone: r.customer_phone,
        startDate: r.start_date,
        days: r.days,
        fittingPreference: r.fitting_preference,
        estimatedTotal: r.estimated_total,
        notes: r.notes,
        status: r.status,
        createdAt: r.created_at
      }));
      const customSets = sets.rows.map((r) => ({
        id: r.id,
        setName: r.set_name,
        mode: r.mode,
        rentalDays: r.rental_days,
        items: r.items,
        rawTotal: r.raw_total,
        discountRate: Number(r.discount_rate),
        discountAmount: r.discount_amount,
        finalTotal: r.final_total,
        customerName: r.customer_name,
        customerPhone: r.customer_phone,
        customerEmail: r.customer_email,
        eventDate: r.event_date,
        notes: r.notes,
        status: r.status,
        createdAt: r.created_at
      }));
      const orders = ord.rows.map((r) => ({
        id: r.id,
        items: r.items,
        totalAmount: r.total_amount,
        customerName: r.customer_name,
        customerPhone: r.customer_phone,
        customerEmail: r.customer_email,
        shippingAddress: r.shipping_address,
        status: r.status,
        createdAt: r.created_at
      }));
      const waitlist = wait.rows.map((r) => ({
        id: r.id,
        email: r.email,
        name: r.name,
        interest: r.interest,
        createdAt: r.created_at
      }));
      const inquiries = inq.rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        phone: r.phone,
        subject: r.subject,
        message: r.message,
        createdAt: r.created_at
      }));

      return res.json({
        stats: {
          products: products.length,
          bookings: bookings.length,
          customSets: customSets.length,
          orders: orders.length,
          waitlist: waitlist.length,
          inquiries: inquiries.length
        },
        products,
        bookings,
        customSets,
        orders,
        waitlist,
        inquiries
      });
    }

    const db = readDb();
    res.json({
      stats: {
        products: db.products.length,
        bookings: db.bookings.length,
        customSets: db.customSets.length,
        orders: db.orders.length,
        waitlist: db.waitlist.length,
        inquiries: db.inquiries.length
      },
      products: db.products,
      bookings: db.bookings,
      customSets: db.customSets,
      orders: db.orders,
      waitlist: db.waitlist,
      inquiries: db.inquiries
    });
  })
);

router.post(
  '/admin/products',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const {
      name,
      category,
      price,
      rentalPricePerDay,
      material,
      finish,
      weight,
      description,
      image,
      tags,
      featured = false,
      inStock = true
    } = req.body || {};

    if (!name || !category || !price) {
      return res.status(400).json({ error: 'name, category, and price are required.' });
    }

    const defaultImages = {
      neckpiece: '/images/neckpiece.jpg',
      haaram: '/images/haaram.jpg',
      bangles: '/images/bangles.jpg',
      earrings: '/images/earrings.jpg',
      'bridal-rental-sets': '/images/bridal-rental.jpg'
    };

    const newProduct = {
      id: `${category.slice(0, 2)}-${crypto.randomUUID().slice(0, 4)}`,
      name: String(name).trim(),
      category,
      division: 'adorn',
      price: Number(price),
      rentalPricePerDay: Number(rentalPricePerDay) || Math.round(Number(price) * 0.12),
      isRentable: true,
      material: material || '22K Gold-Plated Heritage Alloy',
      finish: finish || 'Antique Gold',
      weight: weight || '85g',
      description: description || 'Thoughtfully curated ZYVO piece crafted for special moments.',
      image: image || defaultImages[category] || '/images/hero-jewellery.jpg',
      featured: Boolean(featured),
      inStock: Boolean(inStock),
      tags: Array.isArray(tags)
        ? tags
        : typeof tags === 'string' && tags.trim()
          ? tags.split(',').map((t) => t.trim()).filter(Boolean)
          : ['Curated']
    };

    if (hasDatabase()) {
      await getPool().query(
        `INSERT INTO products (id, name, category, division, price, rental_price_per_day, is_rentable, material, finish, weight, description, image, featured, in_stock, tags)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
        [
          newProduct.id,
          newProduct.name,
          newProduct.category,
          newProduct.division,
          newProduct.price,
          newProduct.rentalPricePerDay,
          newProduct.isRentable,
          newProduct.material,
          newProduct.finish,
          newProduct.weight,
          newProduct.description,
          newProduct.image,
          newProduct.featured,
          newProduct.inStock,
          JSON.stringify(newProduct.tags)
        ]
      );
    } else {
      const db = readDb();
      db.products.unshift(newProduct);
      writeDb(db);
    }

    res.status(201).json({ message: 'Jewellery piece added to catalogue.', product: newProduct });
  })
);

router.patch(
  '/admin/products/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (hasDatabase()) {
      const { rows } = await getPool().query('SELECT * FROM products WHERE id = $1', [req.params.id]);
      if (!rows[0]) return res.status(404).json({ error: 'Product not found.' });
      const current = mapProductRow(rows[0]);
      const updated = {
        name: req.body.name !== undefined ? req.body.name : current.name,
        price: req.body.price !== undefined ? Number(req.body.price) : current.price,
        rentalPricePerDay:
          req.body.rentalPricePerDay !== undefined
            ? Number(req.body.rentalPricePerDay)
            : current.rentalPricePerDay,
        featured: req.body.featured !== undefined ? Boolean(req.body.featured) : current.featured,
        inStock: req.body.inStock !== undefined ? Boolean(req.body.inStock) : current.inStock,
        finish: req.body.finish !== undefined ? req.body.finish : current.finish,
        description: req.body.description !== undefined ? req.body.description : current.description
      };
      const result = await getPool().query(
        `UPDATE products SET name=$1, price=$2, rental_price_per_day=$3, featured=$4, in_stock=$5, finish=$6, description=$7 WHERE id=$8 RETURNING *`,
        [
          updated.name,
          updated.price,
          updated.rentalPricePerDay,
          updated.featured,
          updated.inStock,
          updated.finish,
          updated.description,
          req.params.id
        ]
      );
      return res.json({ message: 'Product updated.', product: mapProductRow(result.rows[0]) });
    }

    const db = readDb();
    const idx = db.products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Product not found.' });

    const allowed = ['name', 'price', 'rentalPricePerDay', 'featured', 'inStock', 'finish', 'description'];
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        db.products[idx][key] =
          key === 'price' || key === 'rentalPricePerDay' ? Number(req.body[key]) : req.body[key];
      }
    }
    writeDb(db);
    res.json({ message: 'Product updated.', product: db.products[idx] });
  })
);

router.delete(
  '/admin/products/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (hasDatabase()) {
      const result = await getPool().query('DELETE FROM products WHERE id = $1', [req.params.id]);
      if (result.rowCount === 0) return res.status(404).json({ error: 'Product not found.' });
      return res.json({ message: 'Product removed from catalogue.' });
    }

    const db = readDb();
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== req.params.id);
    if (db.products.length === before) return res.status(404).json({ error: 'Product not found.' });
    writeDb(db);
    res.json({ message: 'Product removed from catalogue.' });
  })
);

async function updateRecordStatus(tableName, collectionKey, id, status, res) {
  if (!status) return res.status(400).json({ error: 'status is required.' });

  if (hasDatabase()) {
    const result = await getPool().query(
      `UPDATE ${tableName} SET status = $1 WHERE id = $2 RETURNING *`,
      [String(status), id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Record not found.' });
    return res.json({ message: 'Status updated.', item: result.rows[0] });
  }

  const db = readDb();
  const item = db[collectionKey]?.find((entry) => entry.id === id);
  if (!item) return res.status(404).json({ error: 'Record not found.' });
  item.status = String(status);
  writeDb(db);
  res.json({ message: 'Status updated.', item });
}

router.patch(
  '/admin/bookings/:id',
  requireAdmin,
  asyncHandler((req, res) => updateRecordStatus('bookings', 'bookings', req.params.id, req.body?.status, res))
);

router.patch(
  '/admin/orders/:id',
  requireAdmin,
  asyncHandler((req, res) => updateRecordStatus('orders', 'orders', req.params.id, req.body?.status, res))
);

router.patch(
  '/admin/custom-sets/:id',
  requireAdmin,
  asyncHandler((req, res) => updateRecordStatus('custom_sets', 'customSets', req.params.id, req.body?.status, res))
);

export default router;
