import React from 'react';

const dmEyebrowCss = `
.dm-eyebrow {
  font: var(--text-eyebrow);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  white-space: nowrap;
}
.dm-eyebrow--muted { color: var(--ink-muted); }
.dm-eyebrow--accent { color: var(--accent); }
.dm-eyebrow--framed {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  padding: var(--space-1) var(--space-2);
}
.dm-eyebrow__dot {
  width: 8px;
  height: 8px;
  background: currentColor;
  display: inline-block;
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-eyebrow-css')) {
  const s = document.createElement('style');
  s.id = 'dm-eyebrow-css';
  s.textContent = dmEyebrowCss;
  document.head.appendChild(s);
}

export function Eyebrow({ tone = 'ink', framed = false, dot = false, children, className = '', ...rest }) {
  const cls = ['dm-eyebrow',
    tone !== 'ink' ? `dm-eyebrow--${tone}` : '',
    framed ? 'dm-eyebrow--framed' : '',
    className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot ? <span className="dm-eyebrow__dot"></span> : null}
      {children}
    </span>
  );
}
