# Marketing site UI kit

Interactive recreation of the Dynamoney marketing home page, built from `design.md`
(§7.4 page sections) — no live site code was provided, so this follows the spec's
hero / stats band / products / how-it-works / broker split / CTA panel / footer anatomy.

- `index.html` — the interactive page (Apply CTA opens the application sheet).
- `HomeSections.jsx` — Hero, StatsBand, Products, HowItWorks, AudienceSplit, CtaPanel, ApplyOverlay.

Composes the system components (`SiteHeader`, `SiteFooter`, `Button`, `ProductCard`,
`Input`, `Select`, `Badge`, …) from the compiled bundle. All figures are invented but
plausible — flag before any real use.
