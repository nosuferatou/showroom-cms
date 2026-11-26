---
name: Aura Showroom
description: Swiss Editorial Automotive meets Liquid Glassmorphism for curated exotic machinery.
colors:
  crimson: "#E11D2A"
  obsidian: "#0A0A0C"
  editorial: "#F4F4F2"
  charcoal: "#111113"
  slate-muted: "#6E6E73"
  surface-white: "#FFFFFF"
  glass-dark-bg: "rgba(18, 18, 22, 0.52)"
  glass-light-bg: "rgba(255, 255, 255, 0.65)"
  border-glass-dark: "rgba(255, 255, 255, 0.18)"
  border-glass-light: "rgba(255, 255, 255, 0.70)"
typography:
  display:
    fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "var(--font-inter), system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "var(--font-jetbrains-mono), monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.15em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "28px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-glass-dark:
    backgroundColor: "{colors.glass-dark-bg}"
    textColor: "{colors.editorial}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-glass-light:
    backgroundColor: "{colors.glass-light-bg}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  card-glass-dark:
    backgroundColor: "{colors.glass-dark-bg}"
    textColor: "{colors.editorial}"
    rounded: "{rounded.2xl}"
    padding: "32px 32px"
  card-glass-light:
    backgroundColor: "{colors.glass-light-bg}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.2xl}"
    padding: "24px 24px"
  input-field:
    backgroundColor: "rgba(255, 255, 255, 0.05)"
    textColor: "{colors.editorial}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Aura Showroom

## Overview

**Creative North Star: "The Alpine Obsidian Atelier"**

Aura Showroom unites Swiss Editorial Automotive discipline with multi-layered Liquid Glassmorphism. Vehicles are presented not as inventory rows, but as curated mechanical sculpture in an architectural gallery space. Extreme tonal shifts between deep obsidian night and warm gallery daylight create visceral pacing across sections, anchored by razor-sharp Swiss typography and high-specular glass refractivity.

The experience alternates between contemplative luxury and mechanical intensity. The dark environment evokes an exclusive nocturnal hangar with ambient lighting reflections, while the light editorial sections frame technical specifications and provenance with the rigor of an architectural monograph. Generic automotive dealership tropes—cluttered badge matrices, loud pricing ribbons, and saturated neon gradients—are explicitly rejected.

**Key Characteristics:**
- Extreme bi-polar contrast: Nocturnal Obsidian (`#0A0A0C`) against Curated Gallery White (`#F4F4F2`).
- Layered liquid glass optics with physical specular borders and high-blur backdrops.
- Asymmetrical editorial typography with compact line heights and expanded technical monospaces.
- Punctual high-energy crimson accents reserved strictly for focal conversions and status pulses.
- Organic continuous motion driven by custom cubic-bezier curves and smooth scroll choreography.

## Colors

High-contrast editorial palette alternating between light-absorbing obsidian depths and tactile gallery parchment, ignited by performance crimson.

### Primary
- **Performance Crimson** (`#E11D2A`): Primary conversion triggers, live status indicators, hover highlights, and active navigation indicators. High visual energy reserved strictly for focal actions.

### Neutral
- **Obsidian Dark** (`#0A0A0C`): Canvas background for hero, navigation, and consultation spaces. Absorbs ambient light and provides high-contrast depth for glass layers.
- **Editorial Off-White** (`#F4F4F2`): Canvas background for catalog and automotive journalism sections. Warm paper feel that emphasizes vehicle silhouettes and spec typography.
- **Pure Surface White** (`#FFFFFF`): Light cards, button fills, and high-intensity specular highlights.
- **Charcoal Ink** (`#111113`): High-contrast typographic headlines and body copy across light editorial sections.
- **Muted Slate** (`#6E6E73`): Secondary editorial prose, metadata labels, borders, and muted icons.
- **Liquid Glass Dark** (`rgba(18, 18, 22, 0.52)`): Dark glass surface fill paired with blur and saturation.
- **Liquid Glass Light** (`rgba(255, 255, 255, 0.65)`): Light frosted surface fill paired with high specular reflection.
- **Specular Border Dark** (`rgba(255, 255, 255, 0.18)`): Precision top and perimeter rim for dark glass components.
- **Specular Border Light** (`rgba(255, 255, 255, 0.70)`): Crisp white edge highlight for light glass containers.

