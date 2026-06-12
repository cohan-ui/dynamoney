Bordered mono tag/chip with flat secondary-palette category fills; navy text always.

```jsx
const { Tag } = window.DynamoneyDesignSystem_4b9ebb;
<Tag>REF-88412</Tag>
<Tag tone="lilac">Line of credit</Tag>
<Tag tone="mint">Resources</Tag>
<Tag onClick={() => setFilter('loans')} selected={filter === 'loans'}>Business loans</Tag>
```

- Category convention: business loan=accent contexts, asset finance=blue, line of credit=lilac, resources=mint, rates=yellow, alerts=red/orange.
- Secondary fills are data punctuation only — never page chrome.
