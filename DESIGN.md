---
name: "Tiara Herlambang — Interior Architecture Portfolio"
description: "Warm architectural editorial design system grounded in limestone, timber, and natural daylight."
colors:
  warm-limestone: "#F6F3EE"
  soft-travertine: "#EDE8E0"
  charcoal-ink: "#1C1A17"
  muted-umber: "#635D55"
  stone-hairline: "#D9D2C7"
  burnished-teak: "#8F5E38"
  teak-deep: "#6E4628"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  spec-label:
    fontFamily: "Fragment Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  frame: "2px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  xxl: "144px"
components:
  button-primary:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.warm-limestone}"
    typography: "{typography.spec-label}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.burnished-teak}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.charcoal-ink}"
    typography: "{typography.spec-label}"
    rounded: "{rounded.none}"
    padding: "13px 26px"
  spec-strip:
    backgroundColor: "{colors.soft-travertine}"
    textColor: "{colors.muted-umber}"
    typography: "{typography.spec-label}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
---

# Design System: Tiara Herlambang Portfolio

## Overview

**Creative North Star: "The Architectural Monograph"**

Designed like a linen-bound architectural monograph—calm, unhurried, and physically grounded in the materials of Tiara's interior work: warm teak and oak millwork, woven *anyaman* rattan, limestone plaster, and crisp dark bronze reveals. Full-bleed interior photography and spatial drawings carry the visual authority, while typography and 1px stone hairline rules organize each project into a quiet, scannable plate.

Every surface stays achromatic and warm so the color inside Tiara's 3D renders—sunlit wood grain, terracotta textiles, shoji daylight, and stone—remains the focal point. Interface chrome recedes to single-pixel rules and disciplined tabular metadata.

**Key Characteristics:**
- Full-bleed 16:9 and 3:2 architectural photography with zero decorative card chrome.
- High-contrast `Instrument Serif` display titles paired with `Hanken Grotesk` editorial prose and `Fragment Mono` spatial specs (`sqm`, `year`, `location`, `attribution`).
- Flat tonal layering between Warm Limestone (`#F6F3EE`) and Soft Travertine (`#EDE8E0`) rather than drop shadows or floating cards.
- Explicit, understated attribution and NDA labels integrated directly into project spec strips.

## Colors

Warm stone neutrals form the architectural paper ground, paired with deep charcoal ink and a single restrained teak accent drawn from Tiara's residential and hospitality timberwork.

### Primary & Accent
- **Burnished Teak** (`#8F5E38`): Primary interactive accent for active links, hover states, and editorial index markers.
- **Teak Deep** (`#6E4628`): Pressed or high-emphasis accent state maintaining WCAG AA contrast against light stone surfaces.

### Neutral
- **Warm Limestone** (`#F6F3EE`): Primary page canvas across all routes.
- **Soft Travertine** (`#EDE8E0`): Secondary surface for spec strips, alternating editorial bands, and image placeholders while loading.
- **Charcoal Ink** (`#1C1A17`): Primary headings, body copy, and high-contrast primary actions (never pure `#000000`).
- **Muted Umber** (`#635D55`): Captions, metadata values, secondary navigation, and attribution notes.
- **Stone Hairline** (`#D9D2C7`): 1px structural dividers, table rules, and image plate borders.

### Named Rules
**The Quiet Paper Rule.** Text fields remain strictly neutral (`#1C1A17` and `#635D55` on `#F6F3EE`); color lives inside the interior photography and the single `#8F5E38` teak accent.

**The No-Pure-Black Rule.** Never use `#000000` or `#FFFFFF`; all darks carry warm charcoal undertones (`#1C1A17`) and all lights carry warm limestone warmth (`#F6F3EE`).

## Typography

**Display / Body / Spec-Mono Fonts:** `Instrument Serif` for architectural titles and editorial statements; `Hanken Grotesk` for readable case-study prose and navigation; `Fragment Mono` for spatial specifications, coordinates, and attribution tags.

### Hierarchy
- **Display** (`400`, `72px` / `4.5rem` desktop scaling to `44px` mobile, `1.02` line-height, `-0.02em` tracking): Hero statement and case-study project titles only.
- **Headline** (`400`, `40px` / `2.5rem`, `1.1` line-height, `-0.015em` tracking): Section openers and featured project titles.
- **Title** (`500`, `20px` / `1.25rem`, `1.35` line-height, `-0.01em` tracking): Room-zone subheadings (`Living Room`, `Master Bedroom`, `Showroom`) and index rows.
- **Body** (`400`, `16px` / `1rem`, `1.65` line-height, `62ch` max measure): Project concept narratives, site briefs, and designer biography.
- **Spec Label** (`400`, `12px` / `0.75rem`, `1.4` line-height, `0.06em` tracking, uppercase): Spatial metadata (`150 SQM`, `2023`, `SOUTH TANGERANG`), plate numbers (`01`–`13`), and attribution tags.

