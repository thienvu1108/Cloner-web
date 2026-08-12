# Orkin.com — Tech Stack Analysis

| Aspect | Orkin.com (original) | This clone |
|--------|----------------------|------------|
| Framework | Next.js (Pages Router, SSG — `__NEXT_DATA__`, `__N_SSG`) | Next.js 16 (App Router, React 19) |
| CMS | Contentful (`images.ctfassets.net`, GraphQL content model) | Static content in `src/lib/content.ts` |
| UI system | Chakra UI (Emotion CSS-in-JS; `--chakra-*` vars) | Tailwind CSS v4 + shadcn primitives |
| Fonts | Tungsten (display), Founders Grotesk (body) — self-hosted, licensed | Oswald + Hanken Grotesk via `next/font/google` |
| Icons | Inline SVG / custom | Hand-authored SVGs in `src/components/icons.tsx` |
| Images | Contentful image CDN (webp/format params) | Downloaded to `public/images`, served via `next/image` |
| Carousels | `slick` slider (font-family `slick` seen in CSS) | Native CSS snap-scroll + JS scrollBy |
| Reviews | Birdeye API (live Google reviews) | Mock 5★ reviews |
| Smooth scroll | Native (no Lenis/Locomotive detected) | Native `scroll-behavior: smooth` |

## Assets pulled (14 Contentful images + 4 favicons)
See `assets.txt`. Downloaded via `scripts/download-assets.mjs`.

## Data provenance
`next_data.json`, `sections.json`, `hero.json`, `global.json`, `navfooter.json`
in this folder are the verbatim extracted Contentful payloads used to build the
clone. `orkin.css` is the concatenation of the site's shipped CSS chunks.
