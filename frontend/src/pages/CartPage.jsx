import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { zyvoApi } from '../services/api';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function CartPage({ items, onUpdateQty, onRemove, onClear }) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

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
    <>
      <PageBanner
        title="Your Cart"
        subtitle="Review your items and proceed to checkout"
        breadcrumb="Cart"
      />

      <section className="section" style={{ paddingTop: 34 }}>
        <div className="container cart-layout">
          <div className="cart-table-card">
            {items.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                <p style={{ marginBottom: 16 }}>Your ZYVO cart is currently empty.</p>
                <Link to="/adorn" className="btn-lavender-pill btn-sm-pill">
                  Explore Adorn <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <>
                <table className="cart-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((entry) => (
                      <tr key={entry.product.id}>
                        <td>
                          <div className="cart-prod-cell">
                            <img src={entry.product.image} alt={entry.product.name} />
                            <span>{entry.product.name}</span>
                          </div>
                        </td>
                        <td>{formatINR(entry.product.price)}</td>
                        <td>
                          <div className="qty-stepper" style={{ width: 'fit-content' }}>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.product.id, entry.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span>{entry.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.product.id, entry.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </td>
                        <td><strong>{formatINR(entry.product.price * entry.quantity)}</strong></td>
                        <td>
                          <button
                            type="button"
                            onClick={() => onRemove(entry.product.id)}
                            aria-label="Remove item"
                            style={{ border: 'none', background: 'transparent', color: '#8E2424' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="cart-totals">
                  <div><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
                  <div><span>Shipping</span><span>Free</span></div>
                  <div className="grand"><span>Total</span><span>{formatINR(subtotal)}</span></div>
                </div>
              </>
            )}
          </div>

          <div className="checkout-card">
            <h3>Checkout Details</h3>
            <form onSubmit={handleCheckout}>
              <input
                type="text"
                className="light-input"
                required
                placeholder="Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                type="tel"
                className="light-input"
                required
                placeholder="Mobile Number *"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
              <textarea
                rows={3}
                className="light-input"
                required
                placeholder="Address *"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
              />
              <button
                type="submit"
                className="btn-lavender-pill"
                style={{ width: '100%' }}
                disabled={submitting || items.length === 0}
              >
                {submitting ? 'Processing...' : 'Proceed to Checkout →'}
              </button>
            </form>

            {feedback && (
              <div className={`feedback-banner ${feedback.type === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                {feedback.text}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
