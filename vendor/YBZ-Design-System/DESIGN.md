---
# DESIGN.md for the YBZ Design System. Format: Google Labs DESIGN.md, spec version "alpha"
# (github.com/google-labs-code/design.md, docs/spec.md). The token block below is generated
# from tokens/ by `npm run build`; `npm run check` fails if it is stale. The prose is hand-written.
# BEGIN GENERATED: design-md (npm run build writes this block from tokens/; do not edit)
version: "alpha"
name: "YBZ Design System"
description: "YBZ Design System 1.0.0. One look for Life Toolbox, FlipClock and Quarry: Apple-HIG derived, black and white, flat, depth from surface luminance, #ff3b30 for errors only. Dark is the default theme; light is the same roles with light values. Component colour references point at colors.dark; in light, read the same name under colors.light."
colors:
  dark:
    bg-page: "#000000"
    bg-recessed: "#000000"
    surface-chrome: "#0a0a0a"
    surface-card: "#111111"
    border-default: "#1a1a1a"
    border-subtle: "#1e1e1e"
    border-input: "#2a2a2a"
    state-hover: "#141414"
    state-active: "#1a1a1a"
    text-primary: "#ffffff"
    text-secondary: "#c7c7c7"
    text-tertiary: "#999999"
    text-muted: "#8a8a8a"
    text-ghost: "#6e6e6e"
    text-disabled: "#4a4a4a"
    text-placeholder: "#4a4a4a"
    action-bg: "#ffffff"
    action-text: "#000000"
    error-border: "#ff3b30"
    error-text: "#ff3b30"
    focus-ring: "#ffffff"
    scrim: "rgba(0, 0, 0, 0.6)"
    icon-active: "#ffffff"
    icon-inactive: "#6e6e6e"
    selection-bg: "#4a4a4a"
    selection-text: "#ffffff"
    qr-fg: "#000000"
    qr-bg: "#ffffff"
  light:
    bg-page: "#f5f5f7"
    bg-recessed: "#f5f5f7"
    surface-chrome: "#ffffff"
    surface-card: "#fafafa"
    border-default: "#d5d5d5"
    border-subtle: "#e5e5e5"
    border-input: "#c7c7c7"
    state-hover: "#f0f0f2"
    state-active: "#e8e8ed"
    text-primary: "#1d1d1f"
    text-secondary: "#555555"
    text-tertiary: "#888888"
    text-muted: "#6e6e73"
    text-ghost: "#8e8e93"
    text-disabled: "#aeaeb2"
    text-placeholder: "#aeaeb2"
    action-bg: "#1d1d1f"
    action-text: "#ffffff"
    error-border: "#ff3b30"
    error-text: "#1d1d1f"
    focus-ring: "#1d1d1f"
    scrim: "rgba(0, 0, 0, 0.25)"
    icon-active: "#1d1d1f"
    icon-inactive: "#8e8e93"
    selection-bg: "#c7c7c7"
    selection-text: "#1d1d1f"
    qr-fg: "#000000"
    qr-bg: "#ffffff"
typography:
  headline:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    letterSpacing: "-0.04em"
  headline-mobile:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.04em"
  display:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    letterSpacing: "-0.03em"
  display-mobile:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    letterSpacing: "-0.03em"
  title:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  value:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    letterSpacing: "0em"
  body:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  tab:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    letterSpacing: "-0.01em"
  caption:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.7rem"
    fontWeight: 500
    letterSpacing: "0.12em"
  app-title:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  micro:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.65rem"
    fontWeight: 600
    letterSpacing: "0.12em"
  tab-bar:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.6rem"
    fontWeight: 500
    letterSpacing: "0em"
  button:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  button-ghost:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    letterSpacing: "0em"
  input:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    letterSpacing: "0em"
  textarea:
    fontFamily: "-apple-system, \"SF Pro Display\", \"SF Pro Text\", BlinkMacSystemFont, \"Helvetica Neue\", sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  code:
    fontFamily: "ui-monospace, \"SF Mono\", Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0em"
rounded:
  chip: "6px"
  tab: "8px"
  control: "10px"
  card: "16px"
  card-mobile: "12px"
  pill: "9999px"
