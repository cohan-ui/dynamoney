// Dynamoney broker portal — screens.
// Consumes the design-system bundle via window.DynamoneyDesignSystem_4b9ebb.
const PortalDS = window.DynamoneyDesignSystem_4b9ebb;
const { Button, Eyebrow, Tag, Badge, StatBlock, DataTable, DealCard, Input, Select, Checkbox } = PortalDS;

const portalCss = `
.bp-shell { min-height: 100vh; background: var(--paper-3); display: flex; flex-direction: column; }
.bp-top { background: var(--paper); border-bottom: 2px solid var(--border); }
.bp-top__inner { max-width: var(--content-max); margin: 0 auto; padding: 0 var(--gutter); height: 64px; display: flex; align-items: center; gap: var(--space-6); }
.bp-top__logo img { height: 24px; display: block; }
.bp-top__tabs { display: flex; gap: var(--space-4); flex: 1; height: 100%; }
.bp-tab { font-family: var(--font-mono); font-size: 13px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink); background: none; border: none; border-bottom: 3px solid transparent; cursor: pointer; padding: 0 var(--space-2); height: 100%; }
.bp-tab:hover { border-bottom-color: var(--ink); }
.bp-tab--active { border-bottom-color: var(--accent); color: var(--accent); }
.bp-top__user { font: var(--text-caption); display: flex; align-items: center; gap: var(--space-3); }
.bp-top__avatar { width: 32px; height: 32px; border: 2px solid var(--border); background: var(--paper-2); display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-weight: 600; font-size: 12px; }
.bp-main { max-width: var(--content-max); margin: 0 auto; padding: var(--space-8) var(--gutter) var(--space-16); width: 100%; box-sizing: border-box; }
.bp-h1 { font: var(--text-h2); margin: 0; }
.bp-head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); margin-bottom: var(--space-6); flex-wrap: wrap; }
.bp-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-4); margin-bottom: var(--space-8); }
.bp-filters { display: flex; gap: var(--space-2); margin-bottom: var(--space-4); flex-wrap: wrap; }
.bp-layout { display: grid; grid-template-columns: 1fr; gap: var(--space-6); align-items: start; }
.bp-layout--detail { grid-template-columns: 2fr 1fr; }
.bp-detail { border: 2px solid var(--border); border-radius: var(--radius-block); background: var(--paper); box-shadow: var(--shadow-offset); }
.bp-detail__head { padding: var(--space-4) var(--space-6); border-bottom: 2px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: var(--space-3); }
.bp-detail__head h3 { font: var(--text-h4); margin: 0; }
.bp-detail__body { padding: var(--space-6); display: flex; flex-direction: column; gap: var(--space-4); }
.bp-detail dl { margin: 0; display: grid; grid-template-columns: 1fr auto; }
.bp-detail dt { font: var(--text-caption); text-transform: uppercase; letter-spacing: 0.06em; padding: var(--space-2) 0; border-bottom: 1px solid var(--grid-line); }
.bp-detail dd { font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-weight: 500; font-size: 14px; text-align: right; margin: 0; padding: var(--space-2) 0; border-bottom: 1px solid var(--grid-line); }
.bp-x { background: none; border: 2px solid var(--border); width: 32px; height: 32px; font-family: var(--font-mono); font-size: 14px; cursor: pointer; color: var(--ink); flex: none; }
.bp-x:hover { background: var(--ink); color: var(--ink-inverse); }
.bp-form { border: 2px solid var(--border); border-radius: var(--radius-block); background: var(--paper); padding: var(--space-8); max-width: 560px; display: flex; flex-direction: column; gap: var(--space-4); }
.bp-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.bp-empty { font: var(--text-body-s); color: var(--ink-muted); border: 2px solid var(--border); background: var(--paper); padding: var(--space-6); }
@media (max-width: 980px) {
  .bp-stats { grid-template-columns: 1fr 1fr; }
  .bp-layout--detail { grid-template-columns: 1fr; }
}
`;
if (!document.getElementById('bp-portal-css')) {
  const s = document.createElement('style');
  s.id = 'bp-portal-css';
  s.textContent = portalCss;
  document.head.appendChild(s);
}

const initialDeals = [
  { key: 'DM-88412', ref: 'DM-88412', client: 'Harbour & Sons Pty Ltd', product: 'Asset finance', amountNum: 240000, amount: '$240,000', rate: '9.45%', updated: '2 hrs ago', status: 'approved' },
  { key: 'DM-88419', ref: 'DM-88419', client: 'Reidy Civil Group', product: 'Business loan', amountNum: 85500, amount: '$85,500', rate: '11.20%', updated: 'Today', status: 'assessing' },
  { key: 'DM-88423', ref: 'DM-88423', client: 'Nguyen Logistics', product: 'Asset finance', amountNum: 1200000, amount: '$1,200,000', rate: '8.90%', updated: 'Yesterday', status: 'submitted' },
  { key: 'DM-88431', ref: 'DM-88431', client: 'Saltwater Cafe Co', product: 'Line of credit', amountNum: 60000, amount: '$60,000', rate: '12.10%', updated: 'Yesterday', status: 'declined' },
  { key: 'DM-88405', ref: 'DM-88405', client: 'Bellbird Joinery', product: 'Business loan', amountNum: 150000, amount: '$150,000', rate: '10.35%', updated: '3 days ago', status: 'settled' },
];

