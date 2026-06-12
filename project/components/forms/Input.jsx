import React from 'react';

const dmFieldCss = `
.dm-field { display: flex; flex-direction: column; gap: var(--space-2); }
.dm-field__label {
  font: var(--text-eyebrow);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  color: var(--ink);
}
.dm-field__input {
  font: var(--text-body);
  font-family: var(--font-sans);
  color: var(--ink);
  background: var(--paper);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  padding: var(--space-3) var(--space-4);
  min-height: 44px;
  box-sizing: border-box;
  width: 100%;
  transition: border-color var(--duration-base) var(--ease-mech);
}
.dm-field__input::placeholder { color: var(--ink-muted); }
.dm-field__input:focus {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
.dm-field--error .dm-field__input { border-color: var(--red-500); }
.dm-field__message {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-field--error .dm-field__message { color: var(--ink); }
.dm-field--error .dm-field__message::before { content: "× "; font-weight: 600; color: var(--red-500); }
.dm-field__input--mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-field-css')) {
  const s = document.createElement('style');
  s.id = 'dm-field-css';
  s.textContent = dmFieldCss;
  document.head.appendChild(s);
}

let dmInputSeq = 0;

export function Input({ label, error, hint, mono = false, id, className = '', ...rest }) {
  const inputId = id || `dm-input-${++dmInputSeq}`;
  const cls = ['dm-field', error ? 'dm-field--error' : '', className].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      {label ? <label className="dm-field__label" htmlFor={inputId}>{label}</label> : null}
      <input
        id={inputId}
        className={`dm-field__input${mono ? ' dm-field__input--mono' : ''}`}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {error ? <span className="dm-field__message" role="alert">{error}</span> : null}
      {!error && hint ? <span className="dm-field__message">{hint}</span> : null}
    </div>
  );
}