### Named Rules
**The Rarity of Crimson Rule.** Performance Crimson is strictly limited to ≤5% of screen area at any given instant. Its visual punch stems exclusively from isolation against monochrome backgrounds.

**The Surface Polarity Rule.** Obsidian and Editorial Off-White never blend into mid-tone grays. Sections transition between pure dark and pure light to preserve crisp architectural boundaries.

## Typography

**Display Font:** Plus Jakarta Sans (with system-ui, sans-serif)
**Body Font:** Inter (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with monospace)

**Character:** Technical European precision meeting haute-couture editorial. Tight geometric letterforms for impactful headlines balanced by hyper-legible body copy and calibration-grade mono numbers.

### Hierarchy
- **Display** (Bold 700, 3.5rem–4.5rem, line-height 1.05, tracking -0.03em): Primary hero statements and section marquee titles.
- **Headline** (SemiBold 600, 2rem–2.75rem, line-height 1.15, tracking -0.02em): Section headers, consultation titles, and major vehicle names.
- **Title** (SemiBold 600, 1.25rem–1.5rem, line-height 1.3, tracking -0.01em): Card titles, modal headers, and vehicle names in catalog cards.
- **Body** (Regular 400 & Medium 500, 0.9375rem–1rem, line-height 1.6): Editorial descriptions, vehicle narrative, and form input labels. Line lengths strictly constrained to 55–70ch.
- **Label** (Medium 500, 0.6875rem–0.75rem, line-height 1.4, tracking 0.15em–0.2em uppercase): Numeric section indices (`01 / SHOWROOM`), horsepower/mileage telemetry, badges, and metadata tags.

### Named Rules
**The Telemetry Rule.** All quantitative metrics (HP, CC, km, year, price, section numbers) must render in JetBrains Mono. Numbers are telemetry, not prose.

**The Tight-Display Rule.** Headings in Plus Jakarta Sans must use negative tracking (`-0.02em` to `-0.03em`) and line-heights ≤ 1.15 to maintain dense editorial gravity.

## Layout

A 12-column grid system bounded at `max-w-7xl` (1280px) with generous fluid gutter spacing (24px mobile up to 64px desktop). Layout embraces asymmetrical pacing: wide-bleed hero visual spaces alternate with structured 3-column editorial news cards and horizontal swipe-driven catalog stages.

Vertical rhythm follows an expanded 8-point spatial cadence (`spacing.xs` to `spacing.3xl`). Section containers maintain breathing room with `py-24` (96px) to `py-32` (128px) margins, ensuring each exhibit feels monumental. Fluid responsive collapse transitions gracefully from multi-column grids on desktop to single-column swipe decks on mobile viewport boundaries (`< 768px`).

## Elevation & Depth

Surfaces achieve physical elevation not through flat drop shadows, but through refractive Liquid Glassmorphism and directional specular sheen. Depth is rendered via layered translucency, ambient dark occlusions, and crisp top-lit rim highlights.

### Shadow Vocabulary
- **Liquid Glass Dark** (`box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.25)`): Primary floating dark card elevation, combining ambient blur with top-rim light reflection.
- **Liquid Glass Light** (`box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.80)`): Frosted white card elevation providing crisp separation against light parchment.
- **Liquid Glass Pill** (`box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.15), inset 0 1px 1px 0 rgba(255, 255, 255, 0.35)`): Floating navigational pills and secondary control chips.
- **Crimson Glow** (`box-shadow: 0 8px 24px rgba(225, 29, 42, 0.35)`): Primary action button elevation, intensifying to `0 12px 32px rgba(225, 29, 42, 0.50)` on hover.

### Named Rules
**The Specular Rim Rule.** Every glass card must feature a 1px specular top highlight gradient (`via-white/40` on dark, `via-white/90` on light). Glass without a specular edge looks dirty, not refractive.

