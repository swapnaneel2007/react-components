import { useState } from 'react';
import Button from './Button';
import './Header.css';

/**
 * Reusable Header component with dynamic navigation items, badges, and action slot.
 */
export default function Header({
  title,
  subtitle,
  logo = 'R',
  navItems = [],
  activeNav,
  onNavChange,
  actions = null,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSelect(id) {
    onNavChange?.(id);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="site-header__brand">
          <span className="site-header__logo" aria-hidden="true">
            {logo}
          </span>
          <div>
            <h1 className="site-header__title">{title}</h1>
            {subtitle && <p className="site-header__subtitle">{subtitle}</p>}
          </div>
        </div>

        {navItems.length > 0 && (
          <nav
            className={`site-header__nav ${menuOpen ? 'site-header__nav--open' : ''}`}
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`site-header__link ${isActive ? 'site-header__link--active' : ''}`}
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge !== null && (
                    <span className="site-header__badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>
        )}

        <div className="site-header__actions">
          {actions}
          {navItems.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="site-header__menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
