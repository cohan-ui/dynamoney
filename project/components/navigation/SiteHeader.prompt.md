Sticky white site header: logo left, mono uppercase nav, Broker login + one Electric Blue Apply CTA, 2px ink bottom border.

```jsx
const { SiteHeader } = window.DynamoneyDesignSystem_4b9ebb;
<SiteHeader
  logoSrc="../../assets/logos/Dynamoney_Logo.svg"
  active="Products"
  onNavigate={(label) => setPage(label)}
  onCta={() => setPage('Apply')}
/>
```

- IMPORTANT: set `logoSrc` to the correct relative path from your page to `assets/logos/Dynamoney_Logo.svg`.
- The Apply button is the page's accent moment — avoid a second Electric Blue block above the fold.
