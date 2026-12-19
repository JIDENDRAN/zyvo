import { CalendarHeart, Search, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Adorn' },
  { id: 'neckpiece', label: 'Neckpiece' },
  { id: 'haaram', label: 'Haaram' },
  { id: 'bangles', label: 'Bangles' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bridal-rental-sets', label: 'Bridal Rental Sets' }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function CollectionsSection({
  products,
  loading,
  activeCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  searchInputRef,
  onAddToBag,
  onOpenRentalModal
}) {
  return (
    <section id="adorn" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">ZYVO Adorn • Curated Jewellery</span>
          <h2 className="section-title">Heirlooms for Your Story</h2>
          <p className="section-subtitle">
            Browse Neckpieces, Haarams, Bangles, Earrings, and complete Bridal Rental Sets.
            Available to own forever or reserve for your wedding celebrations.
          </p>
        </div>

        <div className="filter-bar">
          <div className="category-pills" role="tablist" aria-label="Jewellery categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} />
            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search kundan, haaram, bridal..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="product-grid" aria-label="Loading jewellery">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="skeleton-card" aria-hidden="true" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 20px', background: '#fff', borderRadius: '20px', border: '1px solid var(--zyvo-border)' }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>No pieces matched your filter.</p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((item) => (
              <article key={item.id} className="product-card">
                <div className="product-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="product-tag">{item.tags?.[0] || item.category}</span>
                </div>
                <div className="product-body">
                  <div className="product-cat">{item.category.replace(/-/g, ' ')}</div>
                  <h3 className="product-name">{item.name}</h3>
                  <p className="product-desc">{item.description}</p>
                  <div className="product-meta">
                    <strong>Finish:</strong> {item.finish} • <strong>Weight:</strong> {item.weight}
                  </div>
                  <div className="product-pricing">
                    <span className="price-buy">{formatINR(item.price)}</span>
                    {item.isRentable && (
                      <span className="price-rent">
                        Rent {formatINR(item.rentalPricePerDay)}/day
                      </span>
                    )}
                  </div>
                  <div className="product-actions">
                    <button
                      type="button"
                      className="btn-sm-primary"
                      onClick={() => onAddToBag(item, 'buy')}
                    >
                      <ShoppingBag size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      className="btn-sm-gold"
                      onClick={() => onOpenRentalModal(item)}
                    >
                      <CalendarHeart size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Reserve Rent
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
