import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, ChevronLeft, ChevronRight, Crown, Lock, Quote, Sparkles } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { Reveal, StaggerGrid, StaggerItem, TiltCard } from '../components/MotionPrimitives';

const BENTO_CATEGORIES = [
  { id: 'bridal-rental-sets', name: 'Bridal Rental Sets', image: '/images/bridal-rental.jpg', note: 'Complete 5- & 6-Piece Wedding Suites', span: 'bento-wide' },
  { id: 'neckpiece', name: 'Neckpiece', image: '/images/neckpiece.jpg', note: 'Kundan & Polki Chokers', span: '' },
  { id: 'haaram', name: 'Haaram', image: '/images/haaram.jpg', note: 'Temple & Rani Haars', span: '' },
  { id: 'bangles', name: 'Bangles', image: '/images/bangles.jpg', note: 'Jadau Kadas & Stacks', span: '' },
  { id: 'earrings', name: 'Earrings', image: '/images/earrings.jpg', note: 'Jhumkas & Chandbalis', span: '' }
];

const OCCASIONS = [
  {
    id: 'muhurtham',
    label: 'Muhurtham',
    title: 'Sacred Temple Gold & Kemp Suites',
    copy: 'Pair a Lakshmi Long Haaram with an Antique Temple Collar and Dome Jhumkas for timeless morning vows.',
    cta: 'Shop Temple & Haaram',
    to: '/adorn/haaram',
    image: '/images/haaram.jpg'
  },
  {
    id: 'reception',
    label: 'Reception',
    title: 'Luminous Polki & Pearl Glamour',
    copy: 'Statement kundan chokers and cascading pearl chandbalis designed to shimmer under evening chandeliers.',
    cta: 'Shop Neckpieces',
    to: '/adorn/neckpiece',
    image: '/images/neckpiece.jpg'
  },
  {
    id: 'sangeet',
    label: 'Sangeet',
    title: 'Sculpted Jadau Bangles & Chandbalis',
    copy: 'Lightweight, dance-ready polki kadas and crescent earrings that catch every spotlight.',
    cta: 'Shop Bangles & Earrings',
    to: '/adorn/bangles',
    image: '/images/bangles.jpg'
  },
  {
    id: 'bridal-suite',
    label: 'Full Bridal Suite',
    title: 'Reserve Complete 6-Piece Bridal Sets',
    copy: 'Rent a curated royal suite for your wedding dates or compose your own with 10% set privilege.',
    cta: 'Explore Bridal Rentals',
    to: '/adorn/bridal-rental-sets',
    image: '/images/bridal-rental.jpg'
  }
];

