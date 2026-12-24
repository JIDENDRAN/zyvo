import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Diamond, Flower2, Heart } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

export function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <PageBanner
        title="About ZYVO"
        subtitle="Where Elegance Meets Tradition."
        breadcrumb="About Us"
      />

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container about-split-panel">
          <div className="about-photo-box">
            <img src="/images/hero-jewellery.jpg" alt="ZYVO Heritage Bridal Jewellery" />
          </div>

          <div className="about-story-box">
            <h2>Our Story</h2>
            <p>
              At ZYVO, we believe every piece of jewellery tells a story — a story of grace,
              beauty, and timeless tradition. Inspired by the richness of tradition and the
              charm of modern elegance, we bring you thoughtfully curated jewellery that makes
              every moment feel special.
            </p>
            <p>
              More than just jewellery, it’s an expression of who you are. Elegance in every
              detail. Tradition in every touch.
            </p>

            <div className="about-pillars-row">
              <div className="about-pillar">
                <Flower2 size={22} color="#5A3E7A" />
                <span>Timeless Designs</span>
              </div>
              <div className="about-pillar">
                <Diamond size={22} color="#5A3E7A" />
                <span>Premium Quality</span>
              </div>
              <div className="about-pillar">
                <Heart size={22} color="#5A3E7A" />
                <span>Customer First</span>
              </div>
            </div>

            <Link to="/adorn" className="btn-lavender-pill btn-sm-pill" style={{ marginTop: 22 }}>
              Know More <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
