import React from 'react';
import { Eyebrow } from '../core/Eyebrow.jsx';
import { Button } from '../core/Button.jsx';

const dmProductCardCss = `
.dm-product-card {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  transition: box-shadow var(--duration-fast) linear;
  position: relative;
}
.dm-product-card:hover { box-shadow: var(--shadow-offset); }
.dm-product-card__tab {
  align-self: flex-start;
  border-right: var(--border-w) solid var(--border);
  border-bottom: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  padding: var(--space-1) var(--space-3);
}
.dm-product-card__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 1;
}
.dm-product-card__title { font: var(--text-h3); margin: 0; }
.dm-product-card__desc { font: var(--text-body-s); color: var(--ink-muted); margin: 0; }
.dm-product-card__terms {
  border-top: 1px solid var(--grid-line);
  margin: 0;
  display: grid;
  grid-template-columns: 1fr auto;
}
.dm-product-card__terms > div {
  display: contents;
}
.dm-product-card__terms dt {
  font: var(--text-caption);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--grid-line);
}
.dm-product-card__terms dd {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: 15px;
  text-align: right;
  white-space: nowrap;
  margin: 0;
  padding: var(--space-2) 0 var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--grid-line);
}
.dm-product-card__actions {
  display: flex;
  gap: var(--space-3);
  margin-top: auto;
  padding-top: var(--space-2);
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-product-card-css')) {
  const s = document.createElement('style');
  s.id = 'dm-product-card-css';
  s.textContent = dmProductCardCss;
  document.head.appendChild(s);
}

export function ProductCard({ category, title, description, terms = [], primaryAction = 'Apply', secondaryAction = 'Learn more', onPrimary, onSecondary, className = '', ...rest }) {
  return (
    <div className={`dm-product-card ${className}`.trim()} {...rest}>
      {category ? (
        <div className="dm-product-card__tab"><Eyebrow>{category}</Eyebrow></div>
      ) : null}
      <div className="dm-product-card__body">
        <h3 className="dm-product-card__title">{title}</h3>
        {description ? <p className="dm-product-card__desc">{description}</p> : null}
        {terms.length ? (
          <dl className="dm-product-card__terms">
            {terms.map((t) => (
              <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>
            ))}
          </dl>
        ) : null}
        <div className="dm-product-card__actions">
          {primaryAction ? <Button size="sm" onClick={onPrimary}>{primaryAction}</Button> : null}
          {secondaryAction ? <Button size="sm" variant="tertiary" onClick={onSecondary}>{secondaryAction}</Button> : null}
        </div>
      </div>
    </div>
  );
}
