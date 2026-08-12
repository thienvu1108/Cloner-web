# Orkin.com — Behaviors

> Derived from `__NEXT_DATA__` config + shipped JS/CSS + knowledge of the live
> site. In degraded mode (no browser MCP) exact scroll thresholds and easing
> curves could not be measured; values below are faithful reconstructions.

## Header
- **Sticky** at top, white. Gains a soft drop-shadow once the page scrolls
  (~>8px). Implemented with a scroll listener toggling
  `shadow-[0_2px_12px_rgba(0,0,0,0.10)]`.
- Desktop: black utility bar (Find My Branch / Contact Us / My Account / phone)
  above the main bar. Main bar: logo · primary nav · search · red "Get a Free
  Quote" pill.
- Mobile (<1024px): utility bar hidden, nav collapses to a hamburger that opens
  a full-screen drawer; body scroll locked while open. A red "Call" pill shows.

## Hero (`HomeHero`) — TIME-DRIVEN
- `slideDuration: 5000` in CMS. Two independent timers:
  - Rotating headline word cycles the `headline4List`
    (`Pests.™ → Termites. → Ants. → Mosquitoes. → Cockroaches. → Bed Bugs. →
    Flies. → Rodents.`) — implemented at 2.4s with a fade.
  - Background image carousel of 3 photos cross-fades every 5s (1s fade).
- Quote card: zip input + "Get a Free Quote" (non-functional in clone, mock).
- Slide-indicator dots (clickable).

## Featured services (`Carousel`, `stackSlidesOnMobile: true`)
- 5 `FeaturedPest` cards. Horizontal snap-scroll track with prev/next controls;
  cards stack/scroll on mobile. Card hover: image scales, shadow lifts.

## Reviews (`Carousel` → `SectionBirdeyeReview`)
- Live site pulls real 5★ Google reviews via Birdeye API. Not available in
  degraded mode → **mock 5★ reviews** used, same card/carousel pattern.
- Sticky-ish left heading column + scrolling review cards on desktop.

## Global
- Native smooth scrolling (`scroll-behavior: smooth`). No Lenis/Locomotive class
  detected in markup.
- Buttons: color transition on hover (`transition-colors`).
- Fade-up entrance keyframes available (`.animate-fade-up`) for optional use.

## Known un-reproducible behaviors (degraded mode)
- Exact scroll thresholds / IntersectionObserver ratios.
- Mega-menu dropdown contents (only top-level nav labels were in the payload).
- Live Birdeye review data.
