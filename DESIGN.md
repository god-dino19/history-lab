---
name: History Lab â€¢ GDPT 2018
colors:
  surface: '#fff8f5'
  surface-dim: '#e0d8d5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2ee'
  surface-container: '#f4ece8'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e9e1dd'
  on-surface: '#1e1b19'
  on-surface-variant: '#59413e'
  inverse-surface: '#33302d'
  inverse-on-surface: '#f7efeb'
  outline: '#8d706d'
  outline-variant: '#e1bfbb'
  surface-tint: '#b02d29'
  primary: '#760009'
  on-primary: '#ffffff'
  primary-container: '#991b1b'
  on-primary-container: '#ffaaa1'
  inverse-primary: '#ffb4ac'
  secondary: '#9b4500'
  on-secondary: '#ffffff'
  secondary-container: '#fd8a42'
  on-secondary-container: '#682c00'
  tertiary: '#003a5c'
  on-tertiary: '#ffffff'
  tertiary-container: '#00527f'
  on-tertiary-container: '#8cc5f8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ac'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#8e1214'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb68e'
  on-secondary-fixed: '#331200'
  on-secondary-fixed-variant: '#763300'
  tertiary-fixed: '#cde5ff'
  tertiary-fixed-dim: '#94ccff'
  on-tertiary-fixed: '#001d32'
  on-tertiary-fixed-variant: '#004b74'
  background: '#fff8f5'
  on-background: '#1e1b19'
  surface-variant: '#e9e1dd'
typography:
  headline-xl:
    fontFamily: Lora
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Lora
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Lora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Lora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Lora
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Lora
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies an **Archival Editorial & Modern Museum Lab** aesthetic tailored for Vietnamese high school history students and academic competition candidates. It balances the quiet authority of a curated museum archive with the precision of a modern study laboratory.

- **Brand Personality:** Scholarly, focused, tactile, and rigorous. It treats historical study as an act of careful curation rather than passive memorization.
- **Target Audience:** Vietnamese high school students (Grades 10â€“12) preparing for national history exams and competitions under the GDPT 2018 curriculum, alongside educators who value clarity and structured analytical frameworks.
- **Emotional Response:** Calm concentration, intellectual confidence, and a sense of timeless academic craft.
- **Design Style:** A synthesis of **Minimalism** and **Editorial Print**â€”characterized by generous whitespace, crisp 1px hairline ink borders, warm archival paper tones, and disciplined typographic hierarchy that eliminates visual clutter.

## Colors

The palette is anchored in warm, low-glare archival paper tones designed for extended reading and analytical writing sessions.

- **Canvas & Surfaces:**
  - **Background:** Warm archival paper (`#FAF7F2`) serves as the primary canvas, reducing eye strain compared to stark digital white.
  - **Surface / Cards:** Crisp ivory (`#FFFFFF`) elevates primary study cards, exam modules, and active workspaces against the warm paper backdrop.
  - **Hairline Borders:** Ink-inspired hairline borders (`#E2D9C8`, 1px solid) define structure and separation without heavy visual weight.
- **Typography & Ink:**
  - **Primary Text:** Deep charcoal (`#1C1917`) provides high-contrast legibility for long-form historical texts and questions.
  - **Secondary Text:** Muted stone (`#57534E`) is reserved for metadata, captions, timestamps, and supporting hints.
- **Accents:**
  - **Primary Accent (Signature Crimson `#991B1B`):** Used purposefully for active navigation states, primary call-to-action buttons, academic markers, and the square seal logo.
  - **Secondary Accent (Antique Bronze/Gold):** Paired as a soft pill highlight (`#FEF3C7` background with `#B45309` text) to call out *barem* keyword counts, difficulty levels, and curriculum tags.

## Typography

The typographic system pairs literary authority with crisp Vietnamese legibility and technical precision.

- **Editorial Headings (`Lora`):** Used for page titles, historical era headers, and essay prompts. Its calligraphic serif details evoke printed archival monographs.
- **Body & UI Copy (`Be Vietnam Pro`):** Chosen specifically for its balanced diacritic rendering in Vietnamese, ensuring effortless scanning across dense study notes, multiple-choice options, and UI controls.
- **Technical & Archival Data (`JetBrains Mono`):** Applied to year codes (e.g., `1945â€“1975`), progress counters (`12/40`), and *barem* scoring metrics (`+0.25Ä‘`) to create clear visual separation between narrative text and quantitative data.
- **Responsive Scaling:** Display headlines larger than `32px` scale down to mobile-optimized variants (`headline-xl-mobile`, `headline-lg-mobile`) on viewports below `768px` to preserve reading rhythm.

