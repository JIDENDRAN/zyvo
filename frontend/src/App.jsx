import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { BagDrawer, RentalBookingModal } from './components/Modals';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AdornPage } from './pages/AdornPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { MyBridalSetPage } from './pages/MyBridalSetPage';
import { AttirePage } from './pages/AttirePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { zyvoApi } from './services/api';

function AnimatedRoutes({
  allProducts,
  loading,
  bag,
  onAddToBag,
  onUpdateQty,
  onRemoveFromBag,
  onClearBag,
  onOpenRentalModal,
  onCatalogueChanged
}) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage
                allProducts={allProducts}
                loading={loading}
                onAddToBag={onAddToBag}
                onOpenRentalModal={onOpenRentalModal}
              />
            </PageTransition>
          }
        />
        <Route
          path="/adorn"
          element={
            <PageTransition>
              <AdornPage
                allProducts={allProducts}
                loading={loading}
                onAddToBag={onAddToBag}
                onOpenRentalModal={onOpenRentalModal}
              />
            </PageTransition>
          }
        />
        <Route
          path="/adorn/:category"
          element={
            <PageTransition>
              <AdornPage
                allProducts={allProducts}
                loading={loading}
                onAddToBag={onAddToBag}
                onOpenRentalModal={onOpenRentalModal}
              />
            </PageTransition>
          }
        />
        <Route
          path="/product/:id"
          element={
            <PageTransition>
              <ProductDetailPage
                allProducts={allProducts}
                onAddToBag={onAddToBag}
                onOpenRentalModal={onOpenRentalModal}
              />
            </PageTransition>
          }
        />
        <Route
          path="/my-bridal-set"
          element={
            <PageTransition>
              <MyBridalSetPage allProducts={allProducts} />
            </PageTransition>
          }
        />
        <Route
          path="/attire"
          element={
            <PageTransition>
              <AttirePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="/cart"
          element={
            <PageTransition>
              <CartPage
                items={bag}
                onUpdateQty={onUpdateQty}
                onRemove={onRemoveFromBag}
                onClear={onClearBag}
              />
            </PageTransition>
          }
        />
        <Route
          path="/admin"
          element={
            <PageTransition>
              <AdminPortalPage onCatalogueChanged={onCatalogueChanged} />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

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

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setBag((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setBag((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: nextQty } : i))
    );
  };

  const handleRemoveFromBag = (productId) => {
    setBag((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgressBar />
        <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

        <main>
          <AnimatedRoutes
            allProducts={allProducts}
            loading={loading}
            bag={bag}
            onAddToBag={handleAddToBag}
            onUpdateQty={handleUpdateQty}
            onRemoveFromBag={handleRemoveFromBag}
            onClearBag={() => setBag([])}
            onOpenRentalModal={setRentalProduct}
            onCatalogueChanged={loadProducts}
          />
        </main>

        <footer className="zyvo-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--zyvo-gold)', fontWeight: 700 }}>
                  ZYVO
                </div>
                <p style={{ fontSize: '0.88rem', maxWidth: 320, marginTop: 6 }}>
                  Attire &amp; Adorn — Elegance in Every Drape &amp; Design.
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
                  <div style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>Studio &amp; Support</div>
                  <div><Link to="/adorn/bridal-rental-sets">Bridal Rental Sets</Link></div>
                  <div><Link to="/my-bridal-set">My Bridal Set</Link></div>
                  <div><Link to="/cart">Your Cart</Link></div>
                  <div><Link to="/contact">Contact Us</Link></div>
                  <div><Link to="/admin">Admin Portal</Link></div>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} ZYVO. All rights reserved.</span>
              <span>No.1 Fashion Street, Coimbatore - 641001</span>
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
    </MotionConfig>
  );
}
