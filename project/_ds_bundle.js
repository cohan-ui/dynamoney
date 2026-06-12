/* @ds-bundle: {"format":3,"namespace":"DynamoneyDesignSystem_4b9ebb","components":[{"name":"DealCard","sourcePath":"components/cards/DealCard.jsx"},{"name":"ProductCard","sourcePath":"components/cards/ProductCard.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"StatBlock","sourcePath":"components/data/StatBlock.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"}],"sourceHashes":{"components/cards/DealCard.jsx":"cc39e68ad250","components/cards/ProductCard.jsx":"eb93a36c3985","components/core/Badge.jsx":"85495238cdb8","components/core/Button.jsx":"68d15a5eb278","components/core/Eyebrow.jsx":"9a7adc830938","components/core/Tag.jsx":"681a4256c4f3","components/data/DataTable.jsx":"7606fc47e6b9","components/data/StatBlock.jsx":"f3ec33f58844","components/forms/Checkbox.jsx":"0bf296108d2b","components/forms/Input.jsx":"a7c875736a3c","components/forms/Select.jsx":"4e1c416a5f4c","components/navigation/SiteFooter.jsx":"b1f4cb885962","components/navigation/SiteHeader.jsx":"0e8c2def4936","ui_kits/broker_portal/PortalScreens.jsx":"f6abf74f63b0","ui_kits/marketing/HomeSections.jsx":"0b53b1bff963"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DynamoneyDesignSystem_4b9ebb = window.DynamoneyDesignSystem_4b9ebb || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const dmBadgeCss = `
.dm-badge {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-2);
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-sharp);
  color: var(--ink);
  background: var(--paper-2);
}
.dm-badge__glyph { font-weight: 600; }
.dm-badge--success { background: var(--success); }
.dm-badge--warning { background: var(--warning); }
.dm-badge--error   { background: var(--error); }
.dm-badge--info    { background: var(--info); }
.dm-badge--neutral { background: var(--paper-2); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-badge-css')) {
  const s = document.createElement('style');
  s.id = 'dm-badge-css';
  s.textContent = dmBadgeCss;
  document.head.appendChild(s);
}
const dmBadgeGlyphs = {
  success: '✓',
  warning: '●',
  error: '×',
  info: 'i',
  neutral: '–'
};
function Badge({
  status = 'neutral',
  children,
  className = '',
  ...rest
}) {
  const cls = ['dm-badge', `dm-badge--${status}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "dm-badge__glyph",
    "aria-hidden": "true"
  }, dmBadgeGlyphs[status] || '–'), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/cards/DealCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const dmDealCardCss = `
.dm-deal-card {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
  padding: var(--space-4) var(--space-6);
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-1) var(--space-4);
  align-items: center;
  cursor: pointer;
  transition: box-shadow var(--duration-fast) linear;
}
.dm-deal-card:hover { box-shadow: var(--shadow-offset); }
.dm-deal-card:active { transform: translate(4px, 4px); box-shadow: none; }
.dm-deal-card__ref {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-deal-card__name { font: var(--text-h4); margin: 0; }
.dm-deal-card__meta {
  font: var(--text-caption);
  color: var(--ink-muted);
}
.dm-deal-card__amount {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: 20px;
  text-align: right;
  grid-row: 2;
  grid-column: 2;
}
.dm-deal-card__status { grid-row: 1; grid-column: 2; justify-self: end; }
@media (prefers-reduced-motion: reduce) {
  .dm-deal-card:active { transform: none; }
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-deal-card-css')) {
  const s = document.createElement('style');
  s.id = 'dm-deal-card-css';
  s.textContent = dmDealCardCss;
  document.head.appendChild(s);
}
const dmDealStatusMap = {
  draft: 'neutral',
  submitted: 'info',
  assessing: 'warning',
  approved: 'success',
  settled: 'success',
  declined: 'error'
};
function DealCard({
  reference,
  applicant,
  product,
  amount,
  status = 'draft',
  updated,
  onClick,
  className = '',
  ...rest
}) {
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `dm-deal-card ${className}`.trim(),
    onClick: onClick,
    role: onClick ? 'button' : undefined,
    tabIndex: onClick ? 0 : undefined
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "dm-deal-card__ref"
  }, reference), /*#__PURE__*/React.createElement("span", {
    className: "dm-deal-card__status"
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    status: dmDealStatusMap[status] || 'neutral'
  }, statusLabel)), /*#__PURE__*/React.createElement("h4", {
    className: "dm-deal-card__name"
  }, applicant), /*#__PURE__*/React.createElement("span", {
    className: "dm-deal-card__amount"
  }, amount), /*#__PURE__*/React.createElement("span", {
    className: "dm-deal-card__meta"
  }, product, updated ? ` · Updated ${updated}` : ''));
}
Object.assign(__ds_scope, { DealCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/DealCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Button({
  variant = 'primary',
  size = 'md',
  as,
  href,
  children,
  disabled,
  className = '',
  ...rest
}) {
  const Comp = as || (href ? 'a' : 'button');
  const cls = ['dm-btn', `dm-btn--${variant}`, size !== 'md' ? `dm-btn--${size}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Comp, _extends({
    className: cls,
    href: href,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Eyebrow({
  tone = 'ink',
  framed = false,
  dot = false,
  children,
  className = '',
  ...rest
}) {
  const cls = ['dm-eyebrow', tone !== 'ink' ? `dm-eyebrow--${tone}` : '', framed ? 'dm-eyebrow--framed' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "dm-eyebrow__dot"
  }) : null, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const dmProductCardCss = `
.dm-product-card {
  border: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  background: var(--paper);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  transition: box-shadow var(--duration-fast) linear;
  position: relative;
}
.dm-product-card:hover { box-shadow: var(--shadow-offset); }
.dm-product-card__tab {
  align-self: flex-start;
  border-right: var(--border-w) solid var(--border);
  border-bottom: var(--border-w) solid var(--border);
  border-radius: var(--radius-block);
  padding: var(--space-1) var(--space-3);
}
.dm-product-card__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 1;
}
.dm-product-card__title { font: var(--text-h3); margin: 0; }
.dm-product-card__desc { font: var(--text-body-s); color: var(--ink-muted); margin: 0; }
.dm-product-card__terms {
  border-top: 1px solid var(--grid-line);
  margin: 0;
  display: grid;
  grid-template-columns: 1fr auto;
}
.dm-product-card__terms > div {
  display: contents;
}
.dm-product-card__terms dt {
  font: var(--text-caption);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--grid-line);
}
.dm-product-card__terms dd {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: 15px;
  text-align: right;
  white-space: nowrap;
  margin: 0;
  padding: var(--space-2) 0 var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--grid-line);
}
.dm-product-card__actions {
  display: flex;
  gap: var(--space-3);
  margin-top: auto;
  padding-top: var(--space-2);
}
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-product-card-css')) {
  const s = document.createElement('style');
  s.id = 'dm-product-card-css';
  s.textContent = dmProductCardCss;
  document.head.appendChild(s);
}
function ProductCard({
  category,
  title,
  description,
  terms = [],
  primaryAction = 'Apply',
  secondaryAction = 'Learn more',
  onPrimary,
  onSecondary,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `dm-product-card ${className}`.trim()
  }, rest), category ? /*#__PURE__*/React.createElement("div", {
    className: "dm-product-card__tab"
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, category)) : null, /*#__PURE__*/React.createElement("div", {
    className: "dm-product-card__body"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "dm-product-card__title"
  }, title), description ? /*#__PURE__*/React.createElement("p", {
    className: "dm-product-card__desc"
  }, description) : null, terms.length ? /*#__PURE__*/React.createElement("dl", {
    className: "dm-product-card__terms"
  }, terms.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.label
  }, /*#__PURE__*/React.createElement("dt", null, t.label), /*#__PURE__*/React.createElement("dd", null, t.value)))) : null, /*#__PURE__*/React.createElement("div", {
    className: "dm-product-card__actions"
  }, primaryAction ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    onClick: onPrimary
  }, primaryAction) : null, secondaryAction ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: "tertiary",
    onClick: onSecondary
  }, secondaryAction) : null)));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Tag({
  tone,
  selected = false,
  onClick,
  children,
  className = '',
  ...rest
}) {
  const Comp = onClick ? 'button' : 'span';
  const cls = ['dm-tag', tone ? `dm-tag--${tone}` : '', onClick ? 'dm-tag--interactive' : '', selected ? 'dm-tag--selected' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Comp, _extends({
    className: cls,
    onClick: onClick
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const dmTableCss = `
.dm-table-wrap {
  border: var(--border-w) solid var(--border);
  background: var(--paper);
  overflow-x: auto;
}
.dm-table {
  border-collapse: collapse;
  width: 100%;
  font: var(--text-body-s);
  font-family: var(--font-sans);
  color: var(--ink);
}
.dm-table th {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 16px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-align: left;
  padding: var(--space-3) var(--space-4);
  border-bottom: var(--border-w) solid var(--border);
  background: var(--paper);
  white-space: nowrap;
}
.dm-table td {
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--grid-line);
  vertical-align: middle;
}
.dm-table tr:last-child td { border-bottom: none; }
.dm-table--zebra tbody tr:nth-child(even) td { background: var(--paper-3); }
.dm-table th.dm-table--num, .dm-table td.dm-table--num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.dm-table--rules th:not(:last-child), .dm-table--rules td:not(:last-child) {
  border-right: 1px solid var(--grid-line);
}
.dm-table tbody tr.dm-table--clickable { cursor: pointer; }
.dm-table tbody tr.dm-table--clickable:hover td { background: var(--ice-200); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-table-css')) {
  const s = document.createElement('style');
  s.id = 'dm-table-css';
  s.textContent = dmTableCss;
  document.head.appendChild(s);
}
function DataTable({
  columns = [],
  rows = [],
  zebra = false,
  rules = false,
  onRowClick,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `dm-table-wrap ${className}`.trim()
  }, rest), /*#__PURE__*/React.createElement("table", {
    className: ['dm-table', zebra ? 'dm-table--zebra' : '', rules ? 'dm-table--rules' : ''].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(col => /*#__PURE__*/React.createElement("th", {
    key: col.key,
    className: col.align === 'right' ? 'dm-table--num' : undefined
  }, col.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: row.key || i,
    className: onRowClick ? 'dm-table--clickable' : undefined,
    onClick: onRowClick ? () => onRowClick(row, i) : undefined
  }, columns.map(col => /*#__PURE__*/React.createElement("td", {
    key: col.key,
    className: col.align === 'right' ? 'dm-table--num' : undefined
  }, row[col.key])))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function StatBlock({
  value,
  label,
  sublabel,
  size = 'md',
  tone = 'paper',
  shadow = false,
  className = '',
  ...rest
}) {
  const cls = ['dm-stat', size !== 'md' ? `dm-stat--${size}` : '', tone === 'inverted' ? 'dm-stat--inverted' : '', tone === 'accent' ? 'dm-stat--accent' : '', shadow ? 'dm-stat--shadow' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "dm-stat__value"
  }, value), label ? /*#__PURE__*/React.createElement("span", {
    className: "dm-stat__label"
  }, label) : null, sublabel ? /*#__PURE__*/React.createElement("span", {
    className: "dm-stat__sublabel"
  }, sublabel) : null);
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Checkbox({
  label,
  disabled,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: `dm-checkbox${disabled ? ' dm-checkbox--disabled' : ''} ${className}`.trim()
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    className: "dm-checkbox__input",
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "dm-checkbox__box",
    "aria-hidden": "true"
  }), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Input({
  label,
  error,
  hint,
  mono = false,
  id,
  className = '',
  ...rest
}) {
  const inputId = id || `dm-input-${++dmInputSeq}`;
  const cls = ['dm-field', error ? 'dm-field--error' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "dm-field__label",
    htmlFor: inputId
  }, label) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    className: `dm-field__input${mono ? ' dm-field__input--mono' : ''}`,
    "aria-invalid": error ? true : undefined
  }, rest)), error ? /*#__PURE__*/React.createElement("span", {
    className: "dm-field__message",
    role: "alert"
  }, error) : null, !error && hint ? /*#__PURE__*/React.createElement("span", {
    className: "dm-field__message"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Select({
  label,
  options = [],
  id,
  className = '',
  ...rest
}) {
  const selectId = id || `dm-select-${++dmSelectSeq}`;
  return /*#__PURE__*/React.createElement("div", {
    className: `dm-select ${className}`.trim()
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "dm-select__label",
    htmlFor: selectId
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "dm-select__wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    className: "dm-select__control"
  }, rest), options.map(opt => {
    const o = typeof opt === 'string' ? {
      value: opt,
      label: opt
    } : opt;
    return /*#__PURE__*/React.createElement("option", {
      key: o.value,
      value: o.value
    }, o.label);
  })), /*#__PURE__*/React.createElement("span", {
    className: "dm-select__chevron",
    "aria-hidden": "true"
  }, "\u25BE")));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
const dmFooterDefaultColumns = [{
  heading: 'Products',
  links: ['Business loans', 'Asset finance', 'Line of credit', 'Insurance premium funding']
}, {
  heading: 'Brokers',
  links: ['Become accredited', 'Submit a deal', 'Broker login', 'Commissions']
}, {
  heading: 'Company',
  links: ['About', 'Resources', 'Contact', 'Careers']
}];
function SiteFooter({
  logoSrc = 'assets/logos/Dynamoney_Logo_Reversed.svg',
  tagline = 'Fast, tailored finance for Australian SMEs and the brokers who back them.',
  columns = dmFooterDefaultColumns,
  legal = '© 2026 Dynamoney Pty Ltd. ABN 12 345 678 901. Australian Credit Licence 123456. All applications subject to credit assessment. Figures shown are indicative only.',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    className: `dm-footer ${className}`.trim()
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "dm-footer__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dm-footer__logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Dynamoney"
  }), /*#__PURE__*/React.createElement("p", {
    className: "dm-footer__tagline"
  }, tagline)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    className: "dm-footer__col",
    key: col.heading
  }, /*#__PURE__*/React.createElement("h4", {
    className: "dm-footer__heading"
  }, col.heading), /*#__PURE__*/React.createElement("ul", null, col.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault()
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    className: "dm-footer__legal"
  }, legal));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const dmHeaderCss = `
.dm-header {
  background: var(--paper);
  border-bottom: var(--border-w) solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
}
.dm-header__inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--gutter);
  display: flex;
  align-items: center;
  gap: var(--space-8);
  height: 72px;
}
.dm-header__logo { display: flex; align-items: center; flex: none; }
.dm-header__logo img { height: 28px; display: block; }
.dm-header__nav {
  display: flex;
  gap: var(--space-6);
  flex: 1;
}
.dm-header__link {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink);
  text-decoration: none;
  padding: var(--space-2) 0;
  border-bottom: 2px solid transparent;
  transition: border-color var(--duration-base) var(--ease-mech), color var(--duration-base) var(--ease-mech);
}
.dm-header__link:hover { border-bottom-color: var(--ink); }
.dm-header__link--active { border-bottom-color: var(--accent); color: var(--accent); }
.dm-header__cluster { display: flex; align-items: center; gap: var(--space-4); }
`;
if (typeof document !== 'undefined' && !document.getElementById('dm-header-css')) {
  const s = document.createElement('style');
  s.id = 'dm-header-css';
  s.textContent = dmHeaderCss;
  document.head.appendChild(s);
}
function SiteHeader({
  logoSrc = 'assets/logos/Dynamoney_Logo.svg',
  links = ['Products', 'How it works', 'Brokers', 'Resources', 'About'],
  active,
  ctaLabel = 'Apply',
  secondaryLabel = 'Broker login',
  onCta,
  onSecondary,
  onNavigate,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    className: `dm-header ${className}`.trim()
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "dm-header__inner"
  }, /*#__PURE__*/React.createElement("a", {
    className: "dm-header__logo",
    href: "#",
    "aria-label": "Dynamoney home",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('Home');
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Dynamoney"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "dm-header__nav",
    "aria-label": "Primary"
  }, links.map(link => /*#__PURE__*/React.createElement("a", {
    key: link,
    href: "#",
    className: `dm-header__link${active === link ? ' dm-header__link--active' : ''}`,
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(link);
    }
  }, link))), /*#__PURE__*/React.createElement("div", {
    className: "dm-header__cluster"
  }, secondaryLabel ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "tertiary",
    size: "sm",
    onClick: onSecondary
  }, secondaryLabel) : null, ctaLabel ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    onClick: onCta
  }, ctaLabel) : null)));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/broker_portal/PortalScreens.jsx
try { (() => {
// Dynamoney broker portal — screens.
// Consumes the design-system bundle via window.DynamoneyDesignSystem_4b9ebb.
const PortalDS = window.DynamoneyDesignSystem_4b9ebb;
const {
  Button,
  Eyebrow,
  Tag,
  Badge,
  StatBlock,
  DataTable,
  DealCard,
  Input,
  Select,
  Checkbox
} = PortalDS;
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
const initialDeals = [{
  key: 'DM-88412',
  ref: 'DM-88412',
  client: 'Harbour & Sons Pty Ltd',
  product: 'Asset finance',
  amountNum: 240000,
  amount: '$240,000',
  rate: '9.45%',
  updated: '2 hrs ago',
  status: 'approved'
}, {
  key: 'DM-88419',
  ref: 'DM-88419',
  client: 'Reidy Civil Group',
  product: 'Business loan',
  amountNum: 85500,
  amount: '$85,500',
  rate: '11.20%',
  updated: 'Today',
  status: 'assessing'
}, {
  key: 'DM-88423',
  ref: 'DM-88423',
  client: 'Nguyen Logistics',
  product: 'Asset finance',
  amountNum: 1200000,
  amount: '$1,200,000',
  rate: '8.90%',
  updated: 'Yesterday',
  status: 'submitted'
}, {
  key: 'DM-88431',
  ref: 'DM-88431',
  client: 'Saltwater Cafe Co',
  product: 'Line of credit',
  amountNum: 60000,
  amount: '$60,000',
  rate: '12.10%',
  updated: 'Yesterday',
  status: 'declined'
}, {
  key: 'DM-88405',
  ref: 'DM-88405',
  client: 'Bellbird Joinery',
  product: 'Business loan',
  amountNum: 150000,
  amount: '$150,000',
  rate: '10.35%',
  updated: '3 days ago',
  status: 'settled'
}];
const statusToBadge = {
  draft: 'neutral',
  submitted: 'info',
  assessing: 'warning',
  approved: 'success',
  settled: 'success',
  declined: 'error'
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function PipelineScreen({
  deals,
  onSelect,
  selected,
  onClose
}) {
  const [filter, setFilter] = React.useState('all');
  const filters = ['all', 'submitted', 'assessing', 'approved', 'settled', 'declined'];
  const visible = filter === 'all' ? deals : deals.filter(d => d.status === filter);
  const active = deals.filter(d => ['submitted', 'assessing'].includes(d.status));
  const totalActive = active.reduce((sum, d) => sum + d.amountNum, 0);
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Deal pipeline"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bp-head"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "bp-h1"
  }, "Deal pipeline"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-muted)'
    }
  }, "FY26 \xB7 Q4 \xB7 Updated 12 Jun 2026 09:42")), /*#__PURE__*/React.createElement("div", {
    className: "bp-stats"
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: String(deals.length),
    label: "Deals in pipeline",
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: totalActive >= 1000000 ? `$${(totalActive / 1000000).toFixed(2)}M` : `$${Math.round(totalActive / 1000).toLocaleString('en-AU')}K`,
    label: "Active volume",
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "4.2 hrs",
    label: "Avg decision",
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "$18,240",
    label: "Commissions YTD",
    size: "sm",
    tone: "inverted"
  })), /*#__PURE__*/React.createElement("div", {
    className: "bp-filters"
  }, filters.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    onClick: () => setFilter(f),
    selected: filter === f
  }, f === 'all' ? 'All' : cap(f)))), /*#__PURE__*/React.createElement("div", {
    className: `bp-layout${selected ? ' bp-layout--detail' : ''}`
  }, /*#__PURE__*/React.createElement(DataTable, {
    zebra: true,
    columns: [{
      key: 'ref',
      label: 'Ref'
    }, {
      key: 'client',
      label: 'Client'
    }, {
      key: 'product',
      label: 'Product'
    }, {
      key: 'amount',
      label: 'Amount',
      align: 'right'
    }, {
      key: 'rate',
      label: 'Rate',
      align: 'right'
    }, {
      key: 'updated',
      label: 'Updated'
    }, {
      key: 'statusNode',
      label: 'Status'
    }],
    rows: visible.map(d => ({
      ...d,
      statusNode: /*#__PURE__*/React.createElement(Badge, {
        status: statusToBadge[d.status]
      }, cap(d.status))
    })),
    onRowClick: row => onSelect(row.ref)
  }), selected ? /*#__PURE__*/React.createElement(DealDetail, {
    deal: deals.find(d => d.ref === selected),
    onClose: onClose
  }) : null));
}
function DealDetail({
  deal,
  onClose
}) {
  if (!deal) return null;
  return /*#__PURE__*/React.createElement("aside", {
    className: "bp-detail",
    "data-screen-label": "Deal detail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bp-detail__head"
  }, /*#__PURE__*/React.createElement("h3", null, deal.client), /*#__PURE__*/React.createElement("button", {
    className: "bp-x",
    onClick: onClose,
    "aria-label": "Close detail"
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "bp-detail__body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    status: statusToBadge[deal.status]
  }, cap(deal.status)), /*#__PURE__*/React.createElement(Tag, null, deal.ref)), /*#__PURE__*/React.createElement("dl", null, /*#__PURE__*/React.createElement("dt", null, "Product"), /*#__PURE__*/React.createElement("dd", {
    style: {
      fontFamily: 'var(--font-sans)'
    }
  }, deal.product), /*#__PURE__*/React.createElement("dt", null, "Amount"), /*#__PURE__*/React.createElement("dd", null, deal.amount), /*#__PURE__*/React.createElement("dt", null, "Rate"), /*#__PURE__*/React.createElement("dd", null, deal.rate), /*#__PURE__*/React.createElement("dt", null, "Updated"), /*#__PURE__*/React.createElement("dd", null, deal.updated)), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => {}
  }, "Upload documents"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    size: "sm",
    onClick: () => {}
  }, "Message credit team")));
}
function SubmitDealScreen({
  onSubmit
}) {
  const [client, setClient] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [product, setProduct] = React.useState('Business loan');
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Submit a deal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bp-head"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "bp-h1"
  }, "Submit a deal")), /*#__PURE__*/React.createElement("div", {
    className: "bp-form"
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    framed: true
  }, "New deal"), /*#__PURE__*/React.createElement(Input, {
    label: "Client business name",
    placeholder: "Registered trading name",
    value: client,
    onChange: e => setClient(e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "bp-form__row"
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Product",
    options: ["Business loan", "Asset finance", "Line of credit"],
    value: product,
    onChange: e => setProduct(e.target.value)
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Amount",
    mono: true,
    placeholder: "$0",
    value: amount,
    onChange: e => setAmount(e.target.value)
  })), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Client consents to a credit check",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Button, {
    onClick: () => onSubmit({
      client: client || 'New client Pty Ltd',
      amount: amount || '$100,000',
      product
    })
  }, "Submit deal")));
}
function CommissionsScreen() {
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Commissions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bp-head"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "bp-h1"
  }, "Commissions"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => {}
  }, "Export CSV")), /*#__PURE__*/React.createElement(DataTable, {
    rules: true,
    columns: [{
      key: 'month',
      label: 'Month'
    }, {
      key: 'settled',
      label: 'Deals settled',
      align: 'right'
    }, {
      key: 'volume',
      label: 'Volume',
      align: 'right'
    }, {
      key: 'commission',
      label: 'Commission',
      align: 'right'
    }, {
      key: 'paid',
      label: 'Status'
    }],
    rows: [{
      month: 'Jun 2026',
      settled: '2',
      volume: '$390,000',
      commission: '$5,850',
      paid: /*#__PURE__*/React.createElement(Badge, {
        status: "warning"
      }, "Accruing")
    }, {
      month: 'May 2026',
      settled: '4',
      volume: '$610,000',
      commission: '$9,150',
      paid: /*#__PURE__*/React.createElement(Badge, {
        status: "success"
      }, "Paid")
    }, {
      month: 'Apr 2026',
      settled: '1',
      volume: '$216,000',
      commission: '$3,240',
      paid: /*#__PURE__*/React.createElement(Badge, {
        status: "success"
      }, "Paid")
    }]
  }));
}
Object.assign(window, {
  PipelineScreen,
  DealDetail,
  SubmitDealScreen,
  CommissionsScreen,
  portalInitialDeals: initialDeals
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/broker_portal/PortalScreens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/HomeSections.jsx
try { (() => {
// Dynamoney marketing home — section components.
// Consumes the design-system bundle via window.DynamoneyDesignSystem_4b9ebb.
const DS = window.DynamoneyDesignSystem_4b9ebb;
const {
  Button,
  Eyebrow,
  Tag,
  Badge,
  StatBlock,
  ProductCard,
  Input,
  Select,
  Checkbox
} = DS;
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
function Hero({
  onApply
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-hero",
    "data-screen-label": "Hero"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "accent",
    dot: true
  }, "SME finance \xB7 Australia"), /*#__PURE__*/React.createElement("h1", {
    className: "mk-hero__headline"
  }, "Finance that ", /*#__PURE__*/React.createElement("em", null, "moves"), " at your speed."), /*#__PURE__*/React.createElement("p", {
    className: "mk-hero__stand"
  }, "Business loans, asset finance and lines of credit for Australian SMEs \u2014 decisions in hours, not weeks. Backed by the brokers who back you."), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__ctas"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onApply
  }, "Apply in minutes"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: () => {}
  }, "Talk to us"))), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__proof"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Avg decision time"), /*#__PURE__*/React.createElement("span", {
    className: "mk-hero__proof-num"
  }, "4", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '40px'
    }
  }, " hrs")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__proof-rule"
  }, /*#__PURE__*/React.createElement("span", null, "Applications this week"), /*#__PURE__*/React.createElement("span", null, "312")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__proof-rule"
  }, /*#__PURE__*/React.createElement("span", null, "Approved same-day"), /*#__PURE__*/React.createElement("span", null, "87%"))));
}
function StatsBand() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-band",
    "data-screen-label": "Stats band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-band__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-band__cell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-band__num"
  }, "$1.4B"), /*#__PURE__*/React.createElement("span", {
    className: "mk-band__lbl"
  }, "Funded to date")), /*#__PURE__*/React.createElement("div", {
    className: "mk-band__cell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-band__num"
  }, "2,400+"), /*#__PURE__*/React.createElement("span", {
    className: "mk-band__lbl"
  }, "Accredited brokers")), /*#__PURE__*/React.createElement("div", {
    className: "mk-band__cell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-band__num"
  }, "4 hrs"), /*#__PURE__*/React.createElement("span", {
    className: "mk-band__lbl"
  }, "Avg decision time"))));
}
function Products({
  onApply
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-products",
    "data-screen-label": "Products"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Products"), /*#__PURE__*/React.createElement("h2", {
    className: "mk-h2"
  }, "Built for how SMEs actually borrow."), /*#__PURE__*/React.createElement("p", {
    className: "mk-sub"
  }, "Three facilities, one application. Real terms below \u2014 no \"from\" asterisks buried in the footer."), /*#__PURE__*/React.createElement("div", {
    className: "mk-products__grid"
  }, /*#__PURE__*/React.createElement(ProductCard, {
    category: "Business loan",
    title: "Unsecured business loan",
    description: "Working capital without property security.",
    terms: [{
      label: 'Amount',
      value: 'Up to $500K'
    }, {
      label: 'Term',
      value: '3–36 mo'
    }, {
      label: 'Decision',
      value: '4 hrs'
    }],
    onPrimary: onApply
  }), /*#__PURE__*/React.createElement(ProductCard, {
    category: "Asset finance",
    title: "Asset & equipment finance",
    description: "Vehicles, machinery and tech \u2014 new or used.",
    terms: [{
      label: 'Amount',
      value: 'Up to $1.5M'
    }, {
      label: 'Term',
      value: '12–84 mo'
    }, {
      label: 'Decision',
      value: 'Same day'
    }],
    onPrimary: onApply
  }), /*#__PURE__*/React.createElement(ProductCard, {
    category: "Line of credit",
    title: "Business line of credit",
    description: "Draw down when you need it, pay for what you use.",
    terms: [{
      label: 'Limit',
      value: 'Up to $250K'
    }, {
      label: 'Redraw',
      value: 'Unlimited'
    }, {
      label: 'Decision',
      value: '4 hrs'
    }],
    onPrimary: onApply
  })));
}
function HowItWorks() {
  const steps = [{
    n: '01',
    t: 'Tell us what you need',
    b: 'Amount, purpose, and your ABN. Ten fields, not forty.'
  }, {
    n: '02',
    t: 'We assess in hours',
    b: 'Real underwriters and live business data — not a black box.'
  }, {
    n: '03',
    t: 'Sign digitally',
    b: 'Docs issued same day. Sign from your phone.'
  }, {
    n: '04',
    t: 'Funds settle',
    b: 'Money in your account, often within 24 hours of applying.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-steps",
    "data-screen-label": "How it works"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "How it works"), /*#__PURE__*/React.createElement("h2", {
    className: "mk-h2"
  }, "Fewer hoops. Same rigour."), /*#__PURE__*/React.createElement("p", {
    className: "mk-sub"
  }, "From application to settlement, the process is built around your week \u2014 not our quarter."), /*#__PURE__*/React.createElement("div", {
    className: "mk-steps__grid"
  }, steps.map(s => /*#__PURE__*/React.createElement("div", {
    className: "mk-step",
    key: s.n
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk-step__num"
  }, "Step ", s.n), /*#__PURE__*/React.createElement("h3", {
    className: "mk-step__title"
  }, s.t), /*#__PURE__*/React.createElement("p", {
    className: "mk-step__body"
  }, s.b)))));
}
function AudienceSplit({
  onApply
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-section mk-split",
    "data-screen-label": "Broker / borrower split"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-path mk-path--ice"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "For brokers"), /*#__PURE__*/React.createElement("h3", null, "Your deals, moved faster."), /*#__PURE__*/React.createElement("p", null, "Submit in minutes, track every deal live, and get answers from a credit team that picks up the phone. Accreditation takes one business day."), /*#__PURE__*/React.createElement("div", {
    className: "mk-path__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => {}
  }, "Become accredited"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: () => {}
  }, "Submit a deal"))), /*#__PURE__*/React.createElement("div", {
    className: "mk-path"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "For business owners"), /*#__PURE__*/React.createElement("h3", null, "Apply once. Answer in hours."), /*#__PURE__*/React.createElement("p", null, "No jargon, no waffle. Tell us what you need, we'll tell you what it costs, and you'll have a decision the same day."), /*#__PURE__*/React.createElement("div", {
    className: "mk-path__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: onApply
  }, "Start an application"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: () => {}
  }, "See products"))));
}
function CtaPanel({
  onApply
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-cta",
    "data-screen-label": "CTA panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-cta__inner"
  }, /*#__PURE__*/React.createElement("h2", null, "Powering success. Yours."), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onApply
  }, "Apply in minutes")));
}
function ApplyOverlay({
  open,
  onClose
}) {
  const [submitted, setSubmitted] = React.useState(false);
  React.useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "mk-overlay",
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-sheet",
    role: "dialog",
    "aria-label": "Start an application"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-sheet__head"
  }, /*#__PURE__*/React.createElement("h3", null, "Start an application"), /*#__PURE__*/React.createElement("button", {
    className: "mk-x",
    onClick: onClose,
    "aria-label": "Close"
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "mk-sheet__body"
  }, submitted ? /*#__PURE__*/React.createElement("div", {
    className: "mk-sheet__done"
  }, /*#__PURE__*/React.createElement(Badge, {
    status: "info"
  }, "Submitted"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      margin: 0
    }
  }, "Done. Your reference is ", /*#__PURE__*/React.createElement("span", {
    className: "data",
    style: {
      fontWeight: 600
    }
  }, "DM-88440"), ". We'll come back to you within 4 business hours."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: onClose
  }, "Close")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Eyebrow, {
    framed: true
  }, "Step 01 \u2014 The basics"), /*#__PURE__*/React.createElement(Input, {
    label: "Business name",
    placeholder: "Registered trading name"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "ABN",
    mono: true,
    placeholder: "11 digits"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Product",
    options: ["Business loan", "Asset finance", "Line of credit"]
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Amount requested",
    mono: true,
    placeholder: "$0",
    hint: "Up to $500,000 unsecured"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "I'm applying through a broker"
  }), /*#__PURE__*/React.createElement(Button, {
    onClick: () => setSubmitted(true)
  }, "Submit application")))));
}
Object.assign(window, {
  Hero,
  StatsBand,
  Products,
  HowItWorks,
  AudienceSplit,
  CtaPanel,
  ApplyOverlay
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/HomeSections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.DealCard = __ds_scope.DealCard;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