spacing:
  space-0: "0px"
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "20px"
  space-6: "24px"
  space-7: "28px"
  space-8: "32px"
  space-10: "40px"
  space-12: "48px"
  space-half: "2px"
  panel-top: "48px"
  panel-x: "40px"
  panel-top-mobile: "28px"
  panel-x-mobile: "20px"
  panel-bottom-mobile: "32px"
  card-padding: "1.5rem"
  card-padding-mobile: "1.1rem"
  stack-xs: "4px"
  stack-sm: "8px"
  stack-md: "12px"
  stack-lg: "16px"
  stack-xl: "24px"
  stack-2xl: "32px"
  focus-offset: "2px"
  sidebar: "200px"
  panel: "400px"
  panel-wide: "560px"
  control: "40px"
  touch-target: "44px"
  touch-target-min: "36px"
  tab-bar: "56px"
  tab-bar-label: "64px"
  icon-sm: "14px"
  icon-button: "16px"
  icon-md: "18px"
motion:
  hover:
    duration: "150ms"
    timingFunction: "ease"
  focus:
    duration: "200ms"
    timingFunction: "ease"
  theme:
    duration: "200ms"
    timingFunction: "ease"
  tab:
    duration: "200ms"
    timingFunction: "ease-out"
  dialog:
    duration: "250ms"
    timingFunction: "ease-out"
  shake:
    duration: "250ms"
    timingFunction: "linear"
  layout:
    duration: "300ms"
    timingFunction: "ease-out"
  progress-loop:
    duration: "1200ms"
    timingFunction: "ease-in-out"
  progress-shimmer:
    duration: "1400ms"
    timingFunction: "linear"
components:
  button-primary:
    backgroundColor: "{colors.dark.action-bg}"
    textColor: "{colors.dark.action-text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.1rem"
  button-ghost:
    backgroundColor: "rgba(0, 0, 0, 0)"
    textColor: "{colors.dark.text-muted}"
    borderColor: "{colors.dark.border-input}"
    typography: "{typography.button-ghost}"
    rounded: "{rounded.tab}"
    padding: "0.55rem 0.75rem"
  button-ghost-hover:
    textColor: "{colors.dark.text-primary}"
    borderColor: "{colors.dark.text-primary}"
  button-ghost-active:
    backgroundColor: "{colors.dark.state-active}"
    textColor: "{colors.dark.text-primary}"
  input:
    backgroundColor: "{colors.dark.bg-recessed}"
    textColor: "{colors.dark.text-primary}"
    borderColor: "{colors.dark.border-input}"
    typography: "{typography.input}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.85rem"
    height: "{spacing.control}"
  input-focus:
    borderColor: "{colors.dark.focus-ring}"
  input-error:
    borderColor: "{colors.dark.error-border}"
  card:
    backgroundColor: "{colors.dark.surface-card}"
    borderColor: "{colors.dark.border-subtle}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  card-mobile:
    rounded: "{rounded.card-mobile}"
    padding: "{spacing.card-padding-mobile}"
  sidebar:
    backgroundColor: "{colors.dark.surface-chrome}"
    borderColor: "{colors.dark.border-default}"
    width: "{spacing.sidebar}"
  sidebar-item:
    textColor: "{colors.dark.text-muted}"
    rounded: "{rounded.tab}"
  sidebar-item-hover:
    backgroundColor: "{colors.dark.state-hover}"
  sidebar-item-active:
    backgroundColor: "{colors.dark.state-active}"
    textColor: "{colors.dark.text-primary}"
  tab-track:
    backgroundColor: "{colors.dark.surface-chrome}"
    borderColor: "{colors.dark.border-subtle}"
    rounded: "{rounded.control}"
    padding: "3px"
  tab:
    textColor: "{colors.dark.text-muted}"
    typography: "{typography.tab}"
    rounded: "{rounded.tab}"
  tab-hover:
    textColor: "{colors.dark.text-secondary}"
  tab-active:
    backgroundColor: "{colors.dark.state-active}"
    textColor: "{colors.dark.text-primary}"
  dialog:
    backgroundColor: "{colors.dark.surface-card}"
    borderColor: "{colors.dark.border-subtle}"
    rounded: "{rounded.card}"
    padding: "{spacing.space-6}"
    width: "400px"
  badge:
    textColor: "{colors.dark.text-muted}"
    borderColor: "{colors.dark.border-input}"
    rounded: "{rounded.chip}"
  badge-error:
    textColor: "{colors.dark.error-text}"
    borderColor: "{colors.dark.error-border}"
  progress:
    backgroundColor: "{colors.dark.surface-chrome}"
    borderColor: "{colors.dark.border-subtle}"
    rounded: "{rounded.pill}"
    height: "6px"
  progress-fill:
    backgroundColor: "{colors.dark.text-primary}"
  tab-bar:
    backgroundColor: "{colors.dark.surface-chrome}"
    borderColor: "{colors.dark.border-default}"
    height: "{spacing.tab-bar}"
  divider:
    backgroundColor: "{colors.dark.border-subtle}"
    height: "1px"
