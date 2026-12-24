import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Heart, Minus, Plus, Star } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function ProductDetailPage({ allProducts, onAddToBag, onOpenRentalModal }) {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === id) || allProducts[0];

  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('details');
  const [selectedThumb, setSelectedThumb] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedThumb(0);
    setQty(1);
  }, [id]);

  if (!product) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p>Loading piece details...</p>
        </div>
      </section>
    );
  }

  const gallery = [product.image, '/images/hero-jewellery.jpg', '/images/bangles.jpg'];
  const mrp = Math.round(product.price * 1.15);

  const handleAddMultiple = () => {
    for (let i = 0; i < qty; i += 1) {
      onAddToBag(product, 'buy');
    }
  };

  return (
    <>
      <PageBanner title={product.name} subtitle="Crafted with timeless tradition" breadcrumb={product.name} />

      <section className="section" style={{ paddingTop: 34 }}>
        <div className="container pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-thumbs">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  className={`pdp-thumb-btn ${selectedThumb === idx ? 'active' : ''}`}
                  onClick={() => setSelectedThumb(idx)}
                >
                  <img src={src} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
            <div className="pdp-main-media">
              <img src={gallery[selectedThumb]} alt={product.name} />
              <button
                type="button"
                className={`wishlist-heart ${liked ? 'liked' : ''}`}
                aria-label="Save to wishlist"
                onClick={() => setLiked((v) => !v)}
              >
                <Heart size={16} fill={liked ? '#7D5BA6' : 'none'} />
              </button>
            </div>
          </div>

          <div className="pdp-info">
            <h1>{product.name}</h1>
            <div className="pdp-rating">
              {[0, 1, 2, 3, 4].map((n) => (
                <Star key={n} size={15} fill="#F3BF4C" color="#F3BF4C" />
              ))}
              <span>4.8 (120 reviews)</span>
            </div>

            <div className="pdp-price-row">
              <span className="pdp-price">{formatINR(product.price)}</span>
              <span className="mrp-strike">{formatINR(mrp)}</span>
              <span className="discount-badge">14% OFF</span>
            </div>

            <p className="pdp-desc">{product.description}</p>

            <ul className="pdp-checks">
              <li><CheckCircle2 size={16} color="#5A3E7A" /> Premium Quality</li>
              <li><CheckCircle2 size={16} color="#5A3E7A" /> Lightweight Design</li>
              <li><CheckCircle2 size={16} color="#5A3E7A" /> Traditional &amp; Elegant</li>
            </ul>

            <div className="pdp-buy-row">
              <div className="qty-stepper">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus size={14} />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                  <Plus size={14} />
                </button>
              </div>

              <button type="button" className="btn-lavender-pill" style={{ flex: 1 }} onClick={handleAddMultiple}>
                Add to Cart
              </button>

              <button
                type="button"
                className="btn-lavender-outline btn-sm-pill"
                onClick={() => onOpenRentalModal(product)}
              >
                Rent {formatINR(product.rentalPricePerDay)}/day
              </button>
            </div>

            <div className="pdp-accordions">
              <div className="pdp-acc-item">
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? '' : 'details')}
                >
                  <span>Product Details</span>
                  <ChevronDown size={16} />
                </button>
                {openAccordion === 'details' && (
                  <div className="pdp-acc-body">
                    <p><strong>Material:</strong> {product.material}</p>
                    <p><strong>Finish:</strong> {product.finish}</p>
                    <p><strong>Weight:</strong> {product.weight}</p>
                  </div>
                )}
              </div>

              <div className="pdp-acc-item">
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')}
                >
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown size={16} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pdp-acc-body">
                    <p>Complimentary insured shipping across India. Bridal rental trials available in-studio or via video styling.</p>
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <Link to="/adorn" style={{ color: '#5A3E7A', fontSize: '0.88rem', fontWeight: 600 }}>
                ← Back to Our Collections
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
