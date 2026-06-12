import React from 'react';
import { Button } from '../core/Button.jsx';

const dmHeaderCss = `
.dm-header {
  background: var(--paper);
  border-bottom: var(--border-w) solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
}
.dm-header__inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--gutter);
  display: flex;
  align-items: center;
  gap: var(--space-8);
  height: 72px;
}
.dm-header__logo { display: flex; align-items: center; flex: none; }
.dm-header__logo img { height: 28px; display: block; }
.dm-header__nav {
  display: flex;
  gap: var(--space-6);
  flex: 1;
}
.dm-header__link {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink);
  text-decoration: none;
  padding: var(--space-2) 0;
  border-bottom: 2px solid transparent;
  transition: border-color var(--duration-base) var(--ease-mech), color var(--duration-base) var(--ease-mech);
}
.dm-header__link:hover { border-bottom-color: var(--ink); }
.dm-header__link--active { border-bottom-color: var(--accent); color: var(--accent); }
.dm-header__cluster { display: flex; align-items: center; gap: var(--space-4); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-header-css')) {
  const s = document.createElement('style');
  s.id = 'dm-header-css';
  s.textContent = dmHeaderCss;
  document.head.appendChild(s);
}

export function SiteHeader({
  logoSrc = 'assets/logos/Dynamoney_Logo.svg',
  links = ['Products', 'How it works', 'Brokers', 'Resources', 'About'],
  active,
  ctaLabel = 'Apply',
  secondaryLabel = 'Broker login',
  onCta,
  onSecondary,
  onNavigate,
  className = '',
  ...rest
}) {
  return (
    <header className={`dm-header ${className}`.trim()} {...rest}>
      <div className="dm-header__inner">
        <a className="dm-header__logo" href="#" aria-label="Dynamoney home" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('Home'); }}>
          <img src={logoSrc} alt="Dynamoney" />
        </a>
        <nav className="dm-header__nav" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className={`dm-header__link${active === link ? ' dm-header__link--active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(link); }}
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="dm-header__cluster">
          {secondaryLabel ? <Button variant="tertiary" size="sm" onClick={onSecondary}>{secondaryLabel}</Button> : null}
          {ctaLabel ? <Button size="sm" onClick={onCta}>{ctaLabel}</Button> : null}
        </div>
      </div>
    </header>
  );
}
