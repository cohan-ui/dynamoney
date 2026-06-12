// Dynamoney marketing home — section components.
// Consumes the design-system bundle via window.DynamoneyDesignSystem_4b9ebb.
const DS = window.DynamoneyDesignSystem_4b9ebb;
const { Button, Eyebrow, Tag, Badge, StatBlock, ProductCard, Input, Select, Checkbox } = DS;

const homeCss = `
.mk-section { max-width: var(--content-max); margin: 0 auto; padding: 0 var(--gutter); }
.mk-hero { padding-top: var(--space-24); padding-bottom: var(--space-16); display: grid; grid-template-columns: 7fr 5fr; gap: var(--space-12); align-items: center; }
.mk-hero__headline { font: var(--text-display-xxl); font-size: clamp(56px, 7vw, 104px); line-height: 0.95; letter-spacing: -0.02em; margin: var(--space-4) 0 var(--space-6); }
.mk-hero__headline em { font-family: var(--font-serif); font-style: italic; font-weight: 500; }
.mk-hero__stand { font-family: var(--font-mono); font-size: 15px; line-height: 24px; max-width: 46ch; margin: 0 0 var(--space-8); }
.mk-hero__ctas { display: flex; gap: var(--space-4); align-items: center; }
.mk-hero__proof { border: 2px solid var(--border); border-radius: var(--radius-block); box-shadow: var(--shadow-offset); background: var(--paper); padding: var(--space-8); display: flex; flex-direction: column; gap: var(--space-3); }
.mk-hero__proof-num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-weight: 500; font-size: 96px; line-height: 1; letter-spacing: -0.03em; }
.mk-hero__proof-rule { border-top: 1px solid var(--grid-line); padding-top: var(--space-3); display: flex; justify-content: space-between; font: var(--text-caption); }
.mk-band { background: var(--ink); color: var(--ink-inverse); border-top: 2px solid var(--border); border-bottom: 2px solid var(--border); }
.mk-band__inner { max-width: var(--content-max); margin: 0 auto; padding: var(--space-12) var(--gutter); display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-8); }
.mk-band__cell { display: flex; flex-direction: column; gap: var(--space-2); border-left: 1px solid rgba(255,255,255,0.3); padding-left: var(--space-6); }
.mk-band__cell:first-child { border-left: none; padding-left: 0; }
.mk-band__num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-weight: 500; font-size: 64px; line-height: 1; }
.mk-band__lbl { font: var(--text-eyebrow); letter-spacing: var(--tracking-eyebrow); text-transform: uppercase; opacity: 0.7; }
.mk-h2 { font: var(--text-h1); margin: 0 0 var(--space-2); }
.mk-sub { font: var(--text-body); color: var(--ink-muted); margin: 0 0 var(--space-8); max-width: 60ch; }
.mk-products { padding-top: var(--space-24); padding-bottom: var(--space-24); }
.mk-products__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-6); }
.mk-steps { padding-bottom: var(--space-24); }
.mk-steps__grid { display: grid; grid-template-columns: repeat(4, 1fr); border: 2px solid var(--border); }
.mk-step { border-right: 1px solid var(--grid-line); padding: var(--space-6); display: flex; flex-direction: column; gap: var(--space-3); }
.mk-step:last-child { border-right: none; }
.mk-step__num { align-self: flex-start; border: 2px solid var(--border); border-radius: var(--radius-block); padding: 2px 8px; font: var(--text-eyebrow); letter-spacing: var(--tracking-eyebrow); }
.mk-step__title { font: var(--text-h4); margin: 0; }
.mk-step__body { font: var(--text-body-s); color: var(--ink-muted); margin: 0; }
.mk-split { padding-bottom: var(--space-24); display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6); }
.mk-path { border: 2px solid var(--border); border-radius: var(--radius-block); padding: var(--space-8); display: flex; flex-direction: column; gap: var(--space-4); background: var(--paper); }
.mk-path--ice { background: var(--paper-2); }
.mk-path h3 { font: var(--text-h2); margin: 0; }
.mk-path p { font: var(--text-body); margin: 0; max-width: 44ch; }
.mk-path .mk-path__cta { margin-top: auto; padding-top: var(--space-4); display: flex; gap: var(--space-4); align-items: center; }
.mk-cta { background: var(--ink); color: var(--ink-inverse); border-top: 2px solid var(--border); }
.mk-cta__inner { max-width: var(--content-max); margin: 0 auto; padding: var(--space-16) var(--gutter); display: flex; align-items: center; justify-content: space-between; gap: var(--space-8); flex-wrap: wrap; }
.mk-cta__inner h2 { font: var(--text-display-l); font-size: 48px; line-height: 1.05; margin: 0; max-width: 16ch; }
.mk-overlay { position: fixed; inset: 0; background: rgba(33, 23, 71, 0.55); display: flex; align-items: center; justify-content: center; z-index: 100; padding: var(--space-6); }
.mk-sheet { background: var(--paper); border: 2px solid var(--border); border-radius: var(--radius-block); box-shadow: var(--shadow-offset-lg); width: 520px; max-width: 100%; max-height: 90vh; overflow: auto; }
.mk-sheet__head { display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-6); border-bottom: 2px solid var(--border); }
.mk-sheet__head h3 { font: var(--text-h3); margin: 0; }
.mk-sheet__body { padding: var(--space-6); display: flex; flex-direction: column; gap: var(--space-4); }
.mk-sheet__done { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-4); }
.mk-x { background: none; border: 2px solid var(--border); width: 36px; height: 36px; font-family: var(--font-mono); font-size: 16px; cursor: pointer; color: var(--ink); }
.mk-x:hover { background: var(--ink); color: var(--ink-inverse); }
@media (max-width: 980px) {
  .mk-hero, .mk-split { grid-template-columns: 1fr; }
  .mk-products__grid { grid-template-columns: 1fr; }
  .mk-steps__grid { grid-template-columns: 1fr 1fr; }
  .mk-band__inner { grid-template-columns: 1fr; }
  .mk-band__cell { border-left: none; padding-left: 0; }
}
`;
if (!document.getElementById('mk-home-css')) {
  const s = document.createElement('style');
  s.id = 'mk-home-css';
  s.textContent = homeCss;
  document.head.appendChild(s);
}

