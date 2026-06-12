import React from 'react';

const dmCheckboxCss = `
.dm-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-3);
  cursor: pointer;
  font: var(--text-body-s);
  font-family: var(--font-sans);
  color: var(--ink);
}
.dm-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 22px;
  height: 22px;
  margin: 0;
  cursor: pointer;
}
.dm-checkbox__box {
  width: 22px;
  height: 22px;
  flex: none;
  border: var(--border-w) solid var(--border);
  background: var(--paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: 14px;
  color: var(--ink-inverse);
  transition: background var(--duration-fast) linear;
  position: relative;
}
.dm-checkbox__input:checked + .dm-checkbox__box { background: var(--ink); }
.dm-checkbox__input:checked + .dm-checkbox__box::after { content: "✓"; }
.dm-checkbox__input:focus-visible + .dm-checkbox__box {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
.dm-checkbox--disabled { opacity: 0.45; cursor: not-allowed; }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-checkbox-css')) {
  const s = document.createElement('style');
  s.id = 'dm-checkbox-css';
  s.textContent = dmCheckboxCss;
  document.head.appendChild(s);
}

export function Checkbox({ label, disabled, className = '', ...rest }) {
  return (
    <label className={`dm-checkbox${disabled ? ' dm-checkbox--disabled' : ''} ${className}`.trim()}>
      <input type="checkbox" className="dm-checkbox__input" disabled={disabled} {...rest} />
      <span className="dm-checkbox__box" aria-hidden="true"></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