# END GENERATED: design-md
---

# YBZ Design System

The rules every ybz product UI follows: Life Toolbox, FlipClock, Quarry. Read this whole file before touching UI. Values come from the frontmatter above (generated from `tokens/`); each rule links to the page with the reasoning. When this file and a page disagree, the tokens win, then the page.

## Overview

- **Less, but better.** If removing an element does not break comprehension, remove it.
- **Clarity over decoration.** Everything on screen communicates; nothing is there to be pretty.
- **Deference.** The content is the hero. Chrome (borders, backgrounds, containers) is nearly invisible.
- **Depth through restraint.** One line, one weight shift, one spacing step. Not effects.
- **One look for every product.** Dark is the default, light is the same roles with light values. A product never gets its own palette; it gets an *extension* that only adds tokens (FlipClock tiles, Quarry OCR overlay).

Full text: [docs/principles.md](docs/principles.md).

## Colors

- [ ] Use colour **roles** (`color.text.muted`, `color.surface.card`) or their CSS variables (`--c-text-4`, `--ybz-color-text-muted`). Never hard-code a hex in product code.
- [ ] Black, white and greys only. `#ff3b30` (`color.error.border`) is the only hue, and it means "error". Nothing else.
- [ ] Surfaces step by luminance: page `bg.page` → chrome `surface.chrome` (sidebar, bars, menus) → `surface.card` (cards, dialogs). Inputs and wells go back to `bg.recessed`.
- [ ] Primary action = `action.bg` / `action.text` (white on black in dark, near-black in light). There is no accent colour.
- [ ] Text tiers: `primary` (headlines, values, input text), `secondary` (result values), `tertiary` (labels, **dark only** for readable text), `muted` (labels, metadata, helper text), `ghost` (inactive icons, non-essential chrome labels only), `disabled` / `placeholder`.
- [ ] Every new colour is a token with a value in **both** themes.
- [ ] Known v1.0 contrast exceptions: follow the usage rule for each (light `text.tertiary` not for essential text; `text.ghost` never for help text; muted labels never on hover / active fills; checkbox and radio edges use `text.muted`; danger is outlined, never filled). See [dist/contrast.md](dist/contrast.md).

Full page: [docs/foundations/color.md](docs/foundations/color.md) · tokens: [docs/foundations/tokens.md](docs/foundations/tokens.md).

## Typography

- [ ] One font stack: the system UI stack (`-apple-system`, SF Pro). Code uses the mono stack. No web fonts (no Inter, no Roboto).
- [ ] Use a type **role** (`typography.*` above, `text-headline` in Tailwind, `TEXT_STYLES` in Qt), never a one-off size.
- [ ] Weights 400 / 500 / 600 / 700 only. Never below 400.
- [ ] Tracking: tighten display text (`headline` −0.04em, `display` −0.03em), −0.01em on buttons and active tabs, +0.12em on uppercase labels. Uppercase only on micro-labels (`label`, `app-title`, `micro`), and source strings stay in sentence case.
- [ ] Nothing below `0.7rem`, except the documented `micro` (0.65rem) and `tab-bar` (0.6rem) roles.
- [ ] `-webkit-font-smoothing: antialiased` on web. Tabular figures for numbers that update.
- [ ] Left-aligned text in UI components. Sentence case everywhere.

Full page: [docs/foundations/typography.md](docs/foundations/typography.md).

## Layout

- [ ] Every padding, margin and gap is a multiple of 4px (`spacing.space-*`); 8px is the standard unit.
- [ ] Panels: `panel-top` 48px, `panel-x` 40px; content max-width `panel` 400px (`panel-wide` 560px for wide output). Never full-bleed content.
- [ ] Desktop shell: 200px `sidebar` + content. One layout breakpoint: **768px** (desktop from 768px up). Below it: bottom tab bar, `panel-*-mobile` padding, `card-mobile`.
- [ ] Touch targets ≥ 44px (`touch-target`); never below 36px. Controls are 40px tall on desktop.
- [ ] Works at 390, 375 and 360px wide with no horizontal scroll. Use `100dvh`, never `100vh`.

