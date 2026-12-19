import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Flower2, Heart, ShieldCheck } from 'lucide-react';

export function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Our Heritage &amp; Philosophy</span>
          <h1 className="section-title">Welcome to the World of ZYVO</h1>
          <p className="section-subtitle">Where Elegance Meets Tradition.</p>
        </div>

        <div className="story-card" style={{ maxWidth: 860, margin: '0 auto 40px' }}>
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

          <div style={{ marginTop: 28, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/adorn" className="btn-primary">
              Explore ZYVO Adorn <ArrowRight size={16} />
            </Link>
            <Link to="/my-bridal-set" className="btn-outline">
              Curate My Bridal Set
            </Link>
          </div>
        </div>

        <div className="trust-grid">
          <div className="story-card" style={{ textAlign: 'center', padding: 24 }}>
            <div className="trust-icon" style={{ margin: '0 auto 12px' }}><Diamond size={20} /></div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Premium Quality</h3>
            <p style={{ fontSize: '0.86rem' }}>Hand-selected kundan, polki, and temple finishes crafted for comfort.</p>
          </div>
          <div className="story-card" style={{ textAlign: 'center', padding: 24 }}>
            <div className="trust-icon" style={{ margin: '0 auto 12px' }}><Flower2 size={20} /></div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Timeless Designs</h3>
            <p style={{ fontSize: '0.86rem' }}>Rooted in Indian heritage while tailored for modern silhouettes.</p>
          </div>
          <div className="story-card" style={{ textAlign: 'center', padding: 24 }}>
            <div className="trust-icon" style={{ margin: '0 auto 12px' }}><ShieldCheck size={20} /></div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Trusted Brand</h3>
            <p style={{ fontSize: '0.86rem' }}>Transparent pricing, insured bridal rentals, and dedicated stylists.</p>
          </div>
          <div className="story-card" style={{ textAlign: 'center', padding: 24 }}>
            <div className="trust-icon" style={{ margin: '0 auto 12px' }}><Heart size={20} /></div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Special Moments</h3>
            <p style={{ fontSize: '0.86rem' }}>From muhurtham mornings to sangeet nights, styled just for you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
