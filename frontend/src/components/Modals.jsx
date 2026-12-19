import { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { zyvoApi } from '../services/api';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function RentalBookingModal({ product, onClose }) {
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    startDate: '',
    days: 3,
    fittingPreference: 'Studio Trial',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (!product) return null;

  const estimatedTotal = product.rentalPricePerDay * Math.max(1, Number(form.days) || 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.createBooking({
        productId: product.id,
        ...form
      });
      setFeedback({
        type: 'success',
        text: `${res.message} Booking Ref: ${res.booking.id}`
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-panel">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            border: 'none',
            background: 'var(--zyvo-purple-soft)',
            borderRadius: '50%',
            width: 34,
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={18} />
        </button>

        <span className="section-kicker">Bridal Rental Reservation</span>
        <h3 style={{ fontSize: '1.7rem', marginBottom: 4 }}>{product.name}</h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--zyvo-purple)', fontWeight: 600, marginBottom: 16 }}>
          {formatINR(product.rentalPricePerDay)} / day • Estimated: {formatINR(estimatedTotal)}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="light-input"
            required
            placeholder="Bride / Customer Name"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          />
          <input
            type="tel"
            className="light-input"
            required
            placeholder="Phone / WhatsApp Number"
            value={form.customerPhone}
            onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
          />
          <input
            type="email"
            className="light-input"
            placeholder="Email Address (optional)"
            value={form.customerEmail}
            onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--zyvo-charcoal-muted)' }}>Event Date</label>
              <input
                type="date"
                className="light-input"
                required
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--zyvo-charcoal-muted)' }}>Rental Days</label>
              <input
                type="number"
                min={1}
                max={14}
                className="light-input"
                value={form.days}
                onChange={(e) => setForm({ ...form, days: Math.max(1, Number(e.target.value) || 1) })}
              />
            </div>
          </div>
          <select
            className="light-input"
            value={form.fittingPreference}
            onChange={(e) => setForm({ ...form, fittingPreference: e.target.value })}
          >
            <option value="Studio Trial">In-Studio Bridal Trial</option>
            <option value="Video Styling">Video Call Styling &amp; Sizing</option>
            <option value="Direct Dispatch">Direct Insured Dispatch</option>
          </select>
          <textarea
            rows={2}
            className="light-input"
            placeholder="Outfit color or custom fitting notes..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Reserving...' : 'Request Rental Reservation'}
          </button>
        </form>

        {feedback && (
          <div
            className={`feedback-banner ${
              feedback.type === 'success' ? 'feedback-success' : 'feedback-error'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
}

export function BagDrawer({ open, items, onClose, onRemove, onClear }) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (!open) return null;

  const total = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.placeOrder({
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity, mode: i.mode })),
        customerName,
        customerPhone,
        shippingAddress
      });
      setFeedback({ type: 'success', text: `${res.message} Order ID: ${res.order.id}` });
      onClear();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true">
      <div className="drawer-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: '1.65rem' }}>Your ZYVO Bag</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            style={{
              border: 'none',
              background: 'var(--zyvo-purple-soft)',
              borderRadius: '50%',
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ flex: 1 }}>
          {items.length === 0 ? (
            <p style={{ color: 'var(--zyvo-charcoal-muted)', padding: '24px 0' }}>
              Your bag is empty. Explore ZYVO Adorn to add timeless pieces.
            </p>
          ) : (
            items.map((entry) => (
              <div
                key={entry.product.id}
                style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--zyvo-border)'
                }}
              >
                <img
                  src={entry.product.image}
                  alt={entry.product.name}
                  style={{ width: 60, height: 60, borderRadius: 12, objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{entry.product.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--zyvo-purple)' }}>
                    Qty {entry.quantity} • {formatINR(entry.product.price * entry.quantity)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(entry.product.id)}
                  aria-label="Remove item"
                  style={{ border: 'none', background: 'transparent', color: '#8E2424' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <form onSubmit={handleCheckout} style={{ borderTop: '1px solid var(--zyvo-border)', paddingTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', marginBottom: 14 }}>
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
            <input
              type="text"
              className="light-input"
              required
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input
              type="tel"
              className="light-input"
              required
              placeholder="Phone / WhatsApp"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
            <input
              type="text"
              className="light-input"
              placeholder="Delivery City / Address"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
            />
            <button type="submit" className="btn-gold" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Placing Order...' : 'Place Order Request'}
            </button>
          </form>
        )}

        {feedback && (
          <div
            className={`feedback-banner ${
              feedback.type === 'success' ? 'feedback-success' : 'feedback-error'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
}
