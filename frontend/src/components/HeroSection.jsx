import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MagneticWrap } from './MotionPrimitives';

export function HeroSection() {
  return (
    <section id="home" className="lavender-hero">
      <div className="lavender-hero-bg">
        <img src="/images/hero-lavender-banner.jpg" alt="" aria-hidden="true" />
        <div className="lavender-hero-scrim" />
      </div>

      <motion.div
        className="container lavender-hero-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg className="hero-lotus" width="54" height="34" viewBox="0 0 36 24" fill="none" aria-hidden="true">
          <path d="M18 2C15.5 7 15.5 13 18 18C20.5 13 20.5 7 18 2Z" stroke="#5A3E7A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 18C12.5 15 9 10 10.5 5C14 6.5 16.5 11.5 18 18Z" stroke="#5A3E7A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 18C23.5 15 27 10 25.5 5C22 6.5 19.5 11.5 18 18Z" stroke="#5A3E7A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 19C10.5 19 5.5 15.5 4 10.5C8.5 11 13.5 14 18 19Z" stroke="#5A3E7A" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M18 19C25.5 19 30.5 15.5 32 10.5C27.5 11 22.5 14 18 19Z" stroke="#5A3E7A" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>

        <h1 className="lavender-hero-title">ZYVO</h1>

        <div className="lavender-hero-subrow">
          <span className="subrow-line" />
          <span>Attire &amp; Adorn</span>
          <span className="subrow-line" />
        </div>

        <p className="lavender-hero-tagline">Elegance in Every Drape &amp; Design</p>

        <MagneticWrap>
          <Link to="/adorn" className="btn-lavender-pill">
            Shop Now <ArrowRight size={16} />
          </Link>
        </MagneticWrap>
      </motion.div>
    </section>
  );
}
