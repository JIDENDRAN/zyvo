import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Diamond, Flower2, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { AnimatedCounter, MagneticWrap } from './MotionPrimitives';

const HERO_SLIDES = [
  {
    title: 'The Maharani Bridal Suite',
    subtitle: 'Complete 6-Piece Wedding Rental & Purchase',
    image: '/images/hero-jewellery.jpg',
    to: '/adorn/bridal-rental-sets'
  },
  {
    title: 'Rajwada Ruby Kundan Choker',
    subtitle: 'Hand-Cut Kemp & Freshwater Pearls',
    image: '/images/neckpiece.jpg',
    to: '/adorn/neckpiece'
  },
  {
    title: 'Mahalakshmi Temple Haaram',
    subtitle: 'Sacred Heritage Motifs in 24K Micron Gold',
    image: '/images/haaram.jpg',
    to: '/adorn/haaram'
  },
  {
    title: 'Padmini Jadau Polki Kadas',
    subtitle: 'Sculpted Bridal Bangles & Stacks',
    image: '/images/bangles.jpg',
    to: '/adorn/bangles'
  }
];

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section ref={heroRef} id="home" className="hero-section hero-royal hero-animated">
      <div className="hero-mesh-bg" aria-hidden="true" />
      <div className="hero-ambient-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-ambient-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-sparkle-field" aria-hidden="true">
        <span className="sparkle-dot s1" />
        <span className="sparkle-dot s2" />
        <span className="sparkle-dot s3" />
        <span className="sparkle-dot s4" />
        <span className="sparkle-dot s5" />
      </div>

      <div className="container hero-grid">
        <motion.div className="hero-copy-stagger" style={{ y: copyY }}>
          <div className="hero-eyebrow hero-eyebrow-dark">
            <span className="live-dot" />
            ZYVO Atelier • Live Bridal Showcase
          </div>
          <h1 className="hero-title" style={{ color: '#fff' }}>
            Elegance in <span className="gold-shimmer-royal">Every Detail</span>
          </h1>
          <p className="hero-subtitle" style={{ color: 'var(--zyvo-gold)' }}>
            Tradition in Every Touch.
          </p>
          <p className="hero-desc" style={{ color: 'rgba(255,255,255,0.82)' }}>
            At ZYVO, every piece of jewellery tells a story — a story of grace, beauty, and
            timeless tradition. Explore Adorn heirlooms, reserve Bridal Rental Sets, or
            curate your own My Bridal Set.
          </p>

          <div className="hero-cta-row">
            <MagneticWrap>
              <Link to="/adorn" className="btn-gold">
                Explore Adorn <ArrowRight size={17} />
              </Link>
            </MagneticWrap>
            <MagneticWrap>
              <Link to="/my-bridal-set" className="btn-outline-light">
                <Sparkles size={15} color="#F3BF4C" /> Build My Bridal Set
              </Link>
            </MagneticWrap>
          </div>

          <div className="hero-mini-stats hero-mini-stats-dark">
            <div>
              <strong><AnimatedCounter target={5} suffix="+" /></strong>
              <span>Adorn Categories</span>
            </div>
            <div>
              <strong><AnimatedCounter target={10} suffix="%" /></strong>
              <span>My Bridal Set Privilege</span>
            </div>
            <div>
              <strong><AnimatedCounter target={500} suffix="+" /></strong>
              <span>Bridal Stories Styled</span>
            </div>
          </div>
        </motion.div>

        <motion.div className="hero-visual-wrap" style={{ y: visualY }}>
          <div className="hero-orbit-ring" aria-hidden="true" />
          <Link to={current.to} className="hero-halo hero-float" style={{ display: 'block' }}>
            <div className="hero-halo-inner">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
          </Link>

          <div className="hero-floating-badge hero-badge-float">
            <Sparkles size={18} color="#F3BF4C" />
            <div>
              <strong>{current.title}</strong>
              <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{current.subtitle}</div>
              <div className="hero-slide-dots">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Show ${s.title}`}
                    className={`slide-dot ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#curated-bento" className="scroll-indicator" aria-label="Scroll to collections">
        <span>Scroll to Explore</span>
        <ChevronDown size={16} />
      </a>

      <div className="trust-strip trust-strip-dark">
        <div className="container trust-grid">
          <div className="trust-item" style={{ color: '#fff' }}>
            <div className="trust-icon trust-icon-dark"><Diamond size={20} /></div>
            <span>Premium Quality</span>
          </div>
          <div className="trust-item" style={{ color: '#fff' }}>
            <div className="trust-icon trust-icon-dark"><Flower2 size={20} /></div>
            <span>Timeless Designs</span>
          </div>
          <div className="trust-item" style={{ color: '#fff' }}>
            <div className="trust-icon trust-icon-dark"><ShieldCheck size={20} /></div>
            <span>Trusted Brand</span>
          </div>
          <div className="trust-item" style={{ color: '#fff' }}>
            <div className="trust-icon trust-icon-dark"><Heart size={20} /></div>
            <span>For Your Special Moments</span>
          </div>
        </div>
      </div>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>✦ NECKPIECE</span>
          <span>✦ HAARAM</span>
          <span>✦ BANGLES</span>
          <span>✦ EARRINGS</span>
          <span>✦ BRIDAL RENTAL SETS</span>
          <span>✦ MY BRIDAL SET</span>
          <span>✦ ATTIRE COMING SOON</span>
          <span>✦ NECKPIECE</span>
          <span>✦ HAARAM</span>
          <span>✦ BANGLES</span>
          <span>✦ EARRINGS</span>
          <span>✦ BRIDAL RENTAL SETS</span>
          <span>✦ MY BRIDAL SET</span>
          <span>✦ ATTIRE COMING SOON</span>
        </div>
      </div>
    </section>
  );
}
