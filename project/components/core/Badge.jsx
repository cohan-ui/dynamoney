import React from 'react';

const dmBadgeCss = `
.dm-badge {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-2);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-sharp);
  color: var(--ink);
  background: var(--paper-2);
}
.dm-badge__glyph { font-weight: 600; }
.dm-badge--success { background: var(--success); }
.dm-badge--warning { background: var(--warning); }
.dm-badge--error   { background: var(--error); }
.dm-badge--info    { background: var(--info); }
.dm-badge--neutral { background: var(--paper-2); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-badge-css')) {
  const s = document.createElement('style');
  s.id = 'dm-badge-css';
  s.textContent = dmBadgeCss;
  document.head.appendChild(s);
}

const dmBadgeGlyphs = { success: '✓', warning: '●', error: '×', info: 'i', neutral: '–' };

export function Badge({ status = 'neutral', children, className = '', ...rest }) {
  const cls = ['dm-badge', `dm-badge--${status}`, className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      <span className="dm-badge__glyph" aria-hidden="true">{dmBadgeGlyphs[status] || '–'}</span>
      {children}
    </span>
  );
}
