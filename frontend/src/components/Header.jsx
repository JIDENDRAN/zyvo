import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, Shield, ShoppingBag, Sparkles, X } from 'lucide-react';

export function Header({ bagCount, onOpenBag }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <header className="zyvo-header">
        <div className="container zyvo-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Open navigation sidebar"
              onClick={() => setSidebarOpen(true)}
              title="Menu"
            >
              <Menu size={19} />
            </button>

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
            <NavLink to="/" end className="nav-link">Home</NavLink>
            <NavLink to="/adorn" className="nav-link">
              <Sparkles size={14} color="#6B587C" /> Adorn
            </NavLink>
            <NavLink to="/my-bridal-set" className="nav-link">My Bridal Set</NavLink>
            <NavLink to="/attire" className="nav-link">
              Attire <span className="soon-pill">Soon</span>
            </NavLink>
            <NavLink to="/about" className="nav-link">About</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
            <NavLink to="/admin" className="nav-link">
              <Shield size={14} color="#6B587C" /> Admin
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Browse Adorn collections"
              onClick={() => navigate('/adorn')}
              title="Browse Adorn Jewellery"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Open shopping bag"
              onClick={onOpenBag}
              title="Your ZYVO Bag"
            >
              <ShoppingBag size={18} />
              {bagCount > 0 && <span className="bag-badge">{bagCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={closeSidebar} role="dialog" aria-modal="true">
          <aside className="zyvo-sidebar" onClick={(e) => e.stopPropagation()}>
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
          </aside>
        </div>
      )}
    </>
  );
}
