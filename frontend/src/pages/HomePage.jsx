import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarHeart, Diamond, Headphones, Heart, Lock, ShieldCheck, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const MEDALLIONS = [
  { id: 'neckpiece', name: 'Neckpiece', image: '/images/neckpiece.jpg', to: '/adorn/neckpiece' },
  { id: 'haaram', name: 'Haaram', image: '/images/haaram.jpg', to: '/adorn/haaram' },
  { id: 'bangles', name: 'Bangles', image: '/images/bangles.jpg', to: '/adorn/bangles' },
  { id: 'earrings', name: 'Earrings', image: '/images/earrings.jpg', to: '/adorn/earrings' },
  { id: 'bridal-rental-sets', name: 'Bridal Rentals', image: '/images/bridal-rental.jpg', to: '/adorn/bridal-rental-sets' },
  { id: 'my-bridal-set', name: 'My Bridal Set', image: '/images/hero-jewellery.jpg', to: '/my-bridal-set' }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, loading, onAddToBag, onOpenRentalModal }) {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [wishlist, setWishlist] = useState([]);

  const spotlightItems = allProducts.filter((p) => p.featured).slice(0, 3);
  const activeSpotlight = spotlightItems[spotlightIdx] || allProducts[0];
  const showcaseGrid = allProducts.slice(0, 4);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <>
      {/* 1. Asymmetric Mosaic Hero */}
      <HeroSection />

      {/* 2. Circular Medallion Category Bar */}
      <section className="medallion-strip">
        <div className="container">
          <div className="medallion-row">
            {MEDALLIONS.map((m) => (
              <Link key={m.id} to={m.to} className="medallion-item">
                <div className="medallion-ring">
                  <img src={m.image} alt={m.name} loading="lazy" />
                </div>
                <span>{m.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Atelier Spotlight (Dark Charcoal & Gold Contrast) */}
      {activeSpotlight && (
        <section className="section" style={{ paddingTop: 28, paddingBottom: 28 }}>
          <div className="container">
            <div className="spotlight-atelier">
              <div className="spotlight-atelier-media">
                <img src={activeSpotlight.image} alt={activeSpotlight.name} />
              </div>
              <div className="spotlight-atelier-body">
                <span className="atelier-kicker">
                  <Sparkles size={14} color="#F3BF4C" /> Atelier Spotlight
                </span>
                <h2>{activeSpotlight.name}</h2>
                <p>{activeSpotlight.description}</p>
                <div className="atelier-specs">
                  <span><strong>Finish:</strong> {activeSpotlight.finish}</span>
                  <span><strong>Weight:</strong> {activeSpotlight.weight}</span>
                </div>
                <div className="atelier-price-row">
                  <strong>{formatINR(activeSpotlight.price)}</strong>
                  <span>or Rent {formatINR(activeSpotlight.rentalPricePerDay)}/day</span>
                </div>
                <div className="atelier-actions">
                  <button
                    type="button"
                    className="btn-gold"
                    onClick={() => onAddToBag(activeSpotlight, 'buy')}
                  >
                    <ShoppingBag size={15} /> Add to Cart
                  </button>
                  <button
                    type="button"
                    className="btn-outline-light"
                    onClick={() => onOpenRentalModal(activeSpotlight)}
                  >
                    <CalendarHeart size={15} /> Reserve Rental
                  </button>
                </div>

                {spotlightItems.length > 1 && (
                  <div className="atelier-switcher">
                    {spotlightItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`atelier-switch-pill ${idx === spotlightIdx ? 'active' : ''}`}
                        onClick={() => setSpotlightIdx(idx)}
                      >
                        0{idx + 1} • {item.category.replace(/-/g, ' ')}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. 4-Column Curated Pieces */}
      <section className="section" style={{ paddingTop: 28, paddingBottom: 36 }}>
        <div className="container">
          <div className="section-row-head">
            <div>
              <span className="section-kicker">Curated Selection</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Signature Pieces</h2>
            </div>
            <Link to="/adorn" className="btn-lavender-outline btn-sm-pill">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="collections-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" style={{ height: 320 }} aria-hidden="true" />
              ))}
            </div>
          ) : (
            <div className="four-col-grid">
              {showcaseGrid.map((item) => {
                const liked = wishlist.includes(item.id);
                return (
                  <article key={item.id} className="clean-product-card">
                    <div className="clean-product-media">
                      <Link to={`/product/${item.id}`} style={{ display: 'block', height: '100%' }}>
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </Link>
                      <button
                        type="button"
                        className={`wishlist-heart ${liked ? 'liked' : ''}`}
                        aria-label={`Save ${item.name}`}
                        onClick={() => toggleWishlist(item.id)}
                      >
                        <Heart size={15} fill={liked ? '#7D5BA6' : 'none'} />
                      </button>
                    </div>
                    <div className="clean-product-body">
                      <Link to={`/product/${item.id}`}>
                        <h3>{item.name}</h3>
                      </Link>
                      <div className="clean-price-row">
                        <strong>{formatINR(item.price)}</strong>
                      </div>
                      <button
                        type="button"
                        className="btn-lavender-pill btn-xs-pill"
                        style={{ width: '100%' }}
                        onClick={() => onAddToBag(item, 'buy')}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. 4-Step My Bridal Set Flow */}
      <section className="section" style={{ paddingTop: 10, paddingBottom: 36 }}>
        <div className="container">
          <div className="bridal-flow-card">
            <div className="bridal-flow-head">
              <div>
                <span className="studio-kicker"><Sparkles size={14} /> Custom Bridal Studio</span>
                <h2>Design Your 4-Piece “My Bridal Set”</h2>
              </div>
              <Link to="/my-bridal-set" className="btn-lavender-pill btn-sm-pill">
                Start Building <ArrowRight size={14} />
              </Link>
            </div>
            <div className="bridal-steps-row">
              <div className="bridal-step"><span>01</span><strong>Pick Neckpiece</strong></div>
              <div className="bridal-step"><span>02</span><strong>Add Haaram</strong></div>
              <div className="bridal-step"><span>03</span><strong>Match Bangles</strong></div>
              <div className="bridal-step"><span>04</span><strong>Finish with Earrings</strong></div>
              <div className="bridal-step highlight"><span>10%</span><strong>Set Privilege</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Attire Banner + Bottom Trust Bar */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: 44 }}>
        <div className="container">
          <div className="attire-mini-strip">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <img src="/images/attire-coming-soon.jpg" alt="ZYVO Attire" className="attire-mini-thumb" />
              <div>
                <span className="coming-tag"><Lock size={11} /> Not Opened Yet</span>
                <h3 style={{ fontSize: '1.45rem', color: '#3D2854', marginTop: 4 }}>ZYVO Attire — Heritage Sarees &amp; Bridal Wear</h3>
              </div>
            </div>
            <Link to="/attire" className="btn-lavender-pill btn-sm-pill">
              Notify Me <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <div className="lavender-trust-strip">
        <div className="container lavender-trust-grid">
          <div className="lavender-trust-item">
            <Diamond size={19} strokeWidth={1.6} color="#5A3E7A" />
            <span>Premium Quality</span>
          </div>
          <div className="lavender-trust-item">
            <Truck size={19} strokeWidth={1.6} color="#5A3E7A" />
            <span>Free Shipping</span>
          </div>
          <div className="lavender-trust-item">
            <ShieldCheck size={19} strokeWidth={1.6} color="#5A3E7A" />
            <span>Secure Payments</span>
          </div>
          <div className="lavender-trust-item">
            <Headphones size={19} strokeWidth={1.6} color="#5A3E7A" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </>
  );
}
