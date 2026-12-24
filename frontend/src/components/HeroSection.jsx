import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="editorial-hero">
      <div className="container editorial-hero-grid">
        <motion.div
          className="editorial-hero-copy"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="editorial-index">
            <span>01 / ADORN</span>
            <span>•</span>
            <span>02 / BRIDAL RENTALS</span>
            <span>•</span>
            <span>03 / MY BRIDAL SET</span>
          </div>

          <h1 className="editorial-headline">
            Jewellery That <span>Speaks Your Story</span>
          </h1>

          <p className="editorial-lead">
            Where Elegance Meets Tradition. Thoughtfully curated Neckpieces, Haarams,
            Bangles, Earrings, and royal Bridal Rental Sets crafted for unforgettable
            celebrations.
          </p>

          <div className="editorial-cta-group">
            <Link to="/adorn" className="btn-lavender-pill">
              Explore Collections <ArrowRight size={16} />
            </Link>
            <Link to="/my-bridal-set" className="btn-editorial-ghost">
              <Sparkles size={15} color="#7D5BA6" /> Build My Bridal Set
            </Link>
          </div>

          <div className="editorial-atelier-note">
            <strong>ZYVO Attire</strong> — Heritage silks &amp; bridal drapes opening soon.{' '}
            <Link to="/attire">Join waitlist →</Link>
          </div>
        </motion.div>

        <motion.div
          className="editorial-mosaic"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/adorn/bridal-rental-sets" className="mosaic-tall">
            <img src="/images/hero-jewellery.jpg" alt="ZYVO Bridal Rental Suite" />
            <span className="mosaic-chip">Bridal Rental Suites</span>
          </Link>

          <div className="mosaic-stack">
            <Link to="/adorn/neckpiece" className="mosaic-small">
              <img src="/images/neckpiece.jpg" alt="ZYVO Kundan Neckpieces" />
              <span className="mosaic-chip">Neckpieces</span>
            </Link>
            <Link to="/adorn/earrings" className="mosaic-small">
              <img src="/images/earrings.jpg" alt="ZYVO Gold Jhumka Earrings" />
              <span className="mosaic-chip">Jhumkas &amp; Chandbalis</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
