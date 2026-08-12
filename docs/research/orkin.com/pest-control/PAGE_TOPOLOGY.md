# Orkin.com /pest-control — Page Topology

> Degraded mode (no browser MCP). Source: live HTML + embedded `__NEXT_DATA__`
> (Contentful) pulled via curl. All copy, links, image URLs, and structure are
> the real site values; layout metrics are informed approximations.

Type: `PageLanding`. Reuses the site's global Header / PreFooter / Footer chrome
(built for the homepage). Route added at `src/app/pest-control/page.tsx`.

## Section order (top → bottom)

| # | Contentful type | Component | Theme | Interaction |
|---|-----------------|-----------|-------|-------------|
| — | Header (Global) | `Header` | white | sticky (reused) |
| 0 | `LandingHero` (centered) | `PcHero` | black/image | static, breadcrumb + big title over photo |
| 1 | `ContentBlock` | `PcIntro` | grey | static |
| 2 | `GridSection` (listStyle `pest`, 4-col) | `PcPestGrid` | white | static — 20 pest-treatment link cards |
| 3 | `SectionContentColumns` (image left + text right) | `PcWhatToExpect` | grey | static |
| 4 | `GridSection` "The Orkin Pro Process" (text-only, 3-col) | `PcProcess` | white | static — 5 numbered steps |
| 5 | `SectionOrkinGuarantee` (stats) | `PcGuarantee` | red | static — 3 stat counters + image |
| 6 | `QandAList` (accordion) | `PcFaq` | dark | click-driven accordion |
| — | `GlobalPrefooter` | `PreFooterCTA` | red | static (reused) |
| — | Footer (Global) | `Footer` | ink | static (reused) |

## Content highlights (verbatim)
- Hero: "Home Pest Control" over "Orkin Pro sealing windows" photo.
- Intro: eyebrow "Pest Problem? We Can Help." / "Targeted Treatments for the Most
  Common Household Pests" / "Don't let pests take over your home".
- Pest grid: 20 cards (Ant, Bed Bug, Beetle, Carpenter Ant, Centipede & Millipede,
  Cockroach, Fly, Cricket, Earwig, Flea, Mite, Mosquito, Moth, Rodent, Silverfish,
  Spider, Stinging Pests, Stink Bug, Termite, Tick) — each a white pest illustration
  on a red circle, linking to its treatment page.
- Process: Inspect · Diagnose · Protect · Monitor · Report (each with description).
- Guarantee stats: 125+ Years in Business · 400+ Locations Worldwide · 160 Hours
  of Training.
- FAQ: 5 Q&As (inspection cost, free inspections, pest control cost, dead bugs
  after treatment, bed bug treatment).

## Assets (23 downloaded → public/images/pest-control/)
Hero bg, 20 white pest icons, guarantee pro photo, "what to expect" lifestyle photo.
