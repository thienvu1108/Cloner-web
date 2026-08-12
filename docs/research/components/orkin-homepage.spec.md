# Orkin Homepage — Component Specs

> One consolidated spec (degraded mode: no `getComputedStyle`/screenshots). Copy,
> links, and assets are the real extracted Orkin values; metrics are informed.

Shared: import `cn` from `@/lib/utils`, icons from `@/components/icons`, content
from `@/lib/content`. Buttons = red pills (`bg-orkin-red`, `rounded-full`,
hover `bg-orkin-red-dark`). Headlines use `.headline-display`; eyebrows `.eyebrow`.

## Header — `src/components/Header.tsx` (client)
Sticky white bar, `z-50`; adds shadow after scrollY>8. Desktop: ink utility bar
+ logo + 6 nav items (Pest Control, Termite Control, Home Services, Pest Library,
Orkin Difference, Join the Orkin Pros) + search + "Get a Free Quote". Mobile:
hamburger → full-screen drawer, body scroll-lock, "Call" pill.

## HeroSection — `src/components/HeroSection.tsx` (client) — TIME-DRIVEN
Full-bleed dark. 3 bg photos cross-fade @5s. Headline "The best in" + rotating
word (`HERO_ROTATING_WORDS`) @2.4s fade. Quote card: zip + "Get a Free Quote".
Clickable slide dots. Assets: hero-termite/rodent/greeting.webp.

## FindBranchSection — `src/components/FindBranchSection.tsx` (client)
Centered. H2 "Find Pest Control Near Me" + paragraph w/ tel:877-819-5061 link +
zip form ("ENTER YOUR ZIP CODE" / Search).

## PromoSection — `src/components/PromoSection.tsx`
Khaki rounded panel, 2-col. "Save $75 on Pest Control and Prevention", code
APPLY75, "Get a Free Quote". Truck image (promo-truck.webp) with **roach overlay**
(promo-roach.png) breaking out top-right — a layered composition.

## AccountSection — `src/components/AccountSection.tsx`
Grey, 2-col. Eyebrow "Orkin My Account" / "Already a Customer?" + 2 CTAs. Right:
paragraph + 6-item feature list (`ACCOUNT_FEATURES`).

## ServicesIntro — `src/components/ServicesIntro.tsx`
Khaki centered. Eyebrow "Our Services" / "Specialized Prevention and Targeted
Plan of Attack" / subhead / paragraph.

## ServicesCarousel — `src/components/ServicesCarousel.tsx` (client)
Khaki. 5 `FEATURED_SERVICES` cards, snap-scroll + prev/next. Card: image (hover
scale) + eyebrow + headline + desc + red arrow CTA.

## GuaranteeSection — `src/components/GuaranteeSection.tsx`
Grey, media-left. Badge (orkin-guarantee.png) + eyebrow "The Orkin Guarantee" /
"We're not happy, until you're happy." + red divider + copy w/ bold "30-day money
back guarantee".

## ReviewsSection — `src/components/ReviewsSection.tsx` (client)
White. Left heading "Why Customers Give Orkin 5 ★s" + CTA + nav arrows; right
snap-scroll of mock 5★ review cards (star row + Google icon + quote + name/loc).

## PestLibrarySection — `src/components/PestLibrarySection.tsx`
Full-bleed bg (pest-library-bg.webp) + dark overlay. "Identify and Protect" /
"Orkin Begins With Science" / "Browse Full Pest Library".

## PreFooterCTA — `src/components/PreFooterCTA.tsx`
Red band. "Get a quote today" / "Eliminate pests and prevent future problems." /
"We are here for you 24 hours a day, 7 days a week." + white phone pill.

## Footer — `src/components/Footer.tsx`
Ink bg. Logo + "THE BEST IN PESTS.™" + phone; 4 nav columns (Services / Pest
Library / Company / Support); 6 social icons; utility row (Terms, Privacy,
Accessibility Statement, Sitemap, Careers) + "© 2026 Orkin LLC".
