import { Search, ShoppingBag, Sparkles } from 'lucide-react';

export function Header({ bagCount, onOpenBag, onFocusSearch }) {
  return (
    <header className="zyvo-header">
      <div className="container zyvo-header-inner">
        <a href="#home" className="brand-lockup">
          <div className="brand-logo-frame">
            <img src="/images/zyvo-logo.jpg" alt="ZYVO Monogram" />
          </div>
          <div>
            <div className="brand-title">ZYVO</div>
            <div className="brand-tagline">Where Elegance Meets Tradition.</div>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#home" className="nav-link">Home</a>
          <a href="#adorn" className="nav-link">
            <Sparkles size={14} color="#6B587C" /> Adorn
          </a>
          <a href="#my-bridal-set" className="nav-link">My Bridal Set</a>
          <a href="#attire" className="nav-link">
            Attire <span className="soon-pill">Soon</span>
          </a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search collections"
            onClick={onFocusSearch}
            title="Search Jewellery"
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