**The Dual-Filter Rule.** Backdrop blur (`blur(20px)`) must always pair with color saturation (`saturate(180%)`) to prevent murky desaturation behind glass panes.

## Shapes

Curvature follows an architectural pill-and-capsule philosophy:
- **Buttons and Badges:** Pure capsule geometry (`rounded-full` / `9999px`) creating aerodynamic tactile tokens.
- **Interactive Cards:** Generous organic curvature (`rounded-2xl` 24px to `rounded-3xl` 28px) creating a pebble-like hand feel.
- **Form Controls:** Modern compact curvature (`rounded-xl` 12px) balancing structural form stability with softened corners.

Borders are razor-thin (1px), semi-translucent, and serve as physical light-catching bevels rather than structural dividing lines.

## Components

### Buttons
- **Shape:** Full capsule (`rounded-full`, 9999px)
- **Primary:** Crimson fill (`#E11D2A`), white text, crimson shadow (`0 8px 24px rgba(225,29,42,0.35)`), padding `12px 24px`. Features an internal specular border and dynamic diagonal shimmer sweep on hover.
- **Glass Dark:** Translucent dark pill (`liquid-glass-pill`), `#F4F4F2` text, hover transition to `bg-white/10`.
- **Glass Light:** Translucent white capsule (`bg-white/70`), `#111113` text, backdrop blur with specular border.
- **Hover / Focus:** Scale lift (`scale: 1.02`), tap dampening (`scale: 0.98`), spring transition `[0.22, 1, 0.36, 1]`.

### Chips
- **Style:** Compact capsule badges (`rounded-full`, `px-3 py-1`, text `11px` in JetBrains Mono).
- **Dark Metric:** `bg-black/60` backdrop blur, 1px white/20 border, white text with colored status dot.
- **Light Metric:** `bg-white/90` backdrop blur, 1px white/40 border, charcoal ink text.

### Cards / Containers
- **Corner Style:** Rounded 24px (`rounded-3xl`)
- **Background:** `liquid-glass-dark` on dark sections; `liquid-glass-light` or `bg-white/80` on light sections.
- **Shadow Strategy:** Multi-layered ambient occlusion with `inset 0 1px 0 0` top highlight.
- **Hover Lift:** Smooth vertical translation `translateY(-4px)` with 300ms cubic bezier easing.

### Inputs / Fields
- **Style:** Minimal glass stroke, `bg-white/5`, border `border-white/15`, text `text-[#F4F4F2]`, placeholder `#6E6E73`, radius `12px` (`rounded-xl`), padding `12px 16px`.
- **Focus:** Border shift to `#E11D2A`, single-pixel crimson focus ring (`ring-1 ring-[#E11D2A]`), outline none.
- **Error:** Accent Crimson text message in JetBrains Mono with field border alert.

### Navigation
- **Style:** Sticky header with `liquid-glass-pill` floating tab bar.
- **Active State:** Fluid animated pill indicator using Framer Motion `layoutId="activeNavPill"`.
- **Scrolled Transition:** Transitions seamlessly from transparent to `bg-[#0A0A0C]/70` with `backdrop-blur-xl`.

## Do's and Don'ts

### Do:
- **Do** maintain extreme section-level contrast between Obsidian Dark (`#0A0A0C`) and Editorial Off-White (`#F4F4F2`).
- **Do** format technical numbers, units (HP, CC, Km/h), and section numbers in JetBrains Mono.
- **Do** include specular rim highlights (`inset 0 1px 0 0 rgba(255,255,255,0.25+)`) on all glass cards.
- **Do** reserve Performance Crimson (`#E11D2A`) for primary calls to action, badges, and focus states.
- **Do** use custom cubic-bezier timing `[0.22, 1, 0.36, 1]` for all transitions and card interactions.

### Don't:
- **Don't** use muddy middle-gray backgrounds; never dilute the black-and-white editorial contrast.
- **Don't** use flat opaque card containers without glassmorphism blur and rim illumination.
- **Don't** apply Performance Crimson to large background fills or decorative headers.
- **Don't** introduce generic icon library buttons without capsule padding and specular bevels.
- **Don't** render automotive telemetry in proportional body typefaces.
