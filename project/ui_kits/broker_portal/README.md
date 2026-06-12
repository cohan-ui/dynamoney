# Broker portal UI kit

The most data-dense surface in the system — built from `design.md` §2 and §7.5
(no live product code was provided; this expresses the spec's "raw data front and
centre" register).

- `index.html` — interactive portal: pipeline table (click a row for the detail rail),
  filter chips, submit-a-deal form (adds to the pipeline), commissions table.
- `PortalScreens.jsx` — PipelineScreen, DealDetail, SubmitDealScreen, CommissionsScreen.

Composes `DataTable`, `StatBlock`, `Badge`, `Tag`, `Input`, `Select`, `Button` from the
compiled bundle. All deals/figures are invented but plausible.
