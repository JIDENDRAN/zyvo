import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarHeart, Crown, Lock, Sparkles } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const ADORN_HIGHLIGHTS = [
  { id: 'neckpiece', name: 'Neckpiece', image: '/images/neckpiece.jpg', note: 'Kundan & Polki Chokers' },
  { id: 'haaram', name: 'Haaram', image: '/images/haaram.jpg', note: 'Temple & Rani Haars' },
  { id: 'bangles', name: 'Bangles', image: '/images/bangles.jpg', note: 'Jadau Kadas & Stacks' },
  { id: 'earrings', name: 'Earrings', image: '/images/earrings.jpg', note: 'Jhumkas & Chandbalis' },
  { id: 'bridal-rental-sets', name: 'Bridal Rental Sets', image: '/images/bridal-rental.jpg', note: 'Complete Wedding Suites' }
];

const OCCASIONS = [
  {
    id: 'muhurtham',
    label: 'Muhurtham',
    title: 'Sacred Temple Gold & Kemp Suites',
    copy: 'Pair a Lakshmi Long Haaram with an Antique Temple Collar and Dome Jhumkas for timeless morning vows.',
    cta: 'Shop Temple & Haaram',
    to: '/adorn/haaram',
    image: '/images/haaram.jpg'
  },
  {
    id: 'reception',
    label: 'Reception',
    title: 'Luminous Polki & Pearl Glamour',
    copy: 'Statement kundan chokers and cascading pearl chandbalis designed to shimmer under evening chandeliers.',
    cta: 'Shop Neckpieces',
    to: '/adorn/neckpiece',
    image: '/images/neckpiece.jpg'
  },
  {
    id: 'sangeet',
    label: 'Sangeet',
    title: 'Sculpted Jadau Bangles & Chandbalis',
    copy: 'Lightweight, dance-ready polki kadas and crescent earrings that catch every spotlight.',
    cta: 'Shop Bangles & Earrings',
    to: '/adorn/bangles',
    image: '/images/bangles.jpg'
  },
  {
    id: 'bridal-suite',
    label: 'Full Bridal Suite',
    title: 'Reserve Complete 6-Piece Bridal Sets',
    copy: 'Rent a curated royal suite for your wedding dates or compose your own with 10% set privilege.',
    cta: 'Explore Bridal Rentals',
    to: '/adorn/bridal-rental-sets',
    image: '/images/bridal-rental.jpg'
  }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, onAddToBag, onOpenRentalModal }) {
  const [occasionIdx, setOccasionIdx] = useState(0);
  const activeOccasion = OCCASIONS[occasionIdx];
  const featured = allProducts.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <HeroSection />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Explore ZYVO Adorn</span>
            <h2 className="section-title">Curated Collections</h2>
            <p className="section-subtitle">
              Crafted to make every moment special — step into each signature category or build your own bridal suite.
            </p>
          </div>

          <div className="category-cards-grid">
            {ADORN_HIGHLIGHTS.map((cat) => (
              <Link key={cat.id} to={`/adorn/${cat.id}`} className="category-tile">
                <img src={cat.image} alt={cat.name} />
                <div className="category-tile-overlay">
                  <h3>{cat.name}</h3>
                  <span>{cat.note}</span>
                </div>
              </Link>
            ))}
            <Link to="/my-bridal-set" className="category-tile category-tile-special">
              <div className="category-tile-special-inner">
                <Sparkles size={28} color="#F3BF4C" />
                <h3>My Bridal Set</h3>
                <p>Mix &amp; match your own suite with 10% set privilege.</p>
                <span className="tile-cta">Open Builder <ArrowRight size={14} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="occasion-showcase">
            <div className="occasion-tabs">
              <span className="section-kicker" style={{ color: 'var(--zyvo-gold)' }}>
                Style by Ceremony
              </span>
              <h2 style={{ fontSize: '2.3rem', color: '#fff', marginBottom: 18 }}>
                Find Your Bridal Moment
              </h2>
              <div className="occasion-btn-list">
                {OCCASIONS.map((occ, idx) => (
                  <button
                    key={occ.id}
                    type="button"
                    className={`occasion-tab-btn ${idx === occasionIdx ? 'active' : ''}`}
                    onClick={() => setOccasionIdx(idx)}
                  >
                    {occ.label}
                  </button>
                ))}
              </div>
              <h3 style={{ fontSize: '1.65rem', color: 'var(--zyvo-gold)', marginTop: 22, marginBottom: 8 }}>
                {activeOccasion.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.82)', marginBottom: 22 }}>
                {activeOccasion.copy}
              </p>
              <Link to={activeOccasion.to} className="btn-gold">
                {activeOccasion.cta} <ArrowRight size={16} />
              </Link>
            </div>
            <div className="occasion-media">
              <img key={activeOccasion.image} src={activeOccasion.image} alt={activeOccasion.title} />
            </div>
          </div>
        </div>
      </section>

      <section className="section experience-band">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 38 }}>
            <span className="section-kicker" style={{ color: 'var(--zyvo-gold)' }}>The ZYVO Experience</span>
            <h2 className="section-title" style={{ color: '#fff' }}>Three Ways to Adorn Your Day</h2>
          </div>

          <div className="experience-grid">
            <Link to="/adorn" className="experience-card">
              <div className="exp-icon"><Crown size={22} /></div>
              <span className="exp-num">01</span>
              <h3>Heirloom Adorn</h3>
              <p>Own timeless kundan chokers, temple haarams, jadau bangles, and pearl jhumkas.</p>
              <span className="exp-link">Shop Collection <ArrowRight size={14} /></span>
            </Link>

            <Link to="/my-bridal-set" className="experience-card">
              <div className="exp-icon"><Sparkles size={22} /></div>
              <span className="exp-num">02</span>
              <h3>My Bridal Set Studio</h3>
              <p>Compose your custom 4-piece bridal look and unlock a 10% set privilege automatically.</p>
              <span className="exp-link">Build Your Set <ArrowRight size={14} /></span>
            </Link>

            <Link to="/adorn/bridal-rental-sets" className="experience-card">
              <div className="exp-icon"><CalendarHeart size={22} /></div>
              <span className="exp-num">03</span>
              <h3>Bridal Rental Concierge</h3>
              <p>Reserve grand 5- and 6-piece royal bridal suites for your wedding dates with studio trials.</p>
              <span className="exp-link">Explore Rentals <ArrowRight size={14} /></span>
            </Link>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section" style={{ background: 'var(--zyvo-purple-soft)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-kicker">Signature Highlights</span>
              <h2 className="section-title">Most Loved by Brides</h2>
            </div>

            <div className="product-grid">
              {featured.map((item) => (
                <article key={item.id} className="product-card">
                  <div className="product-media">
                    <img src={item.image} alt={item.name} />
                    <span className="product-tag">{item.tags?.[0] || item.category}</span>
                  </div>
                  <div className="product-body">
                    <div className="product-cat">{item.category.replace(/-/g, ' ')}</div>
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-desc">{item.description}</p>
                    <div className="product-pricing">
                      <span className="price-buy">{formatINR(item.price)}</span>
                      {item.isRentable && (
                        <span className="price-rent">Rent {formatINR(item.rentalPricePerDay)}/day</span>
                      )}
                    </div>
                    <div className="product-actions">
                      <button
                        type="button"
                        className="btn-sm-primary"
                        onClick={() => onAddToBag(item, 'buy')}
                      >
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        className="btn-sm-gold"
                        onClick={() => onOpenRentalModal(item)}
                      >
                        Reserve Rent
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 34 }}>
              <Link to="/adorn" className="btn-primary">
                View Full Adorn Catalogue <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="attire-teaser-banner">
            <div>
              <span className="attire-pill-inline">
                <Lock size={12} /> Attire • Not Opened Yet
              </span>
              <h2>ZYVO Attire is Arriving Soon</h2>
              <p>
                Heritage Banarasi weaves and bridal ensembles crafted to pair with your ZYVO jewellery.
              </p>
            </div>
            <Link to="/attire" className="btn-gold">
              Join Early Access <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
