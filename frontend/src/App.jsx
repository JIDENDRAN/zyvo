import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { BagDrawer, RentalBookingModal } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { AdornPage } from './pages/AdornPage';
import { MyBridalSetPage } from './pages/MyBridalSetPage';
import { AttirePage } from './pages/AttirePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { zyvoApi } from './services/api';

export default function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [rentalProduct, setRentalProduct] = useState(null);

  const loadProducts = useCallback(() => {
    setLoading(true);
    zyvoApi
      .getProducts()
      .then((data) => setAllProducts(data.items || []))
      .catch((err) => console.error('Failed to load ZYVO catalogue:', err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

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

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                allProducts={allProducts}
                onAddToBag={handleAddToBag}
                onOpenRentalModal={setRentalProduct}
              />
            }
          />
          <Route
            path="/adorn"
            element={
              <AdornPage
                allProducts={allProducts}
                loading={loading}
                onAddToBag={handleAddToBag}
                onOpenRentalModal={setRentalProduct}
              />
            }
          />
          <Route
            path="/adorn/:category"
            element={
              <AdornPage
                allProducts={allProducts}
                loading={loading}
                onAddToBag={handleAddToBag}
                onOpenRentalModal={setRentalProduct}
              />
            }
          />
          <Route path="/my-bridal-set" element={<MyBridalSetPage allProducts={allProducts} />} />
          <Route path="/attire" element={<AttirePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPortalPage onCatalogueChanged={loadProducts} />} />
        </Routes>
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
                <div><Link to="/adorn/neckpiece">Neckpiece</Link></div>
                <div><Link to="/adorn/haaram">Haaram</Link></div>
                <div><Link to="/adorn/bangles">Bangles</Link></div>
                <div><Link to="/adorn/earrings">Earrings</Link></div>
              </div>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>Bridal &amp; Studio</div>
                <div><Link to="/adorn/bridal-rental-sets">Bridal Rental Sets</Link></div>
                <div><Link to="/my-bridal-set">My Bridal Set</Link></div>
                <div><Link to="/attire">Attire (Coming Soon)</Link></div>
                <div><Link to="/admin">Admin Portal</Link></div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ZYVO. All rights reserved.</span>
            <span>Elegance in every detail. Tradition in every touch.</span>
          </div>
        </div>
      </footer>

      <RentalBookingModal product={rentalProduct} onClose={() => setRentalProduct(null)} />
      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onRemove={handleRemoveFromBag}
        onClear={() => setBag([])}
      />
    </BrowserRouter>
  );
}
