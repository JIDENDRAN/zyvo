import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Flower2, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <Sparkles size={14} color="#D99F26" />
            Introducing ZYVO • Adorn Now Open
          </div>
          <h1 className="hero-title">
            Elegance in <span>Every Detail</span>
          </h1>
          <p className="hero-subtitle">Tradition in Every Touch.</p>
          <p className="hero-desc">
            At ZYVO, we believe every piece of jewellery tells a story — a story of grace,
            beauty, and timeless tradition. Inspired by heritage craftsmanship and modern
            elegance, curated to make every moment feel unforgettable.
          </p>
          <div className="hero-cta-row">
            <Link to="/adorn" className="btn-primary">
              Discover More <ArrowRight size={17} />
            </Link>
            <Link to="/my-bridal-set" className="btn-outline">
              Curate My Bridal Set
            </Link>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-halo">
            <div className="hero-halo-inner">
              <img
                src="/images/hero-jewellery.jpg"
                alt="ZYVO Bridal Gold & Kemp Jewellery Display"
              />
            </div>
          </div>
          <div className="hero-floating-badge">
            <Sparkles size={18} color="#F3BF4C" />
            <div>
              <strong>Bridal Rentals &amp; Custom Sets</strong>
              <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>
                Neckpiece • Haaram • Bangles • Earrings
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="trust-strip">
        <div className="container trust-grid">
          <div className="trust-item">
            <div className="trust-icon"><Diamond size={20} /></div>
            <span>Premium Quality</span>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><Flower2 size={20} /></div>
            <span>Timeless Designs</span>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><ShieldCheck size={20} /></div>
            <span>Trusted Brand</span>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><Heart size={20} /></div>
            <span>For Your Special Moments</span>
          </div>
        </div>
      </div>

      <div className="wave-banner">
        <div className="container">
          <h2>Our Collections</h2>
          <p>Crafted to make every moment special — explore ZYVO Adorn</p>
        </div>
      </div>
    </section>
  );
}
