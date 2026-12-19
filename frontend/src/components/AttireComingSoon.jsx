import { useState } from 'react';
import { Lock, Sparkles } from 'lucide-react';
import { zyvoApi } from '../services/api';

export function AttireComingSoon() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleJoinWaitlist = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await zyvoApi.joinWaitlist({ email: email.trim(), interest: 'Attire' });
      setFeedback({ type: 'success', text: res.message });
      if (!res.alreadyJoined) setEmail('');
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="attire" className="section">
      <div className="container">
        <div className="attire-card">
          <div className="attire-media">
            <img src="/images/attire-coming-soon.jpg" alt="ZYVO Attire — Coming Soon" />
            <span className="attire-badge">
              <Lock size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Not Opened Yet
            </span>
          </div>

          <div className="attire-content">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--zyvo-gold)',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 10
              }}
            >
              <Sparkles size={14} /> Upcoming ZYVO Chapter
            </span>
            <h2>ZYVO Attire</h2>
            <p>
              Heritage Banarasi silks, hand-embroidered bridal lehengas, and bespoke
              festive ensembles crafted to pair seamlessly with ZYVO Adorn. Our Attire
              atelier is not opened yet — join the inner circle for private launch access.
            </p>

            <form className="waitlist-form" onSubmit={handleJoinWaitlist}>
              <input
                type="email"
                required
                placeholder="Enter your email for early access"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-gold" disabled={loading}>
                {loading ? 'Joining...' : 'Notify Me'}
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
          </div>
        </div>
      </div>
    </section>
  );
}
