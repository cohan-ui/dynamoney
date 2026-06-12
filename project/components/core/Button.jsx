import React from 'react';

const dmButtonCss = `
.dm-btn {
  font: var(--text-button);
  letter-spacing: var(--tracking-button);
  font-family: var(--font-sans);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 var(--space-6);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  cursor: pointer;
  transition: background var(--duration-base) var(--ease-mech),
              color var(--duration-base) var(--ease-mech),
              transform var(--duration-fast) linear,
              box-shadow var(--duration-fast) linear;
  text-decoration: none;
  user-select: none;
}
.dm-btn--primary {
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: var(--shadow-offset);
}
.dm-btn--primary:hover { background: var(--accent-deep); }
.dm-btn--primary:active {
  transform: translate(4px, 4px);
  box-shadow: none;
  background: var(--accent-deep);
}
.dm-btn--secondary {
  background: var(--paper);
  color: var(--ink);
}
.dm-btn--secondary:hover { background: var(--ink); color: var(--ink-inverse); }
.dm-btn--secondary:active { transform: translate(2px, 2px); }
.dm-btn--tertiary {
  background: transparent;
  color: var(--ink);
  border-color: transparent;
  padding: 0 var(--space-2);
}
.dm-btn--tertiary:hover { text-decoration: underline; text-underline-offset: 4px; }
.dm-btn--lg { min-height: 56px; padding: 0 var(--space-8); font-size: 17px; }
.dm-btn--sm { min-height: 36px; padding: 0 var(--space-4); font-size: 13px; }
.dm-btn:disabled {
  cursor: not-allowed;
  opacity: 0.45;
  box-shadow: none;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .dm-btn:active { transform: none; }
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-button-css')) {
  const s = document.createElement('style');
  s.id = 'dm-button-css';
  s.textContent = dmButtonCss;
  document.head.appendChild(s);
}

export function Button({ variant = 'primary', size = 'md', as, href, children, disabled, className = '', ...rest }) {
  const Comp = as || (href ? 'a' : 'button');
  const cls = ['dm-btn', `dm-btn--${variant}`, size !== 'md' ? `dm-btn--${size}` : '', className]
    .filter(Boolean).join(' ');
  return (
    <Comp className={cls} href={href} disabled={disabled} {...rest}>
      {children}
    </Comp>
  );
}
