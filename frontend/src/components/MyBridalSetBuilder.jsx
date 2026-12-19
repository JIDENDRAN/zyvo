import { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { zyvoApi } from '../services/api';

const SLOTS = [
  { key: 'neckpiece', label: '1. Choose Your Neckpiece' },
  { key: 'haaram', label: '2. Choose Your Haaram' },
  { key: 'bangles', label: '3. Choose Your Bangles' },
  { key: 'earrings', label: '4. Choose Your Earrings' }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function MyBridalSetBuilder({ allProducts }) {
  const [selected, setSelected] = useState({});
  const [mode, setMode] = useState('buy');
  const [rentalDays, setRentalDays] = useState(3);
  const [setName, setSetName] = useState('My Royal Muhurtham Set');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const grouped = useMemo(() => {
    const map = {};
    for (const slot of SLOTS) {
      map[slot.key] = allProducts.filter((p) => p.category === slot.key);
    }
    return map;
  }, [allProducts]);

  const chosenList = useMemo(
    () => SLOTS.map((s) => selected[s.key]).filter(Boolean),
    [selected]
  );

  const rawTotal = useMemo(() => {
    return chosenList.reduce((sum, item) => {
      return sum + (mode === 'rent' ? item.rentalPricePerDay * rentalDays : item.price);
    }, 0);
  }, [chosenList, mode, rentalDays]);

  const discount = chosenList.length >= 2 ? Math.round(rawTotal * 0.1) : 0;
  const finalTotal = rawTotal - discount;

  const togglePiece = (slotKey, product) => {
    setSelected((prev) => ({
      ...prev,
      [slotKey]: prev[slotKey]?.id === product.id ? null : product
    }));
  };

  const handleSaveSet = async (e) => {
    e.preventDefault();
    if (chosenList.length === 0) {
      setFeedback({ type: 'error', text: 'Select at least one piece to curate your bridal set.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.createCustomSet({
        setName,
        mode,
        rentalDays,
        productIds: chosenList.map((p) => p.id),
        customerName,
        customerPhone,
        eventDate
      });
      setFeedback({
        type: 'success',
        text: `${res.message} Reference ID: ${res.customSet.id}`
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="my-bridal-set" className="section builder-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Bespoke Bridal Studio</span>
          <h2 className="section-title">My Bridal Set</h2>
          <p className="section-subtitle">
            Pair your own Neckpiece, Haaram, Bangles, and Earrings. Select 2 or more pieces
            to unlock a 10% ZYVO Custom Set Privilege on purchase or rental.
          </p>
        </div>

        <div className="builder-grid">
          <div>
            {SLOTS.map((slot) => (
              <div key={slot.key} className="builder-slot-card">
                <div className="builder-slot-header">
                  <h3>{slot.label}</h3>
                  {selected[slot.key] && (
                    <span style={{ color: 'var(--zyvo-purple)', fontSize: '0.82rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle2 size={15} /> Selected
                    </span>
                  )}
                </div>
                <div className="builder-options">
                  {(grouped[slot.key] || []).map((product) => {
                    const isSelected = selected[slot.key]?.id === product.id;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        className={`builder-option ${isSelected ? 'selected' : ''}`}
                        onClick={() => togglePiece(slot.key, product)}
                      >
                        <img src={product.image} alt={product.name} />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--zyvo-charcoal)' }}>
                            {product.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--zyvo-purple)', marginTop: 2 }}>
                            {mode === 'rent'
                              ? `${formatINR(product.rentalPricePerDay)}/day`
                              : formatINR(product.price)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <aside className="builder-summary">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Sparkles size={18} color="#F3BF4C" />
              <span style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#F3BF4C', fontWeight: 700 }}>
                Your Curated Tray
              </span>
            </div>
            <h3>{setName || 'My Bridal Set'}</h3>

            <div className="mode-toggle">
              <button
                type="button"
                className={mode === 'buy' ? 'active' : ''}
                onClick={() => setMode('buy')}
              >
                Buy Set
              </button>
              <button
                type="button"
                className={mode === 'rent' ? 'active' : ''}
                onClick={() => setMode('rent')}
              >
                Rent Set
              </button>
            </div>

            {mode === 'rent' && (
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: '0.8rem', opacity: 0.85, display: 'block', marginBottom: 4 }}>
                  Rental Duration (days)
                </label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={rentalDays}
                  onChange={(e) => setRentalDays(Math.max(1, Number(e.target.value) || 1))}
                  className="dark-input"
                />
              </div>
            )}

            {chosenList.length === 0 ? (
              <p style={{ fontSize: '0.88rem', opacity: 0.72, padding: '14px 0' }}>
                Tap pieces on the left to compose your custom bridal suite.
              </p>
            ) : (
              <div>
                {chosenList.map((item) => (
                  <div key={item.id} className="summary-line">
                    <span>{item.name}</span>
                    <span>
                      {formatINR(mode === 'rent' ? item.rentalPricePerDay * rentalDays : item.price)}
                    </span>
                  </div>
                ))}
                {discount > 0 && (
                  <div className="summary-line" style={{ color: '#F3BF4C' }}>
                    <span>10% Set Privilege</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
              </div>
            )}

            <div className="summary-total">
              <span>Estimated Total</span>
              <span>{formatINR(finalTotal)}</span>
            </div>

            <form onSubmit={handleSaveSet}>
              <input
                type="text"
                className="dark-input"
                placeholder="Name your set (e.g. Reception Gold)"
                value={setName}
                onChange={(e) => setSetName(e.target.value)}
              />
              <input
                type="text"
                className="dark-input"
                placeholder="Your Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                type="tel"
                className="dark-input"
                placeholder="Phone / WhatsApp"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
              <input
                type="date"
                className="dark-input"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
              <button
                type="submit"
                className="btn-gold"
                style={{ width: '100%', marginTop: 6 }}
                disabled={submitting}
              >
                {submitting ? 'Saving Your Set...' : 'Save & Request Bridal Styling'}
              </button>
            </form>

            {feedback && (
              <div
                className={`feedback-banner ${
                  feedback.type === 'success' ? 'feedback-dark-success' : 'feedback-error'
                }`}
              >
                {feedback.text}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
