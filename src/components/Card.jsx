import './Card.css';

/**
 * Reusable Card component for structured content, metadata, media, and action slots.
 */
export default function Card({
  title,
  subtitle,
  description,
  badge,
  badgeTone = 'indigo',
  imageUrl,
  imageAlt = '',
  metadata = [],
  featured = false,
  footer = null,
  children,
  onClick,
  className = '',
}) {
  const classes = [
    'card',
    featured ? 'card--featured' : '',
    onClick ? 'card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className={classes}
      onClick={onClick}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
    >
      {imageUrl && (
        <div className="card__media">
          <img src={imageUrl} alt={imageAlt || title || 'Card image'} className="card__image" />
        </div>
      )}

      <div className="card__body">
        {(badge || featured) && (
          <div className="card__top-row">
            {badge && <span className={`badge badge--${badgeTone}`}>{badge}</span>}
            {featured && <span className="badge badge--amber">Featured</span>}
          </div>
        )}

        {title && <h3 className="card__title">{title}</h3>}
        {subtitle && <p className="card__subtitle">{subtitle}</p>}
        {description && <p className="card__description">{description}</p>}

        {metadata.length > 0 && (
          <dl className="card__meta">
            {metadata.map((item) => (
              <div key={item.label} className="card__meta-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children && <div className="card__content">{children}</div>}
      </div>

      {footer && <div className="card__footer">{footer}</div>}
    </article>
  );
}
