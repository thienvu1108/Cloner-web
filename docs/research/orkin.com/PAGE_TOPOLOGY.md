# Orkin.com Homepage — Page Topology

> Extraction mode: **degraded (no browser MCP)**. Source of truth was the live
> HTML + the embedded `__NEXT_DATA__` (Contentful) blob + shipped CSS chunks,
> pulled via `curl`. No screenshots / `getComputedStyle` were available, so
> layout metrics are informed approximations, but **all text, links, image URLs,
> and content structure are the real values from the site**.

Target resolves to `https://www.orkin.com` (301 from apex). Single scrolling
document, sticky white header overlaying flow content.

## Section order (top → bottom)

| # | Contentful type        | Component            | Theme  | Interaction model |
|---|------------------------|----------------------|--------|-------------------|
| — | Header (Global)        | `Header`             | white  | sticky + scroll-shadow; mobile drawer |
| 0 | `HomeHero`             | `HeroSection`        | dark   | time-driven (rotating words + bg carousel) |
| 1 | `SectionFindBranch`    | `FindBranchSection`  | white  | static + zip form |
| 2 | `Promo`                | `PromoSection`       | khaki  | static (roach overlay image) |
| 3 | `SectionContentColumns`| `AccountSection`     | grey   | static, 2-col |
| 4 | `CenteredText`         | `ServicesIntro`      | khaki  | static |
| 5 | `Carousel`(FeaturedPest×5)| `ServicesCarousel`| khaki  | horizontal scroll carousel |
| 6 | `TextAndMedia`         | `GuaranteeSection`   | grey   | static, media-left |
| 7 | `Carousel`(BirdeyeReview)| `ReviewsSection`   | white  | horizontal scroll carousel |
| 8 | `CenteredText`+bgImage | `PestLibrarySection` | image  | static, full-bleed bg |
| — | `GlobalPrefooter`      | `PreFooterCTA`       | red    | static |
| — | Footer (Global)        | `Footer`             | ink    | static |

## Layout
- Content max-width ≈ **1280px**, centered, `px-4 / sm:px-6`.
- Header sticky at `top:0`, `z-50`, white; gains shadow after ~8px scroll.
- Hero is full-bleed dark; every other section alternates white / grey / khaki.
- No nested scroll containers; native page scroll (smooth-scroll CSS added).

## Dependencies
- `Header` overlays all content (sticky). No other overlays.
- `ServicesIntro` (khaki) flows directly into `ServicesCarousel` (khaki) as one
  visual "Our Services" block.
