import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Heart, ShoppingBag } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

function HangerIcon() {
  return (
    <svg className="ref-card-icon" viewBox="0 0 40 30" fill="none" aria-hidden="true">
      <path
        d="M20 9.5C20 8.1 21.1 7 22.4 7C23.5 7 24.4 6.1 24.4 5C24.4 3.6 23.2 2.5 21.5 2.5C19.6 2.5 18.4 3.7 18.4 5.3"
        stroke="#4A2D6B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M20 9.5L4.5 20.8C3.2 21.7 3.9 23.8 5.5 23.8H34.5C36.1 23.8 36.8 21.7 35.5 20.8L20 9.5Z"
        stroke="#4A2D6B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FALLBACK_BESTSELLERS = [
  { id: 'np-01', name: 'Rajwada Ruby Kundan Choker', price: 18500, image: '/images/neckpiece.jpg' },
  { id: 'er-01', name: 'Meenakshi Royal Dome Jhumkas', price: 6800, image: '/images/earrings.jpg' },
  { id: 'hr-01', name: 'Mahalakshmi Heritage Long Haaram', price: 26500, image: '/images/haaram.jpg' },
  { id: 'bg-01', name: 'Padmini Jadau Polki Kadas', price: 11800, image: '/images/bangles.jpg' },
  { id: 'br-01', name: 'The Maharani Bridal Suite', price: 54000, image: '/images/bridal-rental.jpg' }
];

export function HomePage({ allProducts, onAddToBag }) {
  const [wishlist, setWishlist] = useState([]);

  // Pick 5 visually distinct items across categories; fall back to local highlights during API cold-start
  const bestsellers = useMemo(() => {
    const source = allProducts && allProducts.length > 0 ? allProducts : FALLBACK_BESTSELLERS;
    const seenImages = new Set();
    const unique = [];
    for (const item of source) {
      if (!seenImages.has(item.image)) {
        seenImages.add(item.image);
        unique.push(item);
      }
      if (unique.length === 5) break;
    }
    if (unique.length < 5) {
      for (const item of FALLBACK_BESTSELLERS) {
        if (!seenImages.has(item.image)) {
          seenImages.add(item.image);
          unique.push(item);
        }
        if (unique.length === 5) break;
      }
    }
    return unique;
  }, [allProducts]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="ref-home-page">
      <HeroSection />

      {/* Two Split Feature Cards: Attire & Adorn (ALWAYS horizontal, seamlessly faded) */}
      <section className="ref-split-section">
        <div className="container ref-split-grid">
          <div className="ref-split-card">
            <div className="ref-split-media ref-media-attire">
              <img src="/images/attire-portrait.jpg" alt="ZYVO Attire — Sarees, Kurtis, Sets, Ethnic Wear" />
              <div className="ref-media-fade" aria-hidden="true" />
            </div>
            <div className="ref-split-body">
              <HangerIcon />
              <h2>Attire</h2>
              <p>Sarees | Kurtis | Sets | Ethnic Wear</p>
              <Link to="/attire" className="ref-pill-btn ref-pill-sm">
                Explore Attire <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="ref-split-card">
            <div className="ref-split-media ref-media-adorn">
              <img src="/images/neckpiece.jpg" alt="ZYVO Adorn — Necklaces, Earrings, Bangles, Rings" />
              <div className="ref-media-fade" aria-hidden="true" />
            </div>
            <div className="ref-split-body">
              <Diamond className="ref-card-icon" strokeWidth={1.6} color="#4A2D6B" />
              <h2>Adorn</h2>
              <p>Necklaces | Earrings | Bangles | Rings | Silver Essentials</p>
              <Link to="/adorn" className="ref-pill-btn ref-pill-sm">
                Explore Adorn <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers 5-Column Strip */}
      <section className="ref-bestsellers-section">
        <div className="container">
          <div className="ref-lined-heading">
            <span className="ref-heading-line" />
            <h2>Bestsellers</h2>
            <span className="ref-heading-line" />
          </div>

          <div className="ref-bestseller-grid">
            {bestsellers.map((item) => {
              const liked = wishlist.includes(item.id);
              return (
                <article key={item.id} className="ref-bestseller-card">
                  <Link to={`/product/${item.id}`} className="ref-bestseller-link">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>
                  <button
                    type="button"
                    className={`ref-heart-btn ${liked ? 'liked' : ''}`}
                    aria-label={`Save ${item.name}`}
                    onClick={() => toggleWishlist(item.id)}
                  >
                    <Heart size={14} strokeWidth={1.7} fill={liked ? '#7D5BA6' : 'none'} />
                  </button>
                  <button
                    type="button"
                    className="ref-quick-add"
                    onClick={() => onAddToBag(item, 'buy')}
                  >
                    <ShoppingBag size={12} /> {formatINR(item.price)}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
