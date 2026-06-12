import React from 'react';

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

export function DataTable({ columns = [], rows = [], zebra = false, rules = false, onRowClick, className = '', ...rest }) {
  return (
    <div className={`dm-table-wrap ${className}`.trim()} {...rest}>
      <table className={['dm-table', zebra ? 'dm-table--zebra' : '', rules ? 'dm-table--rules' : ''].filter(Boolean).join(' ')}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={col.align === 'right' ? 'dm-table--num' : undefined}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.key || i}
              className={onRowClick ? 'dm-table--clickable' : undefined}
              onClick={onRowClick ? () => onRowClick(row, i) : undefined}
            >
              {columns.map((col) => (
                <td key={col.key} className={col.align === 'right' ? 'dm-table--num' : undefined}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
