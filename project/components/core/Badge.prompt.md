Rectangular flat status badge — navy text on a status fill, glyph included so status is never colour-only.

```jsx
const { Badge } = window.DynamoneyDesignSystem_4b9ebb;
<Badge status="success">Approved</Badge>
<Badge status="warning">Assessing</Badge>
<Badge status="error">Declined</Badge>
<Badge status="info">Submitted</Badge>
<Badge>Draft</Badge>
```

- Application/deal statuses: Draft → Submitted (info) → Assessing (warning) → Approved/Settled (success) / Declined (error).
- Fully sharp corners — badges are data, and data stays sharp.
