import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Shield, ShoppingBag, Sparkles } from 'lucide-react';

export function Header({ bagCount, onOpenBag }) {
  const navigate = useNavigate();

  return (
    <header className="zyvo-header">
      <div className="container zyvo-header-inner">
        <Link to="/" className="brand-lockup">
          <div className="brand-logo-frame">
            <img src="/images/zyvo-logo.jpg" alt="ZYVO Monogram" />
          </div>
          <div>
            <div className="brand-title">ZYVO</div>
            <div className="brand-tagline">Where Elegance Meets Tradition.</div>
          </div>
        </Link>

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
  );
}
