# Dynamoney Design System

**Dynamoney** is a leading Australian non-bank lender providing fast, tailored finance for
small and medium-sized enterprises (SMEs) and the brokers who back them. Brand essence:
**Powering Success**. Audiences in priority order: **brokers** (submit & track deals), **SME
borrowers** (discover, apply, manage repayments), then partners and the public.

The visual mandate is deliberately contrarian for a lender: **disciplined neubrutalism** —
raw, structural, unmistakably confident — not the soft, rounded, gradient-washed "friendly
fintech" template. Structurally brutalist, tonally restrained: visible grid, thick ink
borders, hard 0-blur offset shadows, oversized grotesque type, flat colour blocks — held
together by calm white space, perfect alignment, and ONE Electric Blue accent per view.

## Sources

- `dynamoney-design-system/` package (mounted local folder), containing:
  - `design.md` — the authoritative design spec (source of truth for everything here)
  - `brand/Dynamoney_brand_guidelines_Oct_2025.pdf` — full brand guide (reference)
  - `brand/Colour.png` — palette swatches (copied to `assets/brand/Colour.png`)
  - logos, pictograms, Haffer XH + Lora woff2 fonts (copied to `assets/`)
- No Figma or product codebase was provided; product surfaces here are built from the spec's
  component inventory (§7 of design.md), not recreated from live product code.

## Surfaces covered

1. **Marketing site** — products, how-it-works/speed story, broker hub, resources, trust.
2. **Borrower dashboard** — facility summary, balance, next repayment, schedule, transactions.
3. **Broker portal** — deal pipeline (table-first), submit deal, commissions. Most data-dense.

---

## CONTENT FUNDAMENTALS

Personality (Oct 2025 brand guide): **Smart & straight up** · **Confident & decisive** ·
**Dynamic & driven**.

- **No jargon, no waffle.** Say it with impact, then move on. Short declarative sentences.
- **Voice:** first person plural ("we back…"), direct second person ("your business",
  "you're approved"). Plain Australian English, sentence case everywhere — headlines, nav,
  buttons. Mono labels/eyebrows are the only UPPERCASE.
- **Numbers do the talking.** Lead with proof: decision turnaround, max amounts, $ funded,
  rate ranges. Every figure is real-looking, specific, set in mono ("Decision in 4 hrs",
  "Up to $500K", not "fast decisions on big amounts").
- **No emoji. Ever.**
- **Headlines:** confident statements, not questions; one Lora-italic key word at most for
  emphasis ("Finance that *moves* at your speed").
- Example register:
  - ✅ "Apply in minutes. Decision in hours."
  - ✅ "Backing the businesses that back Australia."
  - ✅ "Submit a deal" / "Become accredited" (verbs, direct)
  - ❌ "We're here to help you on your journey! 🚀"
  - ❌ "Innovative solutions for your financing needs"
- Regulated lender: include credit-licence text in footers; never overpromise; status
  language is exact ("Assessing", "Approved", "Settled", "Declined").

---

## VISUAL FOUNDATIONS

**Colour.** Mono base: Navy `#211747` ink on White / Ice `#DCE3EB` paper. **Electric Blue
`#5D40FF` is the single hot accent — one accent moment per view** (mirrors the two-colour
logo: navy structure, one electric spark). Secondary palette (Lilac/Red/Orange/Yellow/Mint/
Blue, each 100–500) is **data/status punctuation only** — flat fills with navy text, never
page chrome. Status: Mint=success, Yellow=warning, Red=error, Blue=info — always paired with
a label/icon, never colour-only. True black reserved for rare max-contrast framing.

**Type.** Haffer XH for the whole hierarchy — set HUGE and SemiBold for display (type is a
graphic element; 120/88/64px display sizes). IBM Plex Mono for **all** figures, IDs, refs,
eyebrows, captions, table headers — uppercase tracked (+0.08em) for labels,
`tabular-nums` and right-aligned for figures (the single most important typographic rule).
Lora Medium Italic: ONE emphasised key word per view, rarely. `font-synthesis: none` is
mandatory (Haffer TRIAL files mis-report weights).

