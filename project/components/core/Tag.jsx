import React from 'react';

const dmTagCss = `
.dm-tag {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-3);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
}
.dm-tag--lilac  { background: var(--lilac-500); }
.dm-tag--red    { background: var(--red-500); }
.dm-tag--orange { background: var(--orange-500); }
.dm-tag--yellow { background: var(--yellow-500); }
.dm-tag--mint   { background: var(--mint-500); }
.dm-tag--blue   { background: var(--blue-500); }
.dm-tag--ice    { background: var(--paper-2); }
.dm-tag--interactive { cursor: pointer; transition: background var(--duration-base) var(--ease-mech), color var(--duration-base) var(--ease-mech); }
.dm-tag--interactive:hover { background: var(--ink); color: var(--ink-inverse); }
.dm-tag--selected { background: var(--ink); color: var(--ink-inverse); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-tag-css')) {
  const s = document.createElement('style');
  s.id = 'dm-tag-css';
  s.textContent = dmTagCss;
  document.head.appendChild(s);
}

export function Tag({ tone, selected = false, onClick, children, className = '', ...rest }) {
  const Comp = onClick ? 'button' : 'span';
  const cls = ['dm-tag',
    tone ? `dm-tag--${tone}` : '',
    onClick ? 'dm-tag--interactive' : '',
    selected ? 'dm-tag--selected' : '',
    className].filter(Boolean).join(' ');
  return <Comp className={cls} onClick={onClick} {...rest}>{children}</Comp>;
}
