import Button from './Button';
import './Footer.css';

/**
 * Reusable Footer component with dynamic links, status metadata, and back-to-top action.
 */
export default function Footer({
  brandName = 'React Practice',
  description = '',
  links = [],
  meta = '',
  year = new Date().getFullYear(),
  showBackToTop = true,
}) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{brandName}</p>
          {description && <p className="site-footer__desc">{description}</p>}
        </div>

        {links.length > 0 && (
          <nav className="site-footer__links" aria-label="Footer navigation">
            {links.map((link) =>
              link.onClick ? (
                <button
                  key={link.label}
                  type="button"
                  className="site-footer__link"
                  onClick={link.onClick}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href || '#'}
                  className="site-footer__link"
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        )}

        <div className="site-footer__right">
          {showBackToTop && (
            <Button variant="secondary" size="sm" onClick={scrollToTop}>
              Back to top
            </Button>
          )}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>
          &copy; {year} {brandName}
        </span>
        {meta && <span className="site-footer__meta">{meta}</span>}
      </div>
    </footer>
  );
}