**Backgrounds.** Flat only. White/Ice grounds; navy-inverted bands as accent *events* (stat
bands, footers, CTA panels). **No gradients, no blur, no glass — anywhere** (signed-off
divergence from the brand guide's gradient device; brand assets are flattened before use).
No textures, no patterns — the visible grid (hairline Navy-200 rules) IS the texture.

**Borders & corners.** 2px solid Navy ink is the default structural border on cards, inputs,
buttons, tables, sections — borders are ink, never grey. 3px black for high-drama framing
only. **The single soft corner:** every block-level element rounds its TOP-LEFT corner only
(`border-radius: 12px 0 0 0`) — the system signature, echoing the rounded logo. Tables,
cells, rules: fully sharp.

**Elevation.** Hard offset shadow, 0 blur, one depth: `4px 4px 0 0` ink (accent variant for
accent-framed blocks). A shadow MEANS pressable/liftable — reserve it for interactive or
primary blocks. Most static blocks are flat with a border only.

**Motion.** Fast, mechanical, rare: 80–160ms, linear or sharp ease-out. **Press = translate
+4,+4px into the shadow** (physical key press) — the core interaction signature. Hover =
instant state swap (border→accent, fill invert, shadow appears), never scale/lift/zoom.
Reveals: at most a hard fast fade; usually none. Honour `prefers-reduced-motion`.

**Hover/press states.** Primary button hovers to `--accent-deep` `#4A33CC`; secondary hovers
to navy fill/white label; cards hover by border→accent or shadow-appear; everything presses
into its shadow.

**Layout.** 12-column grid, 1280px max content, 16→32px gutters. The grid may show
(hairline rules) on dashboards and listings. Alignment is non-negotiable — asymmetry is
fine, misalignment never. Section rhythm 96–128px. Product surfaces are the same language
one density step tighter.

**Imagery.** Authentic, warm, candid documentary photos of urban Australian SMEs at work; no
staged stock. Photos sit in hard-bordered frames with a mono caption; optional Navy duotone
for listing thumbnails; permitted hover flourish = duotone→colour (no zoom).

**Accessibility hard rules.** Never navy text on Electric Blue or Electric Blue on navy
(2.85:1 fails) — accent fills are WHITE-labelled only. Electric Blue text fine on white
(5.76:1), large/UI only on Ice. Secondary fills carry navy text. Body ≥17px, mono ≥13px.
Focus: 3px Electric Blue ring, 2px offset, on everything interactive.

---

## ICONOGRAPHY

- **No icon font, no emoji.** The brand has no shipped functional UI icon set yet (flagged in
  design.md §11 for production).
- **Pictograms** (`assets/pictograms/Pictograms*.svg`): supplied fine-line (~1.45px) Navy
  kinetic forms — globes, spirals, starbursts. Use **LARGE** (≥120px) inside bordered frames
  as feature/section graphics. Never as small UI icons — too fine to read at 24px.
- **Functional UI icons:** use **Lucide** (CDN) as the interim set — geometric monoline,
  set `stroke-width: 2` to match the 2px border system, sized 20–24px, Navy ink.
  ⚠️ This is a substitution: design.md calls for a commissioned ~2px icon set or a UI-weight
  pictogram variant. Replace Lucide when that exists.
- **Logos** (`assets/logos/`): `Dynamoney_Logo.svg` (navy wordmark + electric `d`) on
  light grounds; `Dynamoney_Logo_Reversed.svg` (all white) on navy bands. Min 125px wide
  lockup / 20px symbol. Clear space = the height of the "d". Never recolour, outline,
  shadow, rotate, stretch, or place on busy photos.
- **Unicode glyphs** (→ ✓ ×) are acceptable inside mono labels where an arrow/check is
  needed at text scale.

---

## INDEX

```
styles.css                 Global CSS entry — @imports everything below
tokens/
  fonts.css                @font-face (Haffer XH ×4, Lora ×2) + IBM Plex Mono import
  colors.css               Raw ramps + semantic tokens
  typography.css           Families, type scale, tracking
  structure.css            Spacing, grid, radius, borders, shadows, motion
  base.css                 Minimal global resets (font-synthesis, focus, .data)
assets/
  logos/                   Full-colour + reversed lockups (SVG)
  pictograms/              Fine-line kinetic pictograms (large feature use only)
  fonts/                   woff2 binaries (Haffer = TRIAL, license before prod)
  brand/Colour.png         Palette reference
components/
  core/                    Button, Eyebrow, Tag, Badge
  forms/                   Input, Select, Checkbox
  data/                    StatBlock, DataTable
  cards/                   ProductCard, DealCard
  navigation/              SiteHeader, SiteFooter
guidelines/                Foundation specimen cards (Design System tab)
ui_kits/
  marketing/               Marketing-site home page (interactive)
  broker_portal/           Broker deal-pipeline screen (data-dense register)
SKILL.md                   Agent-skill entry point
```

**Caveats:** Haffer files are TRIAL cuts — cannot ship to production. IBM Plex Mono loads
from Google Fonts CDN. Lucide icons are an interim substitution. UI kits are built from
design.md's spec, not recreated from a live product.