const TESTIMONIALS = [
  {
    quote: 'My Maharani Bridal Rental Set looked indistinguishable from heirloom 22K gold — everyone at the muhurtham asked where it was crafted.',
    bride: 'Ananya Krishnan',
    ceremony: 'Chennai Muhurtham Bride'
  },
  {
    quote: 'Using My Bridal Set let me pair a kundan choker with temple jhumkas and save 10%. The ZYVO stylists matched every pearl tone to my saree.',
    bride: 'Meera & Karthik',
    ceremony: 'Bengaluru Reception'
  },
  {
    quote: 'So lightweight yet regal! I danced through my entire sangeet in the Padmini Jadau Kadas without a single pinch.',
    bride: 'Divya Nair',
    ceremony: 'Kochi Sangeet & Wedding'
  }
];

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function HomePage({ allProducts, loading, onAddToBag, onOpenRentalModal }) {
  const [occasionIdx, setOccasionIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const activeOccasion = OCCASIONS[occasionIdx];
  const featured = allProducts.filter((p) => p.featured).slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <HeroSection />

      <section id="curated-bento" className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">Explore ZYVO Adorn</span>
            <h2 className="section-title">Curated Collections</h2>
            <p className="section-subtitle">
              Crafted to make every moment special — step into each signature category or build your own bridal suite.
            </p>
          </Reveal>

          <StaggerGrid className="bento-grid">
            {BENTO_CATEGORIES.map((cat) => (
              <StaggerItem key={cat.id} className={cat.span}>
                <TiltCard className="bento-card">
                  <Link to={`/adorn/${cat.id}`} className="category-tile bento-tile">
                    <img src={cat.image} alt={cat.name} loading="lazy" />
                    <div className="category-tile-overlay">
                      <h3>{cat.name}</h3>
                      <span>{cat.note}</span>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            ))}

            <StaggerItem className="bento-wide">
              <TiltCard className="bento-card">
                <Link to="/my-bridal-set" className="category-tile category-tile-special bento-tile">
                  <div className="category-tile-special-inner">
                    <Sparkles size={30} color="#F3BF4C" />
                    <h3>My Bridal Set Studio</h3>
                    <p>Mix &amp; match Neckpiece, Haaram, Bangles &amp; Earrings with 10% set privilege.</p>
                    <span className="tile-cta">Open Interactive Builder <ArrowRight size={14} /></span>
                  </div>
                </Link>
              </TiltCard>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="occasion-showcase">
              <div className="occasion-tabs">
                <span className="section-kicker" style={{ color: 'var(--zyvo-gold)' }}>
                  Style by Ceremony
                </span>
                <h2 style={{ fontSize: '2.3rem', color: '#fff', marginBottom: 18 }}>
                  Find Your Bridal Moment
                </h2>
                <div className="occasion-btn-list">
                  {OCCASIONS.map((occ, idx) => (
                    <button
                      key={occ.id}
                      type="button"
                      className={`occasion-tab-btn ${idx === occasionIdx ? 'active' : ''}`}
                      onClick={() => setOccasionIdx(idx)}
                    >
                      {occ.label}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOccasion.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <h3 style={{ fontSize: '1.65rem', color: 'var(--zyvo-gold)', marginTop: 22, marginBottom: 8 }}>
                      {activeOccasion.title}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.82)', marginBottom: 22 }}>
                      {activeOccasion.copy}
                    </p>
                    <Link to={activeOccasion.to} className="btn-gold">
                      {activeOccasion.cta} <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="occasion-media">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeOccasion.image}
                    src={activeOccasion.image}
                    alt={activeOccasion.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section experience-band">
        <div className="container">
          <Reveal className="section-header" style={{ marginBottom: 38 }}>
            <span className="section-kicker" style={{ color: 'var(--zyvo-gold)' }}>The ZYVO Experience</span>
            <h2 className="section-title" style={{ color: '#fff' }}>Three Ways to Adorn Your Day</h2>
          </Reveal>

          <StaggerGrid className="experience-grid">
            <StaggerItem>
              <TiltCard>
                <Link to="/adorn" className="experience-card" style={{ display: 'block' }}>
                  <div className="exp-icon"><Crown size={22} /></div>
                  <span className="exp-num">01</span>
                  <h3>Heirloom Adorn</h3>
                  <p>Own timeless kundan chokers, temple haarams, jadau bangles, and pearl jhumkas.</p>
                  <span className="exp-link">Shop Collection <ArrowRight size={14} /></span>
                </Link>
              </TiltCard>
            </StaggerItem>

            <StaggerItem>
              <TiltCard>
                <Link to="/my-bridal-set" className="experience-card" style={{ display: 'block' }}>
                  <div className="exp-icon"><Sparkles size={22} /></div>
                  <span className="exp-num">02</span>
                  <h3>My Bridal Set Studio</h3>
                  <p>Compose your custom 4-piece bridal look and unlock a 10% set privilege automatically.</p>
                  <span className="exp-link">Build Your Set <ArrowRight size={14} /></span>
                </Link>
              </TiltCard>
            </StaggerItem>

            <StaggerItem>
              <TiltCard>
                <Link to="/adorn/bridal-rental-sets" className="experience-card" style={{ display: 'block' }}>
                  <div className="exp-icon"><CalendarHeart size={22} /></div>
                  <span className="exp-num">03</span>
                  <h3>Bridal Rental Concierge</h3>
                  <p>Reserve grand 5- and 6-piece royal bridal suites for your wedding dates with studio trials.</p>
                  <span className="exp-link">Explore Rentals <ArrowRight size={14} /></span>
                </Link>
              </TiltCard>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--zyvo-purple-soft)' }}>
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">Signature Highlights</span>
            <h2 className="section-title">Most Loved by Brides</h2>
          </Reveal>

          {loading ? (
            <div className="product-grid">
              {[0, 1, 2].map((n) => (
                <div key={n} className="skeleton-card" aria-hidden="true" />
              ))}
            </div>
          ) : (
            <StaggerGrid className="product-grid">
              {featured.map((item) => (
                <StaggerItem key={item.id}>
                  <article className="product-card">
                    <div className="product-media">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="product-tag">{item.tags?.[0] || item.category}</span>
                    </div>
                    <div className="product-body">
                      <div className="product-cat">{item.category.replace(/-/g, ' ')}</div>
                      <h3 className="product-name">{item.name}</h3>
                      <p className="product-desc">{item.description}</p>
                      <div className="product-pricing">
                        <span className="price-buy">{formatINR(item.price)}</span>
                        {item.isRentable && (
                          <span className="price-rent">Rent {formatINR(item.rentalPricePerDay)}/day</span>
                        )}
                      </div>
                      <div className="product-actions">
                        <button
                          type="button"
                          className="btn-sm-primary"
                          onClick={() => onAddToBag(item, 'buy')}
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          className="btn-sm-gold"
                          onClick={() => onOpenRentalModal(item)}
                        >
                          Reserve Rent
                        </button>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/adorn" className="btn-primary">
              View Full Adorn Catalogue <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="testimonial-glass-card">
              <Quote size={30} color="#D99F26" style={{ marginBottom: 12 }} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={reviewIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32 }}
                >
                  <p className="testimonial-quote">“{TESTIMONIALS[reviewIdx].quote}”</p>
                  <div className="testimonial-author">
                    <strong>{TESTIMONIALS[reviewIdx].bride}</strong>
                    <span>{TESTIMONIALS[reviewIdx].ceremony}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="testimonial-controls">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous bride story"
                  onClick={() => setReviewIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next bride story"
                  onClick={() => setReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="attire-teaser-banner">
              <div>
                <span className="attire-pill-inline">
                  <Lock size={12} /> Attire • Not Opened Yet
                </span>
                <h2>ZYVO Attire is Arriving Soon</h2>
                <p>
                  Heritage Banarasi weaves and bridal ensembles crafted to pair with your ZYVO jewellery.
                </p>
              </div>
              <Link to="/attire" className="btn-gold">
                Join Early Access <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