## Layout & Spacing

This design system uses a **12-column fluid grid** with generous outer margins and disciplined internal padding to mirror the breathing room of a museum exhibition catalog.

- **Desktop (`â‰¥ 1024px`):** 12-column grid with `1.5rem` (24px) gutters and `2rem` (32px) minimum outer margins, constrained to a comfortable reading max-width (`1280px`) centered on the warm archival canvas.
- **Tablet (`768px â€“ 1023px`):** 8-column grid with `1.25rem` (20px) gutters. Multi-column study dashboards collapse from 3-column to 2-column arrangements.
- **Mobile (`< 768px`):** 4-column grid with `1rem` (16px) gutters and `1rem` outer margins. Sidebars and *barem* reference panels stack vertically below the primary workspace.
- **Rhythm:** Use `space-md` (`1rem`) as the baseline for card padding and form gaps, and `space-xl` (`2.5rem`) to separate major thematic sections.

## Elevation & Depth

Depth is communicated through **low-contrast hairline outlines** and **tonal surface shifts** rather than heavy drop shadows.

- **Primary Separation:** Crisp `1px solid #E2D9C8` ink borders define card boundaries, table rows, and navigation dividers.
- **Surface Stacking:** Placing `#FFFFFF` ivory cards directly onto the `#FAF7F2` archival paper canvas creates natural, effortless elevation.
- **Subtle Ambient Shadow:** Interactive or floating elements (such as active dropdowns, modals, or hovered study cards) may use an ultra-diffused, warm-tinted shadow (`0 4px 16px rgba(28, 25, 23, 0.04)`) to lift gently off the page without breaking the flat editorial discipline.

## Shapes

The shape language is **Soft** (`roundedness: 1`), pairing crisp archival geometry with subtle corner softening (`0.25rem` / `4px` base radius, `0.5rem` / `8px` for cards). This avoids both harsh, sterile 0px corners and overly playful pill-shaped consumer app aesthetics, maintaining a refined, scholarly character.

- **Square Seal Logo:** Strictly `2px`â€“`4px` corner radius to resemble a traditional ink stamp.
- **Pill Highlights:** *Barem* keyword counts and level tags use full pill rounding (`9999px`) to distinguish them immediately as compact metadata badges.

## Components

- **Buttons:**
  - *Primary:* Solid Signature Crimson (`#991B1B`) background with `#FFFFFF` text, `0.25rem` radius, `Be Vietnam Pro` 600 weight. Hover darkens slightly to `#7F1D1D`.
  - *Secondary:* Crisp ivory (`#FFFFFF`) background with `1px solid #E2D9C8` border and `#1C1917` text.
  - *Ghost:* Transparent background with `#57534E` text, transitioning to `#FAF7F2` fill on hover.
- **Cards:**
  - Crisp ivory (`#FFFFFF`) surface, `1px solid #E2D9C8` border, `0.5rem` (`8px`) radius, and `1.5rem` (`space-lg`) internal padding.
- **Chips & Barem Tags:**
  - Antique Bronze/Gold pill (`#FEF3C7` background, `#B45309` text) using `JetBrains Mono` (`label-md`) for *barem* keyword counts, point values, and curriculum level tags.
- **Input Fields:**
  - `#FFFFFF` background, `1px solid #E2D9C8` border, `0.25rem` radius. Focus state replaces the border with `1px solid #991B1B` and a subtle `2px` crimson ring (`rgba(153, 27, 27, 0.12)`).
- **Checkboxes & Radio Buttons:**
  - `1px solid #E2D9C8` border in default state; filled `#991B1B` with `#FFFFFF` indicator when selected.
- **Lists & Timeline Rows:**
  - Separated by `1px solid #E2D9C8` horizontal hairlines with `space-md` vertical padding. Year codes (`JetBrains Mono`) align cleanly to the left of `Be Vietnam Pro` event descriptions.
- **Square Seal Logo:**
  - A compact `32px Ã— 32px` (or `40px Ã— 40px`) `#991B1B` square badge with crisp white typographic monogram, anchoring the top-left header.