The product centrepiece table: visible grid rules, mono headers, right-aligned tabular figures, sharp corners.

```jsx
const { DataTable, Badge } = window.DynamoneyDesignSystem_4b9ebb;
<DataTable
  zebra
  columns={[
    { key: 'ref', label: 'Ref' },
    { key: 'client', label: 'Client' },
    { key: 'amount', label: 'Amount', align: 'right' },
    { key: 'status', label: 'Status' },
  ]}
  rows={[
    { ref: 'DM-88412', client: 'Harbour & Sons Pty Ltd', amount: '$240,000', status: <Badge status="success">Approved</Badge> },
    { ref: 'DM-88419', client: 'Reidy Civil Group', amount: '$85,500', status: <Badge status="warning">Assessing</Badge> },
  ]}
/>
```

- EVERY money/rate/count column gets `align: 'right'` — mono tabular figures are non-negotiable.
- Cell values can be nodes: status cells take a `<Badge>`.
