import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const ADORN_HIGHLIGHTS = [
  { id: 'neckpiece', name: 'Neckpiece', image: '/images/neckpiece.jpg', note: 'Kundan & Polki Chokers' },
  { id: 'haaram', name: 'Haaram', image: '/images/haaram.jpg', note: 'Temple & Rani Haars' },
  { id: 'bangles', name: 'Bangles', image: '/images/bangles.jpg', note: 'Jadau Kadas & Stacks' },
  { id: 'earrings', name: 'Earrings', image: '/images/earrings.jpg', note: 'Jhumkas & Chandbalis' },
  { id: 'bridal-rental-sets', name: 'Bridal Rental Sets', image: '/images/bridal-rental.jpg', note: 'Complete Wedding Suites' }
];

export function HomePage({ allProducts, onAddToBag, onOpenRentalModal }) {
  const featured = allProducts.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <HeroSection />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Explore ZYVO Adorn</span>
            <h2 className="section-title">Curated Categories</h2>
            <p className="section-subtitle">
              Discover each signature collection or compose your own bespoke bridal suite.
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
                <Sparkles size={26} color="#F3BF4C" />
                <h3>My Bridal Set</h3>
                <p>Mix &amp; match your own suite with 10% set privilege.</p>
                <span className="tile-cta">Open Builder <ArrowRight size={14} /></span>
              </div>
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
    </>
  );
}
