import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, loading, onAddToBag }) {
  const [wishlist, setWishlist] = useState([]);
  const bestsellers = allProducts.slice(0, 4);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <>
      <HeroSection />

      <section className="section" style={{ paddingTop: 34, paddingBottom: 48 }}>
        <div className="container">
          <div className="lined-heading">
            <span className="heading-line" />
            <h2>Bestsellers</h2>
            <span className="heading-line" />
          </div>

          {loading ? (
            <div className="four-col-grid">
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="skeleton-card" style={{ height: 320 }} aria-hidden="true" />
              ))}
            </div>
          ) : (
            <div className="four-col-grid">
              {bestsellers.map((item) => {
                const liked = wishlist.includes(item.id);
                const mrp = Math.round(item.price * 1.15);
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
                        <span className="mrp-strike">{formatINR(mrp)}</span>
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

          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <Link to="/adorn" className="btn-lavender-outline btn-sm-pill">
              Explore All Collections <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
