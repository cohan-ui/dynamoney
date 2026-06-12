Brutalist button: Electric Blue primary (white label, hard offset shadow, presses into the shadow), flat bordered secondary, underline tertiary.

```jsx
const { Button } = window.DynamoneyDesignSystem_4b9ebb;
<Button>Apply now</Button>
<Button variant="secondary">Talk to us</Button>
<Button variant="tertiary">Learn more</Button>
<Button size="lg" href="#apply">Apply in minutes</Button>
```

- One primary per view — it carries the screen's single Electric Blue accent moment.
- Never put navy text on the accent fill; the component enforces white.
- `size`: sm (36px) / md (44px) / lg (56px). Pass `href` to render an anchor.