function Hero({ onApply }) {
  return (
    <section className="mk-section mk-hero" data-screen-label="Hero">
      <div>
        <Eyebrow tone="accent" dot>SME finance · Australia</Eyebrow>
        <h1 className="mk-hero__headline">Finance that <em>moves</em> at your speed.</h1>
        <p className="mk-hero__stand">Business loans, asset finance and lines of credit for Australian SMEs — decisions in hours, not weeks. Backed by the brokers who back you.</p>
        <div className="mk-hero__ctas">
          <Button size="lg" onClick={onApply}>Apply in minutes</Button>
          <Button variant="tertiary" onClick={() => {}}>Talk to us</Button>
        </div>
      </div>
      <div className="mk-hero__proof">
        <Eyebrow>Avg decision time</Eyebrow>
        <span className="mk-hero__proof-num">4<span style={{ fontSize: '40px' }}> hrs</span></span>
        <div className="mk-hero__proof-rule"><span>Applications this week</span><span>312</span></div>
        <div className="mk-hero__proof-rule"><span>Approved same-day</span><span>87%</span></div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="mk-band" data-screen-label="Stats band">
      <div className="mk-band__inner">
        <div className="mk-band__cell"><span className="mk-band__num">$1.4B</span><span className="mk-band__lbl">Funded to date</span></div>
        <div className="mk-band__cell"><span className="mk-band__num">2,400+</span><span className="mk-band__lbl">Accredited brokers</span></div>
        <div className="mk-band__cell"><span className="mk-band__num">4 hrs</span><span className="mk-band__lbl">Avg decision time</span></div>
      </div>
    </section>
  );
}

