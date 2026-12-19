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

export default router;
