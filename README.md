# JEAA Design System

**Version:** 1.0
**Inspiration:** Apple.com design language, adapted for JEAA

## Overview

JEAA is a brand whose visual language is directly inspired by Apple's web design philosophy — controlled drama, cinematic pacing, and reverent minimalism. Every design choice reflects the principle that the interface should retreat until it becomes invisible, letting the subject (product, service, message) take center stage.

JEAA's singular differentiator from Apple's palette is a dedicated brand accent: **JEAA Blue (#0078BF)**, used exclusively for interactive elements.

## Products Represented

- **JEAA Marketing Website** — the primary surface. Product/service showcase with alternating cinematic light/dark sections, hero modules, content grids, and pill CTAs.

## Sources

This design system was authored from a written specification provided by the user ("jeaa 1.0 apple"). No Figma files, codebases, or production screenshots were provided — the implementation is a faithful interpretation of the specification, cross-referenced against the visual conventions described (Apple.com-style cinematic layouts).

> **Note:** If a production codebase or Figma exists, please attach it so the UI kit can be reconciled against real components.

## Index

- `README.md` — this file (context, content fundamentals, visual foundations, iconography)
- `SKILL.md` — Agent-Skill–compatible entry point
- `colors_and_type.css` — CSS variables for colors, type, spacing, radii, shadows
- `fonts/` — (not included — see Font Substitution note below)
- `assets/` — real JEAA logos (horizontal + vertical, each in blue / white / dark), icons
- `preview/` — design-system preview cards (colors, type, components, etc.)
- `ui_kits/jeaa_website/` — marketing site UI kit with JSX components and an interactive index.html

## Content Fundamentals

JEAA copy follows Apple's voice conventions: **direct, confident, product-first, and declarative**. It is neither casual nor corporate — it lands somewhere in the "premium editorial" register.

### Voice & Tone

- **Declarative over persuasive.** Headlines state facts about the product rather than selling it. "Built for speed." not "Experience incredible speed!"
- **Product-first pronouns.** Copy usually names the product directly or uses "it" — rarely "we", occasionally "you" when describing the user benefit.
- **No second-person marketing cringe.** Avoid "You'll love…", "Imagine being able to…", "Discover your potential." JEAA does not imagine for the reader.
- **Single-concept headlines.** One idea per headline. No sub-clauses, no ampersand lists, no stacked value props.
- **Confident understatement.** Let the product do the talking. "A new standard." is better than "Revolutionary, industry-leading innovation."

### Casing

- **Sentence case everywhere.** Headlines, buttons, navigation, section titles — all sentence case. Never Title Case.
- Product names are the only capitalized exception (e.g. "JEAA Pro", "JEAA Studio").
- Buttons: `Learn more`, `Apply`, `Watch the film` — not `LEARN MORE`.

### Punctuation

- **Periods in headlines are fine, even encouraged.** They add finality and confidence. "Built for what's next."
- **Em dashes — used liberally — for rhythm.** (Spaced em dashes, as shown.)
- **No exclamation points.** Ever.
- Oxford commas: yes.

### Vocabulary

- **Avoid superlatives and adjectives stacked together.** Not "incredibly powerful, amazingly fast, beautifully designed." Pick one.
- **Avoid hype words:** *revolutionary, game-changing, cutting-edge, next-gen, seamless, robust, synergy.*
- **Prefer concrete verbs:** *built, designed, engineered, made.*
- **Numbers are specific.** "Up to 17 hours of battery." not "All-day battery life."

### Emoji & Symbols

- **Emoji: never.** Not in marketing, not in UI, not anywhere. JEAA never uses emoji.
- **Unicode glyphs used sparingly:** `›` (right-pointing angle quote) as a chevron after "Learn more" links. That's essentially it.
- **No icon inflation.** Don't pair every label with an icon. Icons appear when they carry navigation meaning (nav, media controls), not as decoration.

### Example Copy

> **Hero:**
> JEAA Pro. A new standard.
> Built for the work that matters most.
> `[Learn more ›]`  `[Buy]`

> **Feature tile:**
> Designed to adapt.
> A single system that scales from studio to field — without compromise.
> `[Learn more ›]`

> **Nav item:** `Products` · `Support` · `Search` · `Bag`

## Visual Foundations

### Color

The palette is **binary**: black (#000000) and light gray (#f5f5f7) alternate as full-bleed section backgrounds, creating cinematic pacing. The only chromatic color is **JEAA Blue (#0078BF)**, reserved for interactive elements. No gradients. No tints. No secondary brand colors. Text sits as black-on-light-gray (#1d1d1f on #f5f5f7) or white-on-black.

### Typography

- **SF Pro Display** at 20px and above; **SF Pro Text** below 20px. Optical-size boundary is strictly respected.
- **Negative letter-spacing at every size** (-0.28px @ 56px, -0.374px @ 17px, -0.224px @ 14px, -0.12px @ 12px). Never wide-tracked.
- Headlines are tightly compressed (line-height 1.07–1.14); body is open (1.47). The contrast between compression and expansion is intentional.
- Weights: 300–700 available, but 400 and 600 are the working range. 700 appears on bold card titles only.

### Backgrounds

- **Solid colors only.** No gradients, no textures, no noise, no patterns.
- **Alternation is the rhythm.** Section 1 black → Section 2 #f5f5f7 → Section 3 black, etc. Color change = scene change.
- **Full-bleed sections.** Backgrounds always span 100vw. Content sits centered in a ~980px container within.
- **No lifestyle imagery behind text.** Product photography lives *in* its own solid-color section, not *behind* headlines.

### Imagery

- **Products as sculptures.** Product shots on pure black or pure white fields, no context, no lifestyle setting. Studio-lit. Sharp.
- **Subtle natural shadow under products.** A soft, wide shadow (mimicking diffused studio light) beneath product photography only.
- **Lifestyle images are always contained.** When a lifestyle/contextual image appears, it sits inside a 12px-radius rounded container — it never bleeds into typography.
- **Color vibe: neutral, high-fidelity, clean.** No warm filters, no cool filters, no grain. Just well-lit reality.

### Borders

- **Borders are rare.** Cards and containers use background-color contrast and shadow, not borders.
- The main exception is the outline "Learn more" pill: `1px solid #005f99` (light bg) or `1px solid white` (dark bg).
- Filter/search buttons use a near-invisible `3px solid rgba(0,0,0,0.04)` — more of a soft recess than a border.

### Shadows & Elevation

- **One shadow, or none.** The single approved shadow is `rgba(0,0,0,0.22) 3px 5px 30px 0px` — soft, wide, offset, diffused. Used on elevated product cards.
- **Most elements have no shadow.** Elevation is communicated by background color change, not stacking.
- **Glass nav** is the signature elevated surface: `rgba(0,0,0,0.8)` + `backdrop-filter: saturate(180%) blur(20px)`.

### Radii

- 5px (micro tags) · 8px (buttons, cards) · 11px (search) · 12px (lifestyle containers) · **980px (pills — the signature)** · 50% (media controls).
- Never 16px or 20px rectangular radii. The jump from 12px to 980px is intentional — there is no "medium-rounded" state.

### Animation

- **Fades and transforms, never bounces.** Cubic-bezier(0.4, 0, 0.2, 1) is the default easing.
- **Subtle and quick.** 200–300ms for micro-interactions, 400–600ms for section transitions.
- **No parallax, no scroll-jacking** in components (the marketing site may use scroll-triggered reveals, but within discrete sections, not as a continuous effect).
- **Media-control press state:** `scale(0.9)` on active. Applied consistently to circular buttons.

### Hover & Press States

- **Hover on CTAs:** slight brightness shift (the JEAA Blue lightens maybe 5–8%). No scaling, no shadow change.
- **Hover on links:** underline appears. Color does not change.
- **Press/active on light buttons:** background shifts to `#ededf2`.
- **Press on circular media controls:** `scale(0.9)`.
- **Focus (keyboard):** `2px solid #0078BF` outline, always. Never removed.

### Transparency & Blur

- Used **only** for the navigation bar (`rgba(0,0,0,0.8)` + blur). The rest of the system is opaque.
- Dark modal close buttons may hover to `rgba(255,255,255,0.32)` overlay — sparingly.

### Layout Rules

- Max content width ~980px. Hero text blocks often narrower (~700px) for optimal line length.
- **Body text is left-aligned.** Only headlines may be centered, and only in hero modules.
- Full-width section backgrounds with centered content. The viewport itself is the canvas.
- Navigation is fixed/sticky at the top (48px tall) and always uses the glass treatment.

### Cards

- Background: `#f5f5f7` on light sections, `#272729`–`#2a2a2d` on dark sections.
- Radius: 8px standard, 12px for feature panels.
- **No border.** No outline.
- Shadow: either the card shadow (`0.22 × 3px 5px 30px`) for elevated tiles, or none at all.
- Content is centered within cards; image dominates 60–70%.

## Iconography

JEAA follows Apple's restrained approach to iconography:

- **No installed icon font.** The system does not ship an icon library. Icons are used so sparingly that a library is overkill.
- **SVG-only when used.** The few icons in the system are inline SVG, stroked at 1.5–2px with rounded caps and joins, optical size tuned to their context.
- **The chevron `›` is not an SVG** — it's the Unicode character `U+203A SINGLE RIGHT-POINTING ANGLE QUOTATION MARK`, used as the "Learn more ›" trailing glyph. This is a JEAA signature.
- **Media controls** (play, pause, prev, next, close) are the main icon use cases. They sit inside circular buttons with the `rgba(210,210,215,0.64)` scrim background.
- **No emoji, ever.** No flag icons, no decorative emoji, no thumbs-up. The rule is absolute.
- **Substitution for prototyping:** when building quick mocks, [Lucide](https://lucide.dev) via CDN is an acceptable stand-in for media control glyphs (`play`, `pause`, `chevron-left`, `chevron-right`, `x`, `search`). Lucide's 2px stroke-rounded style is the closest CDN match to Apple's SF Symbols aesthetic. **Flag:** this is a prototyping substitution; production should use hand-authored SVG or licensed SF Symbols.

See `assets/icons/` for the bundled SVG set (chevron, play, pause, search, close, menu).

## Font Substitution

**Flag:** SF Pro is Apple's proprietary typeface and is not freely redistributable. This system uses the system font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif`) so that devices with SF Pro installed (macOS, iOS) render natively, and everything else falls back to the closest available sans-serif. For non-Apple environments where a closer match is desired, **Inter** is the recommended substitute (available via Google Fonts). Please advise if you'd like us to swap in a licensed SF Pro binary or commit to Inter as the default.