## Layout

- **Grid & Container:** 12-column editorial grid with `1360px` max content width, `24px` gutter on desktop, and generous outer margins (`24px` mobile, `48px` tablet, `64px` desktop). Full-bleed hero and gallery plates break out to `100vw` or full container width without rounded clipping.
- **Vertical Rhythm:** Generous architectural whitespace separates chapters (`96px` to `144px` between major sections; `48px` between project plates). Headings always have more breathing room above than below.
- **Breakpoints:** Mobile `< 640px` (single column, stacked spec strips), Tablet `768px` (6-column editorial split), Desktop `>= 1024px` (12-column asymmetric monograph layout).

## Elevation & Depth

**Flat Tonal Layering.** Zero drop shadows (`box-shadow: none`) across cards, navigation, and image frames. Depth is established solely through:
1. Tonal surface shifts (`#F6F3EE` canvas to `#EDE8E0` spec bands).
2. Crisp `1px solid #D9D2C7` hairline rules.
3. Scale contrast between full-bleed architectural renders and compact tabular typography.

## Shapes

- **Sharp Architectural Frames:** `0px` default border radius for buttons, spec strips, and editorial dividers; maximum `2px` (`--radius-frame`) for subtle photographic plates where needed.
- **Hairline Precision:** `1px solid #D9D2C7` dividers separate project index rows, metadata cells, and footer bands—inspired by architectural title blocks and elevation sheets.

## Components

- **Navigation Header:** Minimal single-row bar on Warm Limestone (`#F6F3EE`) with a `1px` bottom Stone Hairline (`#D9D2C7`). Left: wordmark (`Tiara Herlambang`). Right: `Work`, `About`, `Contact` in `Hanken Grotesk` (`14px`) with active Burnished Teak underline. No search bars, no login buttons, no clutter.
- **Monograph Project Plate (Card):** Unboxed full-bleed `16:9` or `3:2` render image (`0px`–`2px` radius) with subtle scale-only hover (`scale(1.015)` over `500ms cubic-bezier(0.22, 1, 0.36, 1)`), followed below by a `1px` top hairline, plate index (`01`), `Instrument Serif` project title, and a single-line `Fragment Mono` metadata strip (`Category · Affiliation · Year · Area`).
- **Spatial Spec Strip:** Full-width Soft Travertine (`#EDE8E0`) band bounded by `1px` Stone Hairline rules, arranged as a clean 4-to-5 column key-value grid (`Type`, `Location`, `Area`, `Year / Status`, `Attribution`) for instant studio-director scanning.
- **Attribution & NDA Note:** Quiet `1px` Stone Hairline bordered callout or inline mono line (`Designed during internship at Bobos Design` / `Conceptual Studio Project`)—never a brightly colored pill badge.
- **Buttons & Text Links:** Sharp rectangular (`0px` radius) Charcoal Ink (`#1C1A17`) primary button transitioning to Burnished Teak (`#8F5E38`) on hover, or hairline-outlined secondary action (`1px solid #1C1A17`). Focus rings use `2px solid #8F5E38` with `3px` offset.

## Do's and Don'ts

### Do:
- **Do** let full-bleed architectural renders and floorplans lead every project page.
- **Do** keep generous Warm Limestone (`#F6F3EE`) negative space around serif headlines and case-study copy (`max-width: 62ch`).
- **Do** display honest project attribution (`University Studio`, `Internship — Bobos Design`, `Freelance`, `Competition`) in `Fragment Mono` on every project.
- **Do** use subtle, architectural transitions (`opacity` and restrained `transform` at `400ms–600ms`) that respect `prefers-reduced-motion`.

### Don't:
- **Don't** use purple, blue, or neon gradients, glowing borders, or glassmorphism (`backdrop-filter: blur`) cards.
- **Don't** spam rounded pill badges for software tags, categories, or status labels—use clean `Fragment Mono` lists separated by middots (`·`) or `1px` rules.
- **Don't** add bouncing animations, floating 3D blobs, or kinetic scroll gimmicks.
- **Don't** invent or render fake testimonial carousels, fabricated client quotes, or unverified Dekoruma claims.
- **Don't** fall back to generic SaaS split-hero + 3-column feature-card templates.