const statusToBadge = { draft: 'neutral', submitted: 'info', assessing: 'warning', approved: 'success', settled: 'success', declined: 'error' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function PipelineScreen({ deals, onSelect, selected, onClose }) {
  const [filter, setFilter] = React.useState('all');
  const filters = ['all', 'submitted', 'assessing', 'approved', 'settled', 'declined'];
  const visible = filter === 'all' ? deals : deals.filter((d) => d.status === filter);
  const active = deals.filter((d) => ['submitted', 'assessing'].includes(d.status));
  const totalActive = active.reduce((sum, d) => sum + d.amountNum, 0);
  return (
    <div data-screen-label="Deal pipeline">
      <div className="bp-head">
        <h1 className="bp-h1">Deal pipeline</h1>
        <span style={{ font: 'var(--text-caption)', color: 'var(--ink-muted)' }}>FY26 · Q4 · Updated 12 Jun 2026 09:42</span>
      </div>
      <div className="bp-stats">
        <StatBlock value={String(deals.length)} label="Deals in pipeline" size="sm" />
        <StatBlock value={totalActive >= 1000000 ? `$${(totalActive / 1000000).toFixed(2)}M` : `$${Math.round(totalActive / 1000).toLocaleString('en-AU')}K`} label="Active volume" size="sm" />
        <StatBlock value="4.2 hrs" label="Avg decision" size="sm" />
        <StatBlock value="$18,240" label="Commissions YTD" size="sm" tone="inverted" />
      </div>
      <div className="bp-filters">
        {filters.map((f) => (
          <Tag key={f} onClick={() => setFilter(f)} selected={filter === f}>{f === 'all' ? 'All' : cap(f)}</Tag>
        ))}
      </div>
      <div className={`bp-layout${selected ? ' bp-layout--detail' : ''}`}>
        <DataTable
          zebra
          columns={[
            { key: 'ref', label: 'Ref' },
            { key: 'client', label: 'Client' },
            { key: 'product', label: 'Product' },
            { key: 'amount', label: 'Amount', align: 'right' },
            { key: 'rate', label: 'Rate', align: 'right' },
            { key: 'updated', label: 'Updated' },
            { key: 'statusNode', label: 'Status' },
          ]}
          rows={visible.map((d) => ({ ...d, statusNode: <Badge status={statusToBadge[d.status]}>{cap(d.status)}</Badge> }))}
          onRowClick={(row) => onSelect(row.ref)}
        />
        {selected ? <DealDetail deal={deals.find((d) => d.ref === selected)} onClose={onClose} /> : null}
      </div>
    </div>
  );
}

function DealDetail({ deal, onClose }) {
  if (!deal) return null;
  return (
    <aside className="bp-detail" data-screen-label="Deal detail">
      <div className="bp-detail__head">
        <h3>{deal.client}</h3>
        <button className="bp-x" onClick={onClose} aria-label="Close detail">×</button>
      </div>
      <div className="bp-detail__body">
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Badge status={statusToBadge[deal.status]}>{cap(deal.status)}</Badge>
          <Tag>{deal.ref}</Tag>
        </div>
        <dl>
          <dt>Product</dt><dd style={{ fontFamily: 'var(--font-sans)' }}>{deal.product}</dd>
          <dt>Amount</dt><dd>{deal.amount}</dd>
          <dt>Rate</dt><dd>{deal.rate}</dd>
          <dt>Updated</dt><dd>{deal.updated}</dd>
        </dl>
        <Button variant="secondary" size="sm" onClick={() => {}}>Upload documents</Button>
        <Button variant="tertiary" size="sm" onClick={() => {}}>Message credit team</Button>
      </div>
    </aside>
  );
}

function SubmitDealScreen({ onSubmit }) {
  const [client, setClient] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [product, setProduct] = React.useState('Business loan');
  return (
    <div data-screen-label="Submit a deal">
      <div className="bp-head"><h1 className="bp-h1">Submit a deal</h1></div>
      <div className="bp-form">
        <Eyebrow framed>New deal</Eyebrow>
        <Input label="Client business name" placeholder="Registered trading name" value={client} onChange={(e) => setClient(e.target.value)} />
        <div className="bp-form__row">
          <Select label="Product" options={["Business loan", "Asset finance", "Line of credit"]} value={product} onChange={(e) => setProduct(e.target.value)} />
          <Input label="Amount" mono placeholder="$0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <Checkbox label="Client consents to a credit check" defaultChecked />
        <Button onClick={() => onSubmit({ client: client || 'New client Pty Ltd', amount: amount || '$100,000', product })}>Submit deal</Button>
      </div>
    </div>
  );
}

function CommissionsScreen() {
  return (
    <div data-screen-label="Commissions">
      <div className="bp-head">
        <h1 className="bp-h1">Commissions</h1>
        <Button variant="secondary" size="sm" onClick={() => {}}>Export CSV</Button>
      </div>
      <DataTable
        rules
        columns={[
          { key: 'month', label: 'Month' },
          { key: 'settled', label: 'Deals settled', align: 'right' },
          { key: 'volume', label: 'Volume', align: 'right' },
          { key: 'commission', label: 'Commission', align: 'right' },
          { key: 'paid', label: 'Status' },
        ]}
        rows={[
          { month: 'Jun 2026', settled: '2', volume: '$390,000', commission: '$5,850', paid: <Badge status="warning">Accruing</Badge> },
          { month: 'May 2026', settled: '4', volume: '$610,000', commission: '$9,150', paid: <Badge status="success">Paid</Badge> },
          { month: 'Apr 2026', settled: '1', volume: '$216,000', commission: '$3,240', paid: <Badge status="success">Paid</Badge> },
        ]}
      />
    </div>
  );
}

Object.assign(window, { PipelineScreen, DealDetail, SubmitDealScreen, CommissionsScreen, portalInitialDeals: initialDeals });
