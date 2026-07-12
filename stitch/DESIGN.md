---
name: Kinetic Grid
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#464555'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#46494b'
  on-tertiary: '#ffffff'
  tertiary-container: '#5e6163'
  on-tertiary-container: '#dadcde'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  sidebar_width: 220px
  gutter: 12px
  chip_gap: 8px
  container_padding: 16px
---

## Brand & Style

The design system is engineered for "Dense but Calm" productivity. It targets power users who manage high-velocity task flows and require maximum information density without cognitive overload. The aesthetic leans into a **Corporate Modern** style with **Minimalist** restraint, prioritizing utility and structural clarity over decorative elements. 

The emotional response should be one of quiet efficiency—reliable, systematic, and focused. By utilizing a restrained color palette and precise geometry, the interface fades into the background, allowing the user's tasks to remain the primary focus.

## Colors

The palette is anchored by a professional **Indigo** primary and a **Slate** secondary. High contrast is maintained between text and surfaces to ensure legibility in dense environments.

- **Primary:** Used for active states, primary actions, and focus indicators.
- **Secondary/Neutral:** Various shades of Slate provide the structural hierarchy (borders, secondary text, and inactive backgrounds).
- **Semantic Accents:** Success, Warning, and Error colors are used sparingly as 1px borders or small pips to signal status without disrupting the overall calm.
- **Surface Strategy:** Backgrounds utilize very light slate tints (`#F8FAFC`) to differentiate between the workspace and navigation elements.

## Typography

This design system utilizes **Inter** exclusively to leverage its exceptional legibility at small sizes. The type scale is intentionally compact to support a high-density layout.

- **Headlines:** Reserved for board titles or major section headers.
- **Body:** Standardized at 14px for general task content, dropping to 13px for metadata or descriptions within chips.
- **Labels:** Used for chip categories, status tags, and button text. All-caps is permitted for `label-sm` to create visual distinction in tight spaces.
- **Hierarchy:** Weight (Medium vs Regular) is used more frequently than size to distinguish information layers without expanding the vertical footprint.

## Layout & Spacing

The layout follows a **Fluid Grid** model with strict 4px increments. This "Dense but Calm" approach maximizes the task workspace by utilizing a slim, fixed-width sidebar and a responsive main board.

- **Sidebar:** A narrow 220px column for navigation, using `label-md` for items to maintain a professional, utility-first look.
- **Main Workspace:** A multi-column flow for task boards. Gutters are kept tight (12px) to keep related information proximal.
- **Responsiveness:** On mobile, the sidebar collapses into a bottom-bar or "drawer" and the grid reflows to a single column. Horizontal padding scales down from 24px (desktop) to 16px (mobile).

## Elevation & Depth

To maintain a "Calm" environment, this design system avoids heavy shadows. Depth is communicated through **Tonal Layers** and **Low-Contrast Outlines**.

- **Level 0 (Base):** Surface color `#F8FAFC`.
- **Level 1 (Chips/Cards):** White background with a 1px border (`#E2E8F0`). This provides a crisp "stamped" look.
- **Level 2 (Active/Hover):** A very soft, 2px blur shadow with low opacity (4%) to indicate pick-up or interaction.
- **Interactive States:** Instead of elevation height, "Active" chips use a subtle background tint or a primary-colored left border to denote focus.

## Shapes

The shape language is precise and geometric. A **Soft (4-6px)** corner radius is applied across all components to take the edge off the "Brutalist" grid without becoming too playful or consumer-focused.

- **Standard Elements:** 4px radius for input fields, buttons, and chips.
- **Large Containers:** 8px radius for main workspace panels or modals.
- **Selection Indicators:** Use sharp 0px or fully rounded 100px pips for status dots to contrast with the rectangular chip logic.

## Components

### Task Chips
The core atomic unit. Chips have a height of 32px for density.
- **Active:** White background, 1px Indigo border, `body-sm` text.
- **Done:** Light gray background (`#F1F5F9`), struck-through text, 60% opacity.
- **Archive:** Transparent background, dashed Slate border, monochrome icons.

### Buttons
Buttons are compact with `label-md` text.
- **Primary:** Solid Indigo with white text.
- **Ghost:** No background, Slate text, appears on hover to reduce visual noise.

### Inputs
Search and task entry fields use a 1px Slate border. On focus, the border transitions to Indigo with a 2px outer "glow" (0% offset, 4px spread, low opacity).

### Sidebars & Navigation
Navigation links use `label-md`. The active state is indicated by a vertical 2px Indigo line on the far left, rather than a full background fill, to keep the sidebar visually light.