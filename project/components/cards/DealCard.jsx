import React from 'react';
import { Badge } from '../core/Badge.jsx';

const dmDealCardCss = `
.dm-deal-card {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
  padding: var(--space-4) var(--space-6);
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-1) var(--space-4);
  align-items: center;
  cursor: pointer;
  transition: box-shadow var(--duration-fast) linear;
}
.dm-deal-card:hover { box-shadow: var(--shadow-offset); }
.dm-deal-card:active { transform: translate(4px, 4px); box-shadow: none; }
.dm-deal-card__ref {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-deal-card__name { font: var(--text-h4); margin: 0; }
.dm-deal-card__meta {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-deal-card__amount {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: 20px;
  text-align: right;
  grid-row: 2;
  grid-column: 2;
}
.dm-deal-card__status { grid-row: 1; grid-column: 2; justify-self: end; }
@media (prefers-reduced-motion: reduce) {
  .dm-deal-card:active { transform: none; }
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-deal-card-css')) {
  const s = document.createElement('style');
  s.id = 'dm-deal-card-css';
  s.textContent = dmDealCardCss;
  document.head.appendChild(s);
}

const dmDealStatusMap = {
  draft: 'neutral',
  submitted: 'info',
  assessing: 'warning',
  approved: 'success',
  settled: 'success',
  declined: 'error',
};

export function DealCard({ reference, applicant, product, amount, status = 'draft', updated, onClick, className = '', ...rest }) {
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <div className={`dm-deal-card ${className}`.trim()} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} {...rest}>
      <span className="dm-deal-card__ref">{reference}</span>
      <span className="dm-deal-card__status"><Badge status={dmDealStatusMap[status] || 'neutral'}>{statusLabel}</Badge></span>
      <h4 className="dm-deal-card__name">{applicant}</h4>
      <span className="dm-deal-card__amount">{amount}</span>
      <span className="dm-deal-card__meta">{product}{updated ? ` · Updated ${updated}` : ''}</span>
    </div>
  );
}
