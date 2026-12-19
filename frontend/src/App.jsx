import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { MyBridalSetBuilder } from './components/MyBridalSetBuilder';
import { AttireComingSoon } from './components/AttireComingSoon';
import { AboutAndContact } from './components/AboutAndContact';
import { BagDrawer, RentalBookingModal } from './components/Modals';
import { zyvoApi } from './services/api';

export default function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [rentalProduct, setRentalProduct] = useState(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    zyvoApi
      .getProducts()
      .then((data) => {
        if (active) setAllProducts(data.items || []);
      })
      .catch((err) => console.error('Failed to load ZYVO catalogue:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((item) => {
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
  }, [allProducts, activeCategory, searchTerm]);

  const handleAddToBag = (product, mode = 'buy') => {
    setBag((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1, mode }];
    });
    setBagOpen(true);
  };

  const handleRemoveFromBag = (productId) => {
    setBag((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleFocusSearch = () => {
    const el = document.getElementById('adorn');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInputRef.current?.focus(), 350);
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main>
        <HeroSection />

        <CollectionsSection
          products={filteredProducts}
          loading={loading}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          searchInputRef={searchInputRef}
          onAddToBag={handleAddToBag}
          onOpenRentalModal={setRentalProduct}
        />

        <MyBridalSetBuilder allProducts={allProducts} />

        <AttireComingSoon />

        <AboutAndContact />
      </main>

      <footer className="zyvo-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--zyvo-gold)', fontWeight: 700 }}>
                ZYVO
              </div>
              <p style={{ fontSize: '0.88rem', maxWidth: 320, marginTop: 6 }}>
                Where Elegance Meets Tradition. Thoughtfully curated jewellery for every cherished moment.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', fontSize: '0.9rem' }}>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>Adorn</div>
                <div><a href="#adorn" onClick={() => setActiveCategory('neckpiece')}>Neckpiece</a></div>
                <div><a href="#adorn" onClick={() => setActiveCategory('haaram')}>Haaram</a></div>
                <div><a href="#adorn" onClick={() => setActiveCategory('bangles')}>Bangles</a></div>
                <div><a href="#adorn" onClick={() => setActiveCategory('earrings')}>Earrings</a></div>
              </div>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>Bridal &amp; Beyond</div>
                <div><a href="#adorn" onClick={() => setActiveCategory('bridal-rental-sets')}>Bridal Rental Sets</a></div>
                <div><a href="#my-bridal-set">My Bridal Set</a></div>
                <div><a href="#attire">Attire (Coming Soon)</a></div>
                <div><a href="#contact">Private Consultation</a></div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ZYVO. All rights reserved.</span>
            <span>Elegance in every detail. Tradition in every touch.</span>
          </div>
        </div>
      </footer>

      <RentalBookingModal
        product={rentalProduct}
        onClose={() => setRentalProduct(null)}
      />

      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onRemove={handleRemoveFromBag}
        onClear={() => setBag([])}
      />
    </>
  );
}