function Products({ onApply }) {
  return (
    <section className="mk-section mk-products" data-screen-label="Products">
      <Eyebrow>Products</Eyebrow>
      <h2 className="mk-h2">Built for how SMEs actually borrow.</h2>
      <p className="mk-sub">Three facilities, one application. Real terms below — no "from" asterisks buried in the footer.</p>
      <div className="mk-products__grid">
        <ProductCard
          category="Business loan"
          title="Unsecured business loan"
          description="Working capital without property security."
          terms={[
            { label: 'Amount', value: 'Up to $500K' },
            { label: 'Term', value: '3–36 mo' },
            { label: 'Decision', value: '4 hrs' },
          ]}
          onPrimary={onApply}
        />
        <ProductCard
          category="Asset finance"
          title="Asset & equipment finance"
          description="Vehicles, machinery and tech — new or used."
          terms={[
            { label: 'Amount', value: 'Up to $1.5M' },
            { label: 'Term', value: '12–84 mo' },
            { label: 'Decision', value: 'Same day' },
          ]}
          onPrimary={onApply}
        />
        <ProductCard
          category="Line of credit"
          title="Business line of credit"
          description="Draw down when you need it, pay for what you use."
          terms={[
            { label: 'Limit', value: 'Up to $250K' },
            { label: 'Redraw', value: 'Unlimited' },
            { label: 'Decision', value: '4 hrs' },
          ]}
          onPrimary={onApply}
        />
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: '01', t: 'Tell us what you need', b: 'Amount, purpose, and your ABN. Ten fields, not forty.' },
    { n: '02', t: 'We assess in hours', b: 'Real underwriters and live business data — not a black box.' },
    { n: '03', t: 'Sign digitally', b: 'Docs issued same day. Sign from your phone.' },
    { n: '04', t: 'Funds settle', b: 'Money in your account, often within 24 hours of applying.' },
  ];
  return (
    <section className="mk-section mk-steps" data-screen-label="How it works">
      <Eyebrow>How it works</Eyebrow>
      <h2 className="mk-h2">Fewer hoops. Same rigour.</h2>
      <p className="mk-sub">From application to settlement, the process is built around your week — not our quarter.</p>
      <div className="mk-steps__grid">
        {steps.map((s) => (
          <div className="mk-step" key={s.n}>
            <span className="mk-step__num">Step {s.n}</span>
            <h3 className="mk-step__title">{s.t}</h3>
            <p className="mk-step__body">{s.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AudienceSplit({ onApply }) {
  return (
    <section className="mk-section mk-split" data-screen-label="Broker / borrower split">
      <div className="mk-path mk-path--ice">
        <Eyebrow>For brokers</Eyebrow>
        <h3>Your deals, moved faster.</h3>
        <p>Submit in minutes, track every deal live, and get answers from a credit team that picks up the phone. Accreditation takes one business day.</p>
        <div className="mk-path__cta">
          <Button variant="secondary" onClick={() => {}}>Become accredited</Button>
          <Button variant="tertiary" onClick={() => {}}>Submit a deal</Button>
        </div>
      </div>
      <div className="mk-path">
        <Eyebrow>For business owners</Eyebrow>
        <h3>Apply once. Answer in hours.</h3>
        <p>No jargon, no waffle. Tell us what you need, we'll tell you what it costs, and you'll have a decision the same day.</p>
        <div className="mk-path__cta">
          <Button variant="secondary" onClick={onApply}>Start an application</Button>
          <Button variant="tertiary" onClick={() => {}}>See products</Button>
        </div>
      </div>
    </section>
  );
}

function CtaPanel({ onApply }) {
  return (
    <section className="mk-cta" data-screen-label="CTA panel">
      <div className="mk-cta__inner">
        <h2>Powering success. Yours.</h2>
        <Button size="lg" onClick={onApply}>Apply in minutes</Button>
      </div>
    </section>
  );
}

function ApplyOverlay({ open, onClose }) {
  const [submitted, setSubmitted] = React.useState(false);
  React.useEffect(() => { if (open) setSubmitted(false); }, [open]);
  if (!open) return null;
  return (
    <div className="mk-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mk-sheet" role="dialog" aria-label="Start an application">
        <div className="mk-sheet__head">
          <h3>Start an application</h3>
          <button className="mk-x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="mk-sheet__body">
          {submitted ? (
            <div className="mk-sheet__done">
              <Badge status="info">Submitted</Badge>
              <p style={{ font: 'var(--text-body)', margin: 0 }}>Done. Your reference is <span className="data" style={{ fontWeight: 600 }}>DM-88440</span>. We'll come back to you within 4 business hours.</p>
              <Button variant="secondary" onClick={onClose}>Close</Button>
            </div>
          ) : (
            <React.Fragment>
              <Eyebrow framed>Step 01 — The basics</Eyebrow>
              <Input label="Business name" placeholder="Registered trading name" />
              <Input label="ABN" mono placeholder="11 digits" />
              <Select label="Product" options={["Business loan", "Asset finance", "Line of credit"]} />
              <Input label="Amount requested" mono placeholder="$0" hint="Up to $500,000 unsecured" />
              <Checkbox label="I'm applying through a broker" />
              <Button onClick={() => setSubmitted(true)}>Submit application</Button>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Hero, StatsBand, Products, HowItWorks, AudienceSplit, CtaPanel, ApplyOverlay });
