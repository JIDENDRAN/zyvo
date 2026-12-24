import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { zyvoApi } from '../services/api';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.sendInquiry({
        ...form,
        subject: 'Contact Inquiry'
      });
      setFeedback({ type: 'success', text: res.message });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageBanner
        title="Get in Touch"
        subtitle="We'd love to hear from you!"
        breadcrumb="Contact"
      />

      <section className="section" style={{ paddingTop: 34 }}>
        <div className="container contact-three-grid">
          <div className="contact-info-box">
            <h3>Contact Information</h3>
            <div className="contact-info-item">
              <Phone size={18} color="#5A3E7A" />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-info-item">
              <Mail size={18} color="#5A3E7A" />
              <span>hello@zyvo.in</span>
            </div>
            <div className="contact-info-item">
              <MapPin size={18} color="#5A3E7A" />
              <span>No.1 Fashion Street, Coimbatore - 641001</span>
            </div>
          </div>

          <div className="contact-form-box">
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="light-input"
                required
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                className="light-input"
                required
                placeholder="Your Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                rows={4}
                className="light-input"
                required
                placeholder="Your Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" className="btn-lavender-pill" style={{ width: '100%' }} disabled={sending}>
                <Send size={14} /> {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
            {feedback && (
              <div className={`feedback-banner ${feedback.type === 'success' ? 'feedback-success' : 'feedback-error'}`}>
                {feedback.text}
              </div>
            )}
          </div>

          <div className="contact-map-box">
            <div className="map-pin-badge">
              <MapPin size={22} color="#B8293D" fill="#B8293D" />
              <strong>Coimbatore</strong>
              <span>ZYVO Atelier</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
