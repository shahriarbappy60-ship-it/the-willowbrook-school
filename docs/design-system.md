# The Willowbrook School — Design System Specification

> Fictional portfolio concept. All names, addresses, copy, and sample data are invented for demonstration.

## 1. Color Tokens (`src/app/globals.css`)

| Token | Hex | Usage | Contrast Verified |
|---|---|---|---|
| `--ivory` | `#F7F5EF` | Primary page canvas | Base |
| `--ivory-warm` | `#FBFAF6` | Quiet elevated surfaces (forms, dialogs) | Base |
| `--ivory-muted` | `#EEEBE2` | Alternating editorial bands | Base |
| `--forest` | `#202C25` | Structural dark bands, primary buttons, headings | 13.8:1 on `#F7F5EF` |
| `--forest-soft` | `#2B3A31` | Dark hover state | 11.4:1 on `#F7F5EF` |
| `--forest-deep` | `#161F1A` | Footer anchor | 15.8:1 on `#F7F5EF` |
| `--terracotta` | `#B96F52` | Graphic accents, hairline rules, large marks | Decorative / large UI |
| `--terracotta-text` | `#964F35` | Accessible text accent & links on ivory | 5.2:1 on `#F7F5EF` (AA) |
| `--sage` | `#D9DFD3` | Quiet tonal secondary bands & borders | Light tint |
| `--charcoal` | `#252525` | Primary body ink | 13.9:1 on `#F7F5EF` |
| `--ink-muted` | `#525954` | Secondary paragraphs | 6.4:1 on `#F7F5EF` (AA) |
| `--ink-subtle` | `#666C67` | Captions, metadata | 4.8:1 on `#F7F5EF` (AA) |
| `--rule` | `#D6D1C6` | 1px hairline dividers | Structural |

## 2. Typography Scale

Loaded via `next/font/google` with `display: "swap"`:
- **Display Serif:** `Newsreader` (optical serif, weights 300–600, upright & italic)
- **Interface & Body Sans:** `Plus Jakarta Sans` (weights 400–700)
- **Bengali Serif:** `Noto Serif Bengali` (weights 400–600, `line-height: 1.65`)
- **Bengali Sans:** `Noto Sans Bengali` (weights 400–600, `line-height: 1.65`)

| Utility | Size | Line Height | Tracking |
|---|---|---|---|
| `.type-hero` | `clamp(2.75rem, 6.2vw, 5.5rem)` | `1.03` | `-0.028em` |
| `.type-display` | `clamp(2.1rem, 4vw, 3.6rem)` | `1.08` | `-0.022em` |
| `.type-h2` | `clamp(1.75rem, 2.8vw, 2.65rem)` | `1.14` | `-0.018em` |
| `.type-h3` | `clamp(1.35rem, 2vw, 1.75rem)` | `1.24` | `-0.012em` |
| `.type-lead` | `clamp(1.05rem, 1.35vw, 1.22rem)` | `1.68` | `-0.005em` |
| `.type-body` | `0.96875rem` (15.5px) | `1.70` | `0` |
| `.type-eyebrow` | `0.71875rem` (11.5px) | `1.20` | `0.16em` uppercase |
| `.type-caption` | `0.8125rem` (13px) | `1.50` | `0` |

## 3. Spacing, Grid & Breakpoints

- Container max width: `1440px`
- Horizontal gutters: `20px` (mobile) → `32px` (`sm`) → `56px` (`lg`)
- 12-column CSS grid for asymmetric editorial compositions (`gap-6 lg:gap-12`)
- Vertical section rhythm: `py-16 lg:py-24` (standard), `py-20 lg:py-32` (major transitions)
- Breakpoints (Tailwind defaults): `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`

## 4. Borders, Radii & Elevation

- **No drop shadows** on cards/panels — hierarchy relies on whitespace, tonal shifts, and `1px` hairline rules.
- **Crisp architectural radii:** `0px` for editorial image frames/sections/dividers, `2px` for buttons, form inputs, and ledger badges.
- **Focus indicators:** `2px solid #964F35` with `3px` offset on light surfaces; `#D9DFD3` on dark forest surfaces.

## 5. Motion Principles

- Primary easing: `[0.22, 1, 0.36, 1]` (calm archival glide)
- Global `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)` safeguard
- `viewport={{ once: true, amount: "some" }}` so tall sections never stall invisible
- Only animate `transform`, `opacity`, and controlled accordion height
