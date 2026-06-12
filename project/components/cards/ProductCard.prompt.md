Bordered loan-product block: framed category tab, Haffer title, mono right-aligned terms list, Apply CTA.

```jsx
const { ProductCard } = window.DynamoneyDesignSystem_4b9ebb;
<ProductCard
  category="Business loan"
  title="Unsecured business loan"
  description="Working capital without property security."
  terms={[
    { label: 'Amount', value: 'Up to $500K' },
    { label: 'Term', value: '3–36 mo' },
    { label: 'Decision', value: '4 hrs' },
  ]}
/>
```

- Keep terms to 3–4 rows; every value is a real-looking figure.
- Hover shows the offset shadow (the whole card is the click target).
