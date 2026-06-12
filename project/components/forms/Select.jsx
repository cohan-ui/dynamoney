import React from 'react';

const dmSelectCss = `
.dm-select { display: flex; flex-direction: column; gap: var(--space-2); }
.dm-select__label {
  font: var(--text-eyebrow);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--ink);
}
.dm-select__wrap { position: relative; }
.dm-select__control {
  font: var(--text-body);
  font-family: var(--font-sans);
  color: var(--ink);
  background: var(--paper);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  padding: var(--space-3) var(--space-12) var(--space-3) var(--space-4);
  min-height: 44px;
  width: 100%;
  box-sizing: border-box;
  appearance: none;
  cursor: pointer;
}
.dm-select__control:focus {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
.dm-select__chevron {
  position: absolute;
  right: var(--space-4);
  top: 50%;
  transform: translateY(-50%);
  font-family: var(--font-mono);
  pointer-events: none;
  color: var(--ink);
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-select-css')) {
  const s = document.createElement('style');
  s.id = 'dm-select-css';
  s.textContent = dmSelectCss;
  document.head.appendChild(s);
}

let dmSelectSeq = 0;

export function Select({ label, options = [], id, className = '', ...rest }) {
  const selectId = id || `dm-select-${++dmSelectSeq}`;
  return (
    <div className={`dm-select ${className}`.trim()}>
      {label ? <label className="dm-select__label" htmlFor={selectId}>{label}</label> : null}
      <div className="dm-select__wrap">
        <select id={selectId} className="dm-select__control" {...rest}>
          {options.map((opt) => {
            const o = typeof opt === 'string' ? { value: opt, label: opt } : opt;
            return <option key={o.value} value={o.value}>{o.label}</option>;
          })}
        </select>
        <span className="dm-select__chevron" aria-hidden="true">▾</span>
      </div>
    </div>
  );
}
