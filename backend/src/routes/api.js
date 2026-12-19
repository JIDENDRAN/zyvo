import { Router } from 'express';
import crypto from 'node:crypto';
import { readDb, writeDb } from '../data/store.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'zyvo-backend', timestamp: new Date().toISOString() });
});

router.get('/brand', (_req, res) => {
  const db = readDb();
  res.json(db.brand);
});

router.get('/products', (req, res) => {
  const db = readDb();
  const { category, search, featured, rentable } = req.query;

  let items = db.products;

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
});

router.get('/products/:id', (req, res) => {
  const db = readDb();
  const product = db.products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Piece not found' });
  }
  res.json(product);
});

router.get('/custom-sets', (_req, res) => {
  const db = readDb();
  res.json({ count: db.customSets.length, items: db.customSets });
});

router.post('/custom-sets', (req, res) => {
  const { setName, mode = 'buy', rentalDays = 3, productIds = [], customerName, customerPhone, customerEmail, eventDate, notes } = req.body || {};

  if (!Array.isArray(productIds) || productIds.length === 0) {
    return res.status(400).json({ error: 'Please select at least one jewellery piece for My Bridal Set.' });
  }

  const db = readDb();
  const selectedProducts = productIds
    .map((id) => db.products.find((p) => p.id === id))
    .filter(Boolean);

  if (selectedProducts.length === 0) {
    return res.status(400).json({ error: 'No valid products found in selection.' });
  }

  const days = Math.max(1, Number(rentalDays) || 3);
  const rawTotal = selectedProducts.reduce((sum, p) => {
    return sum + (mode === 'rent' ? p.rentalPricePerDay * days : p.price);
  }, 0);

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

  db.customSets.unshift(entry);
  writeDb(db);

  res.status(201).json({
    message: 'Your bespoke ZYVO Bridal Set has been curated and saved.',
    customSet: entry
  });
});

router.get('/bookings', (_req, res) => {
  const db = readDb();
  res.json({ count: db.bookings.length, items: db.bookings });
});

router.post('/bookings', (req, res) => {
  const { productId, customerName, customerEmail, customerPhone, startDate, days = 3, fittingPreference = 'Studio Trial', notes } = req.body || {};

  if (!productId || !customerName || !customerPhone || !startDate) {
    return res.status(400).json({ error: 'productId, customerName, customerPhone, and startDate are required.' });
  }

  const db = readDb();
  const product = db.products.find((p) => p.id === productId);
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

  db.bookings.unshift(booking);
  writeDb(db);

  res.status(201).json({
    message: 'Bridal rental reservation request received. Our stylist will confirm availability shortly.',
    booking
  });
});

router.get('/waitlist', (_req, res) => {
  const db = readDb();
  res.json({ count: db.waitlist.length });
});

router.post('/waitlist', (req, res) => {
  const { email, name, interest = 'Attire' } = req.body || {};
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const db = readDb();
  const exists = db.waitlist.some((w) => w.email === normalizedEmail);

  if (exists) {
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
});

router.post('/inquiries', (req, res) => {
  const { name, email, phone, subject = 'Bridal Consultation', message } = req.body || {};
  if (!name || !message || (!email && !phone)) {
    return res.status(400).json({ error: 'Name, message, and either email or phone are required.' });
  }

  const db = readDb();
  const inquiry = {
    id: `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    name: String(name).trim(),
    email: email ? String(email).trim() : '',
    phone: phone ? String(phone).trim() : '',
    subject,
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };

  db.inquiries.unshift(inquiry);
  writeDb(db);

  res.status(201).json({
    message: 'Thank you for reaching out to ZYVO. Our concierge will respond within 24 hours.',
    inquiry
  });
});

router.post('/orders', (req, res) => {
  const { items = [], customerName, customerPhone, customerEmail, shippingAddress } = req.body || {};
  if (!Array.isArray(items) || items.length === 0 || !customerName || !customerPhone) {
    return res.status(400).json({ error: 'Cart items, customerName, and customerPhone are required.' });
  }

  const db = readDb();
  const resolvedItems = items
    .map((entry) => {
      const product = db.products.find((p) => p.id === entry.productId);
      if (!product) return null;
      const qty = Math.max(1, Number(entry.quantity) || 1);
      return {
        productId: product.id,
        name: product.name,
        mode: entry.mode === 'rent' ? 'rent' : 'buy',
        quantity: qty,
        unitPrice: entry.mode === 'rent' ? product.rentalPricePerDay * 3 : product.price,
        lineTotal: (entry.mode === 'rent' ? product.rentalPricePerDay * 3 : product.price) * qty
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

  db.orders.unshift(order);
  writeDb(db);

  res.status(201).json({
    message: 'Your ZYVO order request has been placed.',
    order
  });
});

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

router.get('/admin/overview', requireAdmin, (_req, res) => {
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
});

router.post('/admin/products', requireAdmin, (req, res) => {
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

  const db = readDb();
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

  db.products.unshift(newProduct);
  writeDb(db);
  res.status(201).json({ message: 'Jewellery piece added to catalogue.', product: newProduct });
});

router.patch('/admin/products/:id', requireAdmin, (req, res) => {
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
});

router.delete('/admin/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== req.params.id);
  if (db.products.length === before) return res.status(404).json({ error: 'Product not found.' });
  writeDb(db);
  res.json({ message: 'Product removed from catalogue.' });
});

function updateRecordStatus(collectionKey, id, status, res) {
  if (!status) return res.status(400).json({ error: 'status is required.' });
  const db = readDb();
  const item = db[collectionKey]?.find((entry) => entry.id === id);
  if (!item) return res.status(404).json({ error: 'Record not found.' });
  item.status = String(status);
  writeDb(db);
  res.json({ message: 'Status updated.', item });
}

router.patch('/admin/bookings/:id', requireAdmin, (req, res) =>
  updateRecordStatus('bookings', req.params.id, req.body?.status, res)
);

router.patch('/admin/orders/:id', requireAdmin, (req, res) =>
  updateRecordStatus('orders', req.params.id, req.body?.status, res)
);

router.patch('/admin/custom-sets/:id', requireAdmin, (req, res) =>
  updateRecordStatus('customSets', req.params.id, req.body?.status, res)
);

export default router;
