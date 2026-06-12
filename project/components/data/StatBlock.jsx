import React from 'react';

const dmStatCss = `
.dm-stat {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.dm-stat--shadow { box-shadow: var(--shadow-offset); }
.dm-stat--inverted { background: var(--ink); color: var(--ink-inverse); border-color: var(--border); }
.dm-stat--accent { background: var(--accent); color: var(--on-accent); }
.dm-stat__value {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: 56px;
  line-height: 1;
  letter-spacing: -0.02em;
}
.dm-stat--lg .dm-stat__value { font-size: 88px; }
.dm-stat--sm .dm-stat__value { font-size: 36px; }
.dm-stat__label {
  font: var(--text-eyebrow);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
}
.dm-stat__sublabel {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-stat--inverted .dm-stat__sublabel,
.dm-stat--accent .dm-stat__sublabel { color: inherit; opacity: 0.7; }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-stat-css')) {
  const s = document.createElement('style');
  s.id = 'dm-stat-css';
  s.textContent = dmStatCss;
  document.head.appendChild(s);
}

export function StatBlock({ value, label, sublabel, size = 'md', tone = 'paper', shadow = false, className = '', ...rest }) {
  const cls = ['dm-stat',
    size !== 'md' ? `dm-stat--${size}` : '',
    tone === 'inverted' ? 'dm-stat--inverted' : '',
    tone === 'accent' ? 'dm-stat--accent' : '',
    shadow ? 'dm-stat--shadow' : '',
    className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...rest}>
      <span className="dm-stat__value">{value}</span>
      {label ? <span className="dm-stat__label">{label}</span> : null}
      {sublabel ? <span className="dm-stat__sublabel">{sublabel}</span> : null}
    </div>
  );
}
