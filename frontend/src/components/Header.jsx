import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Menu, Search, Shield, ShoppingBag, Sparkles, User, X } from 'lucide-react';

function LotusMark() {
  return (
    <svg width="26" height="18" viewBox="0 0 36 24" fill="none" aria-hidden="true">
      <path
        d="M18 2C15.5 7 15.5 13 18 18C20.5 13 20.5 7 18 2Z"
        stroke="#5A3E7A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 18C12.5 15 9 10 10.5 5C14 6.5 16.5 11.5 18 18Z"
        stroke="#5A3E7A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 18C23.5 15 27 10 25.5 5C22 6.5 19.5 11.5 18 18Z"
        stroke="#5A3E7A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 19C10.5 19 5.5 15.5 4 10.5C8.5 11 13.5 14 18 19Z"
        stroke="#5A3E7A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 19C25.5 19 30.5 15.5 32 10.5C27.5 11 22.5 14 18 19Z"
        stroke="#5A3E7A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header({ bagCount, wishlistCount = 0, onOpenBag }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adornMenuOpen, setAdornMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <div className="promo-strip">
        ✨ Launch Offer : Flat 10% Off on Your First Order &nbsp;|&nbsp; Use Code: <strong>ZYVO10</strong> ✨
      </div>

      <header className={`zyvo-header lavender-header ${scrolled ? 'is-scrolled' : 'is-top'}`}>
        <div className="container zyvo-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="icon-btn-clean mobile-menu-btn"
              aria-label="Open navigation sidebar"
              onClick={() => setSidebarOpen(true)}
              title="Menu"
            >
              <Menu size={20} />
            </button>

            <Link to="/" className="brand-lockup-centered">
              <LotusMark />
              <div className="brand-wordmark">ZYVO</div>
              <div className="brand-subline">
                <span className="line" />
                <span>Attire &amp; Adorn</span>
                <span className="line" />
              </div>
            </Link>
          </div>

          <nav className="nav-links-clean" aria-label="Primary Navigation">
            <NavLink to="/" end className="nav-clean-link">Home</NavLink>
            <NavLink to="/attire" className="nav-clean-link">
              Attire <ChevronDown size={13} />
            </NavLink>

            <div
              className="nav-dropdown-wrap"
              onMouseEnter={() => setAdornMenuOpen(true)}
              onMouseLeave={() => setAdornMenuOpen(false)}
            >
              <NavLink to="/adorn" className="nav-clean-link">
                Adorn <ChevronDown size={13} />
              </NavLink>
              <AnimatePresence>
                {adornMenuOpen && (
                  <motion.div
                    className="nav-dropdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Link to="/adorn/neckpiece" onClick={() => setAdornMenuOpen(false)}>Neckpiece</Link>
                    <Link to="/adorn/haaram" onClick={() => setAdornMenuOpen(false)}>Haaram</Link>
                    <Link to="/adorn/bangles" onClick={() => setAdornMenuOpen(false)}>Bangles</Link>
                    <Link to="/adorn/earrings" onClick={() => setAdornMenuOpen(false)}>Earrings</Link>
                    <Link to="/adorn/bridal-rental-sets" onClick={() => setAdornMenuOpen(false)}>Bridal Rental Sets</Link>
                    <Link to="/my-bridal-set" onClick={() => setAdornMenuOpen(false)}>My Bridal Set</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/adorn/bridal-rental-sets" className="nav-clean-link">New Arrivals</NavLink>
            <NavLink to="/adorn" className="nav-clean-link">Bestsellers</NavLink>
            <NavLink to="/about" className="nav-clean-link">About Us</NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn-clean"
              aria-label="Search collections"
              onClick={() => navigate('/adorn')}
              title="Search Jewellery"
            >
              <Search size={19} />
            </button>
            <button
              type="button"
              className="icon-btn-clean"
              aria-label="Admin Portal"
              onClick={() => navigate('/admin')}
              title="Studio Admin Portal"
            >
              <User size={19} />
            </button>
            <button
              type="button"
              className="icon-btn-clean"
              aria-label="Wishlist"
              onClick={() => navigate('/adorn')}
              title="Saved Favourites"
            >
              <Heart size={19} />
              {wishlistCount > 0 && <span className="bag-badge-purple">{wishlistCount}</span>}
            </button>
            <button
              type="button"
              className="icon-btn-clean"
              aria-label="Open shopping cart"
              onClick={() => navigate('/cart')}
              title="Your ZYVO Cart"
            >
              <ShoppingBag size={19} />
              <span className="bag-badge-purple">{bagCount}</span>
            </button>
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
                      Attire &amp; Adorn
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
                <NavLink to="/about" className="sidebar-link" onClick={closeSidebar}>About Us</NavLink>
                <NavLink to="/contact" className="sidebar-link" onClick={closeSidebar}>Contact Concierge</NavLink>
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
