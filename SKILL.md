---
name: jeaa-design
description: Use this skill to generate well-branded interfaces and assets for JEAA, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. JEAA is an Apple-inspired brand with a single chromatic accent (#0078BF), cinematic alternating black / #f5f5f7 sections, SF Pro typography, and pill-shaped CTAs.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Accent:** JEAA Blue `#0078BF` — for interactive elements ONLY. No other chromatic colors.
- **Section backgrounds alternate:** `#000000` (immersive) ↔ `#f5f5f7` (informational). That's the cinematic rhythm.
- **Type:** SF Pro Display at 20px+, SF Pro Text below. Negative letter-spacing at every size.
- **Pill CTAs:** `border-radius: 980px`. Pair: outline "Learn more ›" + filled blue "Apply".
- **Glass nav:** `rgba(0,0,0,0.8)` + `backdrop-filter: saturate(180%) blur(20px)`, 48px tall.
- **Never:** emoji, gradients, textures, extra accent colors, Title Case, exclamation points.

## Files in this skill

- `README.md` — full system (content fundamentals, visual foundations, iconography)
- `colors_and_type.css` — all CSS variables and semantic element styles
- `assets/` — logos (SVG), iconography (SVG)
- `preview/` — per-token preview cards
- `ui_kits/jeaa_website/` — JSX UI kit with Nav, Hero, ContentTile, ComparisonStrip, Footer, Modal, Buttons

To reuse: copy `colors_and_type.css` into the consumer project and link it; copy the JSX files you need and wire them up with React 18 + Babel standalone (see `ui_kits/jeaa_website/index.html` for the exact script tags).
