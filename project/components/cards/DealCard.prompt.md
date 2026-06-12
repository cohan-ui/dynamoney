Broker-portal deal card: reference, applicant, mono amount, lifecycle status badge.

```jsx
const { DealCard } = window.DynamoneyDesignSystem_4b9ebb;
<DealCard reference="DM-88412" applicant="Harbour & Sons Pty Ltd" product="Asset finance" amount="$240,000" status="approved" updated="2 hrs ago" />
<DealCard reference="DM-88419" applicant="Reidy Civil Group" product="Business loan" amount="$85,500" status="assessing" updated="today" />
```

- Status maps to badge colour automatically: draft/submitted/assessing/approved/settled/declined.
- For dense pipelines use DataTable instead; DealCard is the list variant.
