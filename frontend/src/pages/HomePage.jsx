import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Heart, Shirt, ShoppingBag, Sparkles } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Reveal, StaggerGrid, StaggerItem, TiltCard } from '../components/MotionPrimitives';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, loading, onAddToBag, onOpenRentalModal }) {
  const [wishlist, setWishlist] = useState([]);
  const bestsellers = allProducts.slice(0, 5);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <>
      <HeroSection />

      {/* Two Split Feature Cards: Attire & Adorn */}
      <section className="split-cards-section">
        <div className="container split-cards-grid">
          <Reveal direction="left">
            <TiltCard className="split-feature-card">
              <div className="split-feature-media">
                <img src="/images/attire-portrait.jpg" alt="ZYVO Attire — Sarees, Kurtis & Ethnic Wear" />
              </div>
              <div className="split-feature-body">
                <Shirt size={30} strokeWidth={1.5} color="#5A3E7A" />
                <h2>Attire</h2>
                <p>Sarees | Kurtis | Sets | Ethnic Wear</p>
                <span className="coming-tag">Not Opened Yet</span>
                <Link to="/attire" className="btn-lavender-pill btn-sm-pill">
                  Explore Attire <ArrowRight size={14} />
                </Link>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal direction="right">
            <TiltCard className="split-feature-card">
              <div className="split-feature-media">
                <img src="/images/neckpiece.jpg" alt="ZYVO Adorn — Neckpieces, Haarams, Bangles & Earrings" />
              </div>
              <div className="split-feature-body">
                <Diamond size={30} strokeWidth={1.5} color="#5A3E7A" />
                <h2>Adorn</h2>
                <p>Neckpiece | Haaram | Bangles | Earrings | Bridal Sets</p>
                <Link to="/adorn" className="btn-lavender-pill btn-sm-pill">
                  Explore Adorn <ArrowRight size={14} />
                </Link>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Bestsellers 5-Column Strip */}
      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          <div className="lined-heading">
            <span className="heading-line" />
            <h2>Bestsellers</h2>
            <span className="heading-line" />
          </div>

          {loading ? (
            <div className="bestseller-grid">
              {[0, 1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton-card" style={{ height: 310 }} aria-hidden="true" />
              ))}
            </div>
          ) : (
            <StaggerGrid className="bestseller-grid">
              {bestsellers.map((item) => {
                const liked = wishlist.includes(item.id);
                return (
                  <StaggerItem key={item.id}>
                    <article className="bestseller-card">
                      <div className="bestseller-media">
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <button
                          type="button"
                          className={`wishlist-heart ${liked ? 'liked' : ''}`}
                          aria-label={`Save ${item.name}`}
                          onClick={() => toggleWishlist(item.id)}
                        >
                          <Heart size={15} fill={liked ? '#7D5BA6' : 'none'} />
                        </button>
                      </div>
                      <div className="bestseller-body">
                        <div className="bestseller-cat">{item.category.replace(/-/g, ' ')}</div>
                        <h3>{item.name}</h3>
                        <div className="bestseller-price">{formatINR(item.price)}</div>
                        <div className="bestseller-actions">
                          <button
                            type="button"
                            className="btn-lavender-pill btn-xs-pill"
                            onClick={() => onAddToBag(item, 'buy')}
                          >
                            <ShoppingBag size={13} /> Add
                          </button>
                          <button
                            type="button"
                            className="btn-lavender-outline btn-xs-pill"
                            onClick={() => onOpenRentalModal(item)}
                          >
                            Rent
                          </button>
                        </div>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* My Bridal Set Studio CTA */}
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <Reveal>
            <div className="lavender-studio-banner">
              <div>
                <span className="studio-kicker">
                  <Sparkles size={14} /> Bespoke Bridal Studio
                </span>
                <h2>Curate Your Own “My Bridal Set”</h2>
                <p>
                  Pair a Neckpiece, Haaram, Bangles, and Earrings to unlock a 10% custom set
                  privilege on purchase or bridal rental.
                </p>
              </div>
              <Link to="/my-bridal-set" className="btn-lavender-pill">
                Open Bridal Set Builder <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
