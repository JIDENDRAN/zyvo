import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Flower2, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="hero-section hero-animated">
      <div className="hero-ambient-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-ambient-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-sparkle-field" aria-hidden="true">
        <span className="sparkle-dot s1" />
        <span className="sparkle-dot s2" />
        <span className="sparkle-dot s3" />
        <span className="sparkle-dot s4" />
        <span className="sparkle-dot s5" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy-stagger">
          <div className="hero-eyebrow">
            <span className="live-dot" />
            Introducing ZYVO • Adorn Atelier Open
          </div>
          <h1 className="hero-title">
            Elegance in <span className="gold-shimmer-text">Every Detail</span>
          </h1>
          <p className="hero-subtitle">Tradition in Every Touch.</p>
          <p className="hero-desc">
            At ZYVO, we believe every piece of jewellery tells a story — a story of grace,
            beauty, and timeless tradition. Inspired by heritage craftsmanship and modern
            elegance, curated to make every moment feel unforgettable.
          </p>
          <div className="hero-cta-row">
            <Link to="/adorn" className="btn-primary btn-glow">
              Discover More <ArrowRight size={17} />
            </Link>
            <Link to="/my-bridal-set" className="btn-outline">
              <Sparkles size={15} color="#D99F26" /> Curate My Bridal Set
            </Link>
          </div>

          <div className="hero-mini-stats">
            <div>
              <strong>5+</strong>
              <span>Adorn Collections</span>
            </div>
            <div>
              <strong>10%</strong>
              <span>Custom Set Privilege</span>
            </div>
            <div>
              <strong>Buy &amp; Rent</strong>
              <span>Bridal Suites</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-orbit-ring" aria-hidden="true" />
          <div className="hero-halo hero-float">
            <div className="hero-halo-inner">
              <img
                src="/images/hero-jewellery.jpg"
                alt="ZYVO Bridal Gold & Kemp Jewellery Display"
              />
            </div>
          </div>
          <div className="hero-floating-badge hero-badge-float">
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

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>✦ NECKPIECE</span>
          <span>✦ HAARAM</span>
          <span>✦ BANGLES</span>
          <span>✦ EARRINGS</span>
          <span>✦ BRIDAL RENTAL SETS</span>
          <span>✦ MY BRIDAL SET</span>
          <span>✦ ATTIRE COMING SOON</span>
          <span>✦ NECKPIECE</span>
          <span>✦ HAARAM</span>
          <span>✦ BANGLES</span>
          <span>✦ EARRINGS</span>
          <span>✦ BRIDAL RENTAL SETS</span>
          <span>✦ MY BRIDAL SET</span>
          <span>✦ ATTIRE COMING SOON</span>
        </div>
      </div>
    </section>
  );
}
