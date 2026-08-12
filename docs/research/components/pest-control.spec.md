# Orkin /pest-control — Component Specs

> Degraded mode (no `getComputedStyle`/screenshots). Copy, links, assets are the
> real extracted values (`docs/research/orkin.com/pest-control/extracted.json`);
> metrics are informed. Shared imports: `@/components/icons`, `@/lib/utils`,
> content from `@/lib/pest-control-content`. Reuses Header/PreFooterCTA/Footer.

## PcHero — `src/components/PcHero.tsx`
Full-bleed dark photo (hero-bg.webp) + black overlay. Breadcrumb "Home / Pest
Control" + centered display H1 "Home Pest Control". Static.

## PcIntro — `src/components/PcIntro.tsx`
Grey, centered. Eyebrow "Pest Problem? We Can Help." / H2 "Targeted Treatments
for the Most Common Household Pests" / H3 "Don't let pests take over your home" +
paragraph. Static.

## PcPestGrid — `src/components/PcPestGrid.tsx`
White. 2/3/4-col responsive grid of 20 `PC_PESTS` link cards. Each: white pest
PNG on a red circle + label + arrow; hover = red border + shadow + red arrow.
Static.

## PcWhatToExpect — `src/components/PcWhatToExpect.tsx`
Grey, 2-col: lifestyle image left, text right (eyebrow "Orkin Experience" / "What
To Expect From Orkin Pest Control" + paragraph + "Get a Free Quote"). Static.

## PcProcess — `src/components/PcProcess.tsx`
White. Eyebrow + H2 "The Orkin Pro Process" + 3-col grid of 5 `PC_STEPS`, each a
red-top-border card: ghost number (01–05) + title + description. Static.

## PcGuarantee — `src/components/PcGuarantee.tsx`
Red band, 2-col. Eyebrow "The Orkin Guarantee" / H2 "Your Satisfaction Guaranteed
— or Your Money Back" + desc + 3 stat counters (125+ / 400+ / 160) + white pill
CTA; pro photo on the right. Static.

## PcFaq — `src/components/PcFaq.tsx` (client) — CLICK-DRIVEN
Dark (ink). H2 "Frequently Asked Questions" + 5-item accordion (`PC_FAQS`). One
open at a time (first open by default); chevron rotates, answer grid-rows height
transition. `whitespace-pre-line` preserves paragraph breaks.
