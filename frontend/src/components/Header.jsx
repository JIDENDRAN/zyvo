import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, Shield, ShoppingBag, Sparkles, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/adorn', label: 'Adorn', icon: Sparkles },
  { to: '/my-bridal-set', label: 'My Bridal Set' },
  { to: '/attire', label: 'Attire', badge: 'Soon' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin', icon: Shield }
];

export function Header({ bagCount, onOpenBag }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <header className={`zyvo-header ${scrolled ? 'is-scrolled' : 'is-top'}`}>
        <div className="container zyvo-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.05 }}
              type="button"
              className="icon-btn"
              aria-label="Open navigation sidebar"
              onClick={() => setSidebarOpen(true)}
              title="Menu"
            >
              <Menu size={19} />
            </motion.button>

            <Link to="/" className="brand-lockup">
              <div className="brand-logo-frame">
                <img src="/images/zyvo-logo.jpg" alt="ZYVO Monogram" />
              </div>
              <div>
                <div className="brand-title">ZYVO</div>
                <div className="brand-tagline">Where Elegance Meets Tradition.</div>
              </div>
            </Link>
          </div>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);

              return (
                <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
                  {isActive && (
                    <motion.span
                      layoutId="zyvo-nav-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="nav-link-content">
                    {Icon && <Icon size={14} />}
                    {item.label}
                    {item.badge && <span className="soon-pill">{item.badge}</span>}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          <div className="header-actions">
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.06 }}
              type="button"
              className="icon-btn"
              aria-label="Browse Adorn collections"
              onClick={() => navigate('/adorn')}
              title="Browse Adorn Jewellery"
            >
              <Search size={18} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.06 }}
              type="button"
              className="icon-btn"
              aria-label="Open shopping bag"
              onClick={onOpenBag}
              title="Your ZYVO Bag"
            >
              <ShoppingBag size={18} />
              <AnimatePresence>
                {bagCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="bag-badge"
                  >
                    {bagCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            role="dialog"
            aria-modal="true"
          >
            <motion.aside
              className="zyvo-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sidebar-header">
                <div className="brand-lockup">
                  <div className="brand-logo-frame">
                    <img src="/images/zyvo-logo.jpg" alt="ZYVO" />
                  </div>
                  <div>
                    <div className="brand-title" style={{ color: '#fff', fontSize: '1.35rem' }}>ZYVO</div>
                    <div className="brand-tagline" style={{ color: 'var(--zyvo-gold)' }}>
                      Where Elegance Meets Tradition
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="sidebar-close"
                  aria-label="Close sidebar"
                  onClick={closeSidebar}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="sidebar-section">
                <div className="sidebar-label">Explore</div>
                <NavLink to="/" end className="sidebar-link" onClick={closeSidebar}>Home</NavLink>
                <NavLink to="/adorn" end className="sidebar-link" onClick={closeSidebar}>
                  <Sparkles size={15} color="#F3BF4C" /> All Adorn Jewellery
                </NavLink>
                <NavLink to="/my-bridal-set" className="sidebar-link" onClick={closeSidebar}>
                  My Bridal Set Builder
                </NavLink>
                <NavLink to="/attire" className="sidebar-link" onClick={closeSidebar}>
                  Attire <span className="soon-pill">Not Opened Yet</span>
                </NavLink>
              </div>

              <div className="sidebar-section">
                <div className="sidebar-label">Adorn Categories</div>
                <NavLink to="/adorn/neckpiece" className="sidebar-link" onClick={closeSidebar}>Neckpiece</NavLink>
                <NavLink to="/adorn/haaram" className="sidebar-link" onClick={closeSidebar}>Haaram</NavLink>
                <NavLink to="/adorn/bangles" className="sidebar-link" onClick={closeSidebar}>Bangles</NavLink>
                <NavLink to="/adorn/earrings" className="sidebar-link" onClick={closeSidebar}>Earrings</NavLink>
                <NavLink to="/adorn/bridal-rental-sets" className="sidebar-link" onClick={closeSidebar}>
                  Bridal Rental Sets
                </NavLink>
              </div>

              <div className="sidebar-section">
                <div className="sidebar-label">Maison &amp; Studio</div>
                <NavLink to="/about" className="sidebar-link" onClick={closeSidebar}>Our Story</NavLink>
                <NavLink to="/contact" className="sidebar-link" onClick={closeSidebar}>Private Consultation</NavLink>
                <NavLink to="/admin" className="sidebar-link" onClick={closeSidebar}>
                  <Shield size={15} color="#F3BF4C" /> Admin Portal
                </NavLink>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
