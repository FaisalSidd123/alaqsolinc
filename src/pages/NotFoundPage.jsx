import { Link } from 'react-router-dom';
import pagesData from '../content/pages.json';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  const content = pagesData.notFound;

  return (
    <div>
      <SeoHead title={content.seo.title} description={content.seo.description} path="/404" />

      <section className="hero-inner surface-midnight" style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
        <div className="floor-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '680px' }}>
            <h1>{content.headline}</h1>
            <p className="lead" style={{ marginTop: '20px' }}>
              {content.body}
            </p>
            <div className="btn-group" style={{ marginTop: '32px' }}>
              <Link to="/" className="btn btn--secondary-dark">
                Back to Home
              </Link>
              <Link to="/partner" className="btn btn--primary">
                Become a Brand Partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
