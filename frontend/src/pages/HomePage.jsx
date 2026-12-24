import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Heart, Shirt, ShoppingBag } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, loading, onAddToBag }) {
  const [wishlist, setWishlist] = useState([]);
  const bestsellers = allProducts.slice(0, 5);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <>
      <HeroSection />

      {/* Two Split Feature Cards: Attire (silk fabric only, no woman photo) & Adorn */}
      <section className="split-cards-section">
        <div className="container split-cards-grid">
          <div className="split-feature-card">
            <div className="split-feature-media">
              <img src="/images/attire-coming-soon.jpg" alt="ZYVO Attire — Heritage Banarasi Silk" />
            </div>
            <div className="split-feature-body">
              <Shirt size={30} strokeWidth={1.4} color="#5A3E7A" />
              <h2>Attire</h2>
              <p>Sarees | Kurtis | Sets | Ethnic Wear</p>
              <Link to="/attire" className="btn-lavender-pill btn-sm-pill">
                Explore Attire <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="split-feature-card">
            <div className="split-feature-media">
              <img src="/images/neckpiece.jpg" alt="ZYVO Adorn — Neckpiece, Haaram, Bangles, Earrings" />
            </div>
            <div className="split-feature-body">
              <Diamond size={30} strokeWidth={1.4} color="#5A3E7A" />
              <h2>Adorn</h2>
              <p>Neckpiece | Haaram | Bangles | Earrings | Bridal Sets</p>
              <Link to="/adorn" className="btn-lavender-pill btn-sm-pill">
                Explore Adorn <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers 5-Column Strip */}
      <section className="section" style={{ paddingTop: 22, paddingBottom: 48 }}>
        <div className="container">
          <div className="lined-heading">
            <span className="heading-line" />
            <h2>Bestsellers</h2>
            <span className="heading-line" />
          </div>

          {loading ? (
            <div className="bestseller-grid">
              {[0, 1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton-card" style={{ height: 260 }} aria-hidden="true" />
              ))}
            </div>
          ) : (
            <div className="bestseller-grid">
              {bestsellers.map((item) => {
                const liked = wishlist.includes(item.id);
                return (
                  <article key={item.id} className="bestseller-card">
                    <div className="bestseller-media">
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
                      <button
                        type="button"
                        className="bestseller-quick-add"
                        onClick={() => onAddToBag(item, 'buy')}
                      >
                        <ShoppingBag size={13} /> {formatINR(item.price)}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
