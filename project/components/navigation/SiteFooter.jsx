import React from 'react';

const dmFooterCss = `
.dm-footer {
  background: var(--ink);
  color: var(--ink-inverse);
  border-top: var(--border-w) solid var(--border);
}
.dm-footer__inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: var(--space-16) var(--gutter) var(--space-8);
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--space-12);
}
.dm-footer__logo img { height: 28px; display: block; margin-bottom: var(--space-4); }
.dm-footer__tagline { font: var(--text-body-s); opacity: 0.7; max-width: 280px; }
.dm-footer__heading {
  font: var(--text-eyebrow);
  letter-spacing: var(--tracking-eyebrow);
  text-transform: uppercase;
  opacity: 0.6;
  margin: 0 0 var(--space-4);
}
.dm-footer__col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
.dm-footer__col a {
  font: var(--text-body-s);
  color: var(--ink-inverse);
  text-decoration: none;
}
.dm-footer__col a:hover { text-decoration: underline; text-underline-offset: 4px; }
.dm-footer__legal {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: var(--space-6) var(--gutter);
  border-top: 1px solid rgba(255, 255, 255, 0.25);
  font: var(--text-caption);
  opacity: 0.6;
}
@media (max-width: 900px) {
  .dm-footer__inner { grid-template-columns: 1fr 1fr; }
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-footer-css')) {
  const s = document.createElement('style');
  s.id = 'dm-footer-css';
  s.textContent = dmFooterCss;
  document.head.appendChild(s);
}

const dmFooterDefaultColumns = [
  { heading: 'Products', links: ['Business loans', 'Asset finance', 'Line of credit', 'Insurance premium funding'] },
  { heading: 'Brokers', links: ['Become accredited', 'Submit a deal', 'Broker login', 'Commissions'] },
  { heading: 'Company', links: ['About', 'Resources', 'Contact', 'Careers'] },
];

export function SiteFooter({
  logoSrc = 'assets/logos/Dynamoney_Logo_Reversed.svg',
  tagline = 'Fast, tailored finance for Australian SMEs and the brokers who back them.',
  columns = dmFooterDefaultColumns,
  legal = '© 2026 Dynamoney Pty Ltd. ABN 12 345 678 901. Australian Credit Licence 123456. All applications subject to credit assessment. Figures shown are indicative only.',
  className = '',
  ...rest
}) {
  return (
    <footer className={`dm-footer ${className}`.trim()} {...rest}>
      <div className="dm-footer__inner">
        <div className="dm-footer__logo">
          <img src={logoSrc} alt="Dynamoney" />
          <p className="dm-footer__tagline">{tagline}</p>
        </div>
        {columns.map((col) => (
          <div className="dm-footer__col" key={col.heading}>
            <h4 className="dm-footer__heading">{col.heading}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="dm-footer__legal">{legal}</div>
    </footer>
  );
}
