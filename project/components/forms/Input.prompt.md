Bordered text field with mono uppercase label above and brutalist focus ring.

```jsx
const { Input } = window.DynamoneyDesignSystem_4b9ebb;
<Input label="Business name" placeholder="Registered trading name" />
<Input label="Amount requested" mono placeholder="$0" hint="Up to $500,000 unsecured" />
<Input label="ABN" mono error="Enter an 11-digit ABN" defaultValue="12 345" />
```

- Set `mono` for any numeric/reference value — figures are always mono + tabular.
- Error pairs the red border with a mono message and × glyph; never colour-only.
