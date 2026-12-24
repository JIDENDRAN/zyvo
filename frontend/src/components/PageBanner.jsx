import { Link } from 'react-router-dom';

export function PageBanner({ title, subtitle, breadcrumb }) {
  return (
    <section className="lavender-page-banner">
      <div className="lavender-page-banner-bg" aria-hidden="true">
        <img src="/images/hero-lavender-banner.jpg" alt="" />
        <div className="lavender-page-banner-scrim" />
      </div>
      <div className="container lavender-page-banner-inner">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {breadcrumb && (
          <div className="banner-breadcrumb">
            <Link to="/">Home</Link> <span>&gt;</span> <strong>{breadcrumb}</strong>
          </div>
        )}
      </div>
    </section>
  );
}
