import { useState } from 'react';
import { Send } from 'lucide-react';
import { zyvoApi } from '../services/api';

export function AboutAndContact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Bridal Consultation',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.sendInquiry(form);
      setFeedback({ type: 'success', text: res.message });
      setForm({ name: '', email: '', phone: '', subject: 'Bridal Consultation', message: '' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="about" className="section" style={{ paddingTop: 20 }}>
      <div className="container about-grid">
        <div className="story-card">
          <span className="section-kicker">Our Story</span>
          <h2 className="section-title" style={{ fontSize: '2.4rem', marginBottom: 18 }}>
            Welcome to the World of ZYVO
          </h2>
          <p>
            At <strong>ZYVO</strong>, we believe every piece of jewellery tells a story — a story
            of grace, beauty, and timeless tradition.
          </p>
          <p>
            Inspired by the richness of tradition and the charm of modern elegance, we bring you
            thoughtfully curated jewellery that makes every moment feel special.
          </p>
          <p>
            More than just jewellery, it’s an expression of who you are.
          </p>
          <blockquote className="story-quote">
            “Elegance in every detail. Tradition in every touch.”
          </blockquote>
        </div>

        <div id="contact" className="contact-card">
          <span className="section-kicker">Private Concierge</span>
          <h2 className="section-title" style={{ fontSize: '2.2rem', marginBottom: 10 }}>
            Book a Bridal Styling
          </h2>
          <p style={{ color: 'var(--zyvo-charcoal-muted)', fontSize: '0.92rem', marginBottom: 18 }}>
            Have a wedding date or custom bridal look in mind? Write to our stylists.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="light-input"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <input
                type="email"
                className="light-input"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="tel"
                className="light-input"
                placeholder="Phone / WhatsApp"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <select
              className="light-input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            >
              <option value="Bridal Consultation">Bridal Consultation</option>
              <option value="Bridal Rental Set Inquiry">Bridal Rental Set Inquiry</option>
              <option value="Custom My Bridal Set">Custom My Bridal Set</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
            <textarea
              rows={3}
              className="light-input"
              required
              placeholder="Tell us about your ceremony, preferred pieces, or dates..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={sending}>
              <Send size={15} /> {sending ? 'Sending...' : 'Send Inquiry'}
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
    </section>
  );
}
