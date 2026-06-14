# Dynamoney — repository guide

A self-contained static website plus the design-system handoff it was built from.

## Layout

| Path | What it is |
|------|-----------|
| `site/` | The deliverable: static HTML/CSS/vanilla-JS site. **No build step, no runtime deps.** |
| `project/` | Original Claude Design handoff — React/Babel component prototypes + design tokens. Reference only; not deployed. |
| `chats/` | Design conversation history. |
| `scripts/verify.mjs` | End-to-end smoke test of `site/` (Playwright). |

## The site (`site/`)

- `index.html` — marketing home (hero, stats, product cards, how-it-works, broker/borrower split, CTA, apply-overlay flow).
- `portal.html` — broker portal (deal pipeline with filters + detail aside, submit-deal flow, commissions).
- `design-system.html` — design-system documentation (colour palettes, type scale, spacing, corners, elevation, motion, live component gallery). Renders from the same token/component CSS as the product pages.
- `styles.css` → `styles/` — token files (colors, typography, structure, fonts, base) + component + per-page CSS.
- `js/` — `marketing.js` (apply overlay), `portal.js` (portal state).
- `assets/` — logos (SVG) + self-hosted webfonts.

## Working on it

```bash
npm install          # dev tooling only (http-server, playwright)
npm run serve        # preview at http://localhost:8080
npm run verify       # run the end-to-end smoke test
```

In Claude Code on the web, `.claude/hooks/session-start.sh` installs this tooling automatically.

## Publishing

The site is live at **https://cohan-ui.github.io/dynamoney/**, currently served from the
`gh-pages` branch (a snapshot of `site/` at its root). That branch is **not auto-updated** —
to publish changes either rebuild it (`git subtree split --prefix site -b gh-pages` then
force-push) or, preferably, activate the parked Actions workflow for auto-deploy on push:

```bash
mkdir -p .github/workflows
git mv .github/pages-workflow.yml.disabled .github/workflows/pages.yml
# requires a token/login with the `workflow` scope to push
```

Then set the Pages source to "GitHub Actions" in repo Settings → Pages.

## Caveats

- **Haffer XH fonts are TRIAL cuts** — license before production.
- IBM Plex Mono is self-hosted (OFL, latin subset).
- All figures, deals, rates, and the credit-licence line are plausible **placeholder** content from the prototypes.
