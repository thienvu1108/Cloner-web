# Orkin.com — Design Tokens

## Colors (extracted from inline styles / CSS chunks)
| Token | Hex | Usage |
|-------|-----|-------|
| Orkin Red (primary) | `#cc092f` | brand, buttons, links, accents, prefooter band |
| Red dark (hover) | `#aa0021` | button hover |
| Red alt | `#d91f33`, `#cc2031` | gradients / states |
| Ink (text) | `#231f20` (also `#282526`) | headings, body, footer bg |
| Grey section | `#efeff0` | alternating section background |
| Khaki section | `~#f2eee4` | warm section background (theme "khaki") |
| Border | `#bcbec0` / `#d8d6d2` | inputs, dividers |
| White | `#ffffff` | base background, on-red text |

Mapped into `src/app/globals.css` as `--orkin-red`, `--orkin-red-dark`, `--ink`,
`--khaki`, `--grey-section`, plus shadcn tokens (`--primary` = red, etc.).

## Typography
- **Display / headings:** `Tungsten` (Hoefler, commercial) — condensed, heavy,
  frequently uppercase with tight leading. **Substitute:** `Oswald` (Google).
- **Body:** `Founders Grotesk` (Klim, commercial) — neutral grotesque.
  **Substitute:** `Hanken Grotesk` (Google).
- Chakra UI base stack fallback: `-apple-system, BlinkMacSystemFont, Segoe UI…`.
- Headline pattern: `text-transform: uppercase`, `line-height ≈ 0.92`, tight/zero
  tracking → captured in `.headline-display` utility.
- Eyebrows: small, uppercase, letter-spacing ~0.08em, red → `.eyebrow` utility.

## Radii & shapes
- Buttons are **full pills** (`border-radius: 9999px`).
- Cards ~16px radius. Promo container ~16px.

## Notes
- Font families are approximations (originals are licensed). Everything else
  (color, copy, assets) is the real Orkin value.
