# Dynamoney — static site implementation

Self-contained static HTML/CSS/vanilla-JS implementation of the surfaces designed in
`../project/` (Claude Design handoff). No build step, no frameworks, no CDN dependencies —
open the pages directly or serve the folder with any static file server.

```
index.html         Marketing home — hero, stats band, products, how-it-works,
                   broker/borrower split, CTA, footer, apply-overlay flow
portal.html        Broker portal — deal pipeline (filterable, row → detail aside),
                   submit-deal flow, commissions
design-system.html Design-system docs — colour palettes, type scale, spacing,
                   corners/borders, elevation, motion, live component gallery
styles.css        Global entry point (@imports only)
styles/           Tokens (fonts, colors, typography, structure, base) +
                  component styles + per-page styles
js/               marketing.js (apply overlay), portal.js (portal app state)
assets/           Logos (SVG) and webfonts (woff2)
```

## Caveats

- **Haffer XH files are TRIAL cuts** — license the real webfonts before production.
- **IBM Plex Mono** is self-hosted (OFL, latin subset only, v20 from Google Fonts).
- All figures, deals, rates and the credit-licence line are **invented-but-plausible
  placeholder content** carried over from the design prototypes.
