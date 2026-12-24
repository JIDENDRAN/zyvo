import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Grid, Heart, List, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

const SIDEBAR_CATS = [
  { id: 'all', label: 'All Adorn' },
  { id: 'neckpiece', label: 'Neckpiece' },
  { id: 'haaram', label: 'Haaram' },
  { id: 'bangles', label: 'Bangles' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bridal-rental-sets', label: 'Bridal Rental Sets' }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function AdornPage({ allProducts, loading, onAddToBag, onOpenRentalModal }) {
  const { category } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [wishlist, setWishlist] = useState([]);

  const activeCategory = category || 'all';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const list = allProducts.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [allProducts, activeCategory, searchTerm, sortBy]);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <>
      <PageBanner
        title="Our Collections"
        subtitle="Explore our exquisite range of jewellery & bridal suites"
        breadcrumb="Products"
      />

      <section className="section" style={{ paddingTop: 34 }}>
        <div className="container collections-layout">
          <aside className="collections-sidebar">
            <h3>Categories</h3>
            <div className="cat-list">
              {SIDEBAR_CATS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-side-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => navigate(cat.id === 'all' ? '/adorn' : `/adorn/${cat.id}`)}
                >
                  <span>{cat.label}</span>
                  <ChevronRight size={15} />
                </button>
              ))}
              <Link to="/my-bridal-set" className="cat-side-btn">
                <span>My Bridal Set</span>
                <ChevronRight size={15} />
              </Link>
              <Link to="/attire" className="cat-side-btn">
                <span>Attire (Soon)</span>
                <ChevronRight size={15} />
              </Link>
            </div>
          </aside>

          <div>
            <div className="collections-toolbar">
              <div className="search-box">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search pieces..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  <option value="popular">Sort by: Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <button
                  type="button"
                  className={`icon-btn ${viewMode === 'grid' ? 'active-view' : ''}`}
                  aria-label="Grid view"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid size={16} />
                </button>
                <button
                  type="button"
                  className={`icon-btn ${viewMode === 'list' ? 'active-view' : ''}`}
                  aria-label="List view"
                  onClick={() => setViewMode('list')}
                >
                  <List size={16} />
                </button>
              </div>
            </div>

            {loading ? (
              <div className="collections-grid">
                {[0, 1, 2, 3].map((n) => (
                  <div key={n} className="skeleton-card" aria-hidden="true" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="story-card" style={{ textAlign: 'center' }}>
                <p>No pieces matched your filter.</p>
                <button
                  type="button"
                  className="btn-lavender-pill btn-sm-pill"
                  onClick={() => {
                    setSearchTerm('');
                    navigate('/adorn');
                  }}
                >
                  Show All Adorn
                </button>
              </div>
            ) : (
              <div className={viewMode === 'list' ? 'collections-list' : 'collections-grid'}>
                {filteredProducts.map((item) => {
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
                        <div className="clean-card-actions">
                          <button
                            type="button"
                            className="btn-lavender-pill btn-xs-pill"
                            style={{ flex: 1 }}
                            onClick={() => onAddToBag(item, 'buy')}
                          >
                            Add to Cart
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
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