Full pages: [docs/foundations/spacing.md](docs/foundations/spacing.md) · [docs/foundations/layout.md](docs/foundations/layout.md) · [docs/foundations/responsive.md](docs/foundations/responsive.md).

## Elevation & Depth

- [ ] Depth comes from surface luminance, not shadows. No `box-shadow` on web surfaces.
- [ ] Floating layers (dialogs, sheets, the command palette) sit on `color.scrim` and use the `z.*` roles.

Full page: [docs/foundations/elevation.md](docs/foundations/elevation.md).

## Shapes

- [ ] Radii by role: `card` 16px (12px on mobile), `control` 10px (inputs, primary buttons, segmented track), `tab` 8px (nav rows, tab pill, ghost buttons), `chip` 6px, `pill` for progress.
- [ ] Nothing rounder than 16px. Borders are 1px hairlines; focus is 2px.

Full page: [docs/foundations/radius.md](docs/foundations/radius.md).

## Motion

- [ ] Use the `motion.*` roles. UI state changes take ≤ 300ms. The only longer motions are named exceptions: progress loops and FlipClock's flip (extension).
- [ ] No entrance animations, no bounce, spring or elastic easing.
- [ ] Hover 150ms, focus 200ms, tab 200ms, dialog 250ms. Error = shake: 250ms, ±5px, linear.
- [ ] Primary button hover = opacity 0.85, pressed = 0.65 (Qt: precomputed `btn_hover` / `btn_pressed`).
- [ ] Honour `prefers-reduced-motion` (and Quarry's setting): every duration becomes 0. `dist/css/tokens.css` already does this.

Full page: [docs/foundations/motion.md](docs/foundations/motion.md).

## Voice & Content Strategy

- [ ] Plain, direct, short. Verbs on buttons ("Extract", "Copy", "Add subscription").
- [ ] Numbers over adjectives. Errors say what happened, then what to do; never blame the user.
- [ ] No emoji in UI, no exclamation marks, no "Oops", no hype.

Full page: [docs/content/voice-and-tone.md](docs/content/voice-and-tone.md).

## Components

- [ ] Use the recipes in `components` above. Colour references there point at `colors.dark`; in light, use the same name under `colors.light`.
- [ ] **One primary button per context.** Secondary actions are ghost buttons. Destructive actions are outlined in error red, never filled.
- [ ] Inputs: recessed ground, `border-input` edge; focus turns the border `text-primary` (no glow, no ring); error turns it `#ff3b30` and shakes.
- [ ] Cards: `surface-card`, 1px `border-subtle`, 16px radius, 24px padding, no shadow.
- [ ] Navigation: active row = `state-active` fill and `text-primary`, no coloured bar. Hover = `state-hover`.
- [ ] Dividers are a 1px element in `border-subtle` (no `<hr>`).
- [ ] Icons: outline only, `currentColor`, 14 / 16 / 18px; `icon.inactive` next to a label, `icon.active` when selected. Never emoji as icons.
- [ ] Every interactive element has a visible `:focus-visible` style: 2px `focus-ring` outline, 2px offset.
- [ ] Product-only values come from that product's extension (`tokens/extensions/`), never by editing a shared token.

Full pages: [docs/components/](docs/components/) · [docs/patterns/](docs/patterns/) · [docs/foundations/iconography.md](docs/foundations/iconography.md) · products: [docs/products/](docs/products/).

## Do's and Don'ts

**Accessibility (always):** text meets WCAG 2.2 AA (4.5:1; 3:1 for large text and control edges) except the documented exceptions above; keyboard reaches everything; focus is visible; nothing relies on colour alone; motion respects reduced-motion. Full page: [docs/accessibility.md](docs/accessibility.md). Numbers and charts: [docs/data-visualization.md](docs/data-visualization.md).

Don't:

- Add an accent, brand or status colour (no blue links, no green success, no orange warning).
- Use gradients, glows, coloured shadows, blur effects or decorative illustration.
- Fake a grey with opacity (`rgba(255,255,255,.3)`); use the grey token.
- Hard-code hex values, px sizes or durations that a token already covers.
- Use font weights below 400, centred UI text, or all-caps body text.
- Round cards above 16px or put shadows on cards.
- Add entrance animations, spinners for instant work, or transitions over 300ms.
- Fill a danger button, or use red for anything that is not an error.
- Use `text.ghost` (or light `text.tertiary`) for text a user must read.
- Change a shared token's value to suit one product. Add an extension token instead.

Before shipping a screen, run [docs/governance/adoption-checklist.md](docs/governance/adoption-checklist.md).
