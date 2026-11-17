---
name: Mebisoft BOD Dashboard
description: Executive SaaS portfolio and AI Agent command center crafted in a warm Fire-element palette with tactile macOS geometry.
colors:
  brand-logo-vermilion: "#fd3f00"
  primary-cinnabar: "#c92a00"
  brand-amber-bronze: "#b45309"
  brand-soft-blush: "#fff2ec"
  warning-amber-gold: "#d97706"
  success-deep-jade: "#047857"
  destructive-crimson: "#b91c1c"
  canvas-warm-alabaster: "#faf8f5"
  surface-pure-white: "#ffffff"
  surface-warm-stone: "#f2ede7"
  border-warm-sand: "#e7e1da"
  ink-espresso: "#1c1917"
  ink-muted-taupe: "#635c55"
  dark-canvas-obsidian: "#12100e"
  dark-surface-charcoal: "#1a1714"
  dark-primary-ember: "#fb923c"
typography:
  display:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "0em"
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.375
rounded:
  xs: "4px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  control: "10px"
  md: "12px"
  grid: "16px"
  card-gap: "20px"
  card-pad: "24px"
  zone-gap: "28px"
components:
  button-primary:
    backgroundColor: "{colors.primary-cinnabar}"
    textColor: "{colors.surface-pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "0px 10px"
  button-outline:
    backgroundColor: "{colors.canvas-warm-alabaster}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "0px 10px"
  nav-pill-active:
    backgroundColor: "{colors.primary-cinnabar}"
    textColor: "{colors.surface-pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "6px 14px 6px 6px"
  nav-pill-idle:
    backgroundColor: "{colors.canvas-warm-alabaster}"
    textColor: "{colors.ink-espresso}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "6px 14px 6px 6px"
  card-executive:
    backgroundColor: "{colors.surface-pure-white}"
    textColor: "{colors.ink-espresso}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Mebisoft BOD Dashboard

## Overview

**Creative North Star: "The Warm Tactile Command Room"**

Mebisoft BOD Dashboard combines executive financial clarity with tactile macOS hardware precision and a Fire-element (_Mệnh Hỏa_) chromatic discipline. Surfaces rest on warm alabaster paper rather than sterile blue-gray, letting crisp white report cards and fiery cinnabar focal points guide an executive's eye to bottom-line numbers within three seconds.

Density is calibrated for strategic decision-making: primary financial anchors stand tall at 30px extra-bold, supporting benchmarks step back in weight and contrast, and operational tables breathe inside generous hairlines without nested card clutter. Interactive chrome—navigation capsules, period switches, theme sockets, and the persistent notification bell—uses concentric `9999px` pill geometry with subtle physical press states.

**Key Characteristics:**

- Warm Fire-compatible palette anchored by Cinnabar Red-Orange, Amber Bronze, and Deep Jade (_Mộc sinh Hỏa_) on warm stone neutrals.
- Strictly tiered numerical hierarchy (`30px` Hero → `24px` Scale → `20px/18px` Supporting → `14px` Table → `12px` Floor) with `tabular-nums` everywhere.
- Concentric macOS capsule controls (`40px` outer pill housing a `28px` icon circle inset `6px` from the edge).
- Zero nested cards: internal groupings use `1px` warm sand hairlines (`divide-x` / `divide-y` / `border-t`) instead of boxes inside boxes.

## Colors

The palette pairs authoritative Fire-element reds and ambers with supportive Deep Jade growth accents over warm stone-tinted neutrals, meeting WCAG AA (`>=4.5:1`) on every text-bearing surface in both Light and Dark themes.

### Primary

- **Brand Logo Vermilion**: Reserved exclusively for the official Mebisoft vector logotype and sunburst emblem (`public/mebisoft-logo.svg` and `public/mebisoft-icon.svg`). Exempt as an official logotype; never used as a background behind small white button text.
- **Primary Cinnabar**: Primary interactive accent for CTAs, active period pills, net profit highlights, primary chart series, and unread notification counters (`5.50:1` contrast with white). In Dark mode, shifts to **Dark Primary Ember** (`#fb923c`) with dark espresso ink.

### Secondary

- **Brand Amber Bronze** & **Warning Amber Gold**: Secondary warm accent for comparative cost bars, radial gauge gradients, and "needs attention" operational statuses.
- **Brand Soft Blush**: Tinted hover surface, active row highlight for unread notifications, and soft icon badge ground.

### Tertiary

- **Success Deep Jade**: _Mộc sinh Hỏa_ complementary accent strictly for positive YoY/QoQ growth deltas (`+18,4%`), PnL trend lines, live uptime indicators, and on-track badges (`5.48:1` contrast on white).
- **Destructive Crimson**: Reserved for irreversible deletion actions and critical system errors.

### Neutral

- **Canvas Warm Alabaster**: Root page background providing soft separation beneath pure white cards.
- **Surface Pure White**: Card, table, popover, and expanded sidebar background in Light mode (shifting to **Dark Canvas Obsidian** and **Dark Surface Charcoal** in Dark mode).
- **Surface Warm Stone** & **Border Warm Sand**: Muted control tracks, skeleton placeholders, and `1px` structural borders/dividers.
- **Ink Espresso** & **Ink Muted Taupe**: Primary (`17.1:1`) and secondary (`5.85:1`) typography colors—warm stone-tinted, never cold slate gray.

### Named Rules

**The 10% Fire Rule.** Warm neutrals carry 85–90% of every screen; Cinnabar and Amber appear only on primary CTAs, active selections, and bottom-line focal metrics so emphasis stays unmistakable.

**The No-Cold-Slate Rule.** Never introduce Tailwind `slate-*`, `gray-*`, or `sky-*` utilities into features; all neutrals and badges must use semantic tokens or warm `stone-*` / `orange-*` / `amber-*` / `emerald-*` ramps.

## Typography

**Display Font:** Be Vietnam Pro (with system-ui, sans-serif fallback)
**Body Font:** Be Vietnam Pro (with system-ui, sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (for project codes, agent codes, and locale tags)

**Character:** Purpose-built for Vietnamese diacritics with clean geometric bowls, paired with crisp monospace identifiers and mandatory `tabular-nums` across all financial and operational figures.

### Hierarchy

- **Display / Hero Metric** (`800` weight, `1.875rem` / `30px`, `1.2` line-height, `-0.03em` tracking): Reserved strictly for top-level North Star figures (Revenue `48,6 tỷ`, Net PnL `17,4 tỷ`, AI Completion `94,2%`).
- **Headline / Page Title & Scale KPI** (`700`–`800` weight, `1.5rem` / `24px`, `1.25` line-height, `-0.025em` tracking): Page `<h1>` titles, Gauge center percentage (`35,8%`), and 4-card scale counters (`24`, `12`, `36`, `28`).
- **Supporting Metric** (`600` weight, `1.125rem`–`1.25rem` / `18px`–`20px`, `1.3` line-height, `-0.02em` tracking): Comparative figures (Cost `31,2 tỷ`, Annual Target `32,0%`, Uptime `99,98%`) stepped down in both size and weight so Hero metrics lead.
- **Title / Card Heading** (`700` weight, `1rem` / `16px`, `1.375` line-height, `-0.025em` tracking): Card `<h2>`/`<h3>` titles and primary ARR figures in lists.
- **Body & Controls** (`400`–`600` weight, `0.875rem` / `14px`, `1.5` line-height, `0em` tracking): Page subtitles (`max-w-[68ch]`), sidebar navigation labels, table cells, form inputs, and buttons.
- **Label & Metadata Floor** (`500`–`700` weight, `0.75rem` / `12px`, `1.375` line-height): Card subtitles, badges, filter pills, timestamps, breadcrumbs, and uppercase headers (`0.08em` tracking).

### Named Rules

**The 12px Floor Rule.** Never render readable prose, `<p>` captions, or UI labels below `12px` (`text-xs`); `10px`–`11px` is permitted solely inside circular badge counters (`9+`) and SVG axis ticks.

**The Anti-Truncation Rule.** Brand logos, brand taglines (`Minh Bạch • Chuyên Nghiệp • Hiệu Quả`), navigation labels, KPI titles, and headings (`h1`–`h4`) must never use `truncate`, `text-ellipsis`, or `line-clamp-1`.

**The Tabular Numerals Rule.** Every currency value, percentage, KPI count, progress label, date range, and table cell must apply `tabular-nums`.

## Layout

The application uses a persistent left sidebar (`w-fit` expanded hugging the brand tagline with symmetrical `16px` padding, `72px` icon rail when collapsed via `Ctrl+B`, or hidden with `12px` left-edge hover peek) paired with a centered main canvas (`max-w-[1440px] mx-auto`) padded at `16px` mobile (`p-4`), `24px` tablet (`sm:p-6`), and `28px` desktop (`lg:p-7`).

Vertical rhythm follows strict spatial cadence on a `4px` base grid:

- **Page Header to Content:** `24px` (`space-y-6`).
- **Between Major Dashboard Reading Zones:** `28px` (`space-y-7`) so distinct analytical groups separate cleanly.
- **Primary Multi-Column Card Grids:** `20px` (`gap-5`) across 12-column (`8 + 4`) or 3-column (`lg:grid-cols-3`) executive rows.
- **Dense Item & KPI Grids:** `16px` (`gap-4`) for 4-column KPI strips, Kanban boards, card lists, and form field rows.
- **Toolbar & Header Action Clusters:** `10px` (`gap-2.5`) between sibling controls.

## Elevation & Depth

Depth is predominantly structural and tonal—crisp `#ffffff` cards separated from `#faf8f5` warm alabaster ground by `1px` `#e7e1da` borders—accented by restrained, directional offset shadows where physical lift communicates interactivity.

### Shadow Vocabulary

- **Resting Card** (`0 1px 2px rgba(28, 25, 23, 0.04)` / `shadow-2xs`): Barely-there contact shadow anchoring cards and header pills.
- **Active macOS Nav Pill** (`0 4px 12px -2px rgba(201, 42, 0, 0.32), 0 1px 2px rgba(28, 25, 23, 0.1)` + `ring-1 ring-inset ring-white/25`): Warm tinted lift and specular inner rim for the selected navigation capsule.
- **Recessed Socket Track** (`inset 0 1px 3px rgba(28, 25, 23, 0.1)`): Physical凹-groove inside `ThemeToggle`.
- **Floating Popover & Peek Rail** (`0 12px 32px -4px rgba(28, 25, 23, 0.14), 0 2px 6px rgba(28, 25, 23, 0.06)` / `shadow-xl`): Notification dialog, dropdowns, and edge-peek sidebar.

### Named Rules

**The No-Nested-Cards Rule.** Never place a bordered or shadowed card inside another card. Group internal metrics and lists with `1px` hairlines (`border-y`, `border-t`, `divide-x`, `divide-y`) and whitespace.

## Shapes

- **Executive Cards & Tables:** `16px` radius (`rounded-2xl`) with `1px` solid `var(--border)`.
- **Standalone Auth Container:** `24px` radius (`rounded-3xl`).
- **macOS Interactive Pills:** `9999px` full capsule (`rounded-full`) for Sidebar navigation items, Period switchers, Date range pills, Theme/Language toggles, StatusBadges, and the Notification Bell.
- **Form Inputs & Standard Action Buttons:** `8px`–`12px` radius (`rounded-lg` / `rounded-xl`) for dense form and toolbar alignment.

## Components

### Buttons

- **Shape:** Standard CRUD buttons use `8px`–`12px` radius (`h-8` / `h-9`); shell utility triggers (`NotificationBell`, `SidebarRevealButton`, `Language`, `ThemeToggle`) use `9999px` (`rounded-full`).
- **Primary:** `var(--primary)` (`#c92a00`) background, `#ffffff` text, `font-medium`/`font-semibold`, `14px`.
- **Hover / Focus:** Subtle opacity/tint shift (`150ms`), `focus-visible:ring-2 focus-visible:ring-ring/50`, `active:scale-95` or `translate-y-px` tactile press.

### Chips & Status Badges

- **Style:** `rounded-full border px-2.5 py-0.5 text-xs font-medium` via shared `<StatusBadge>` (`@/shared/components`).
- **Tones:** Five semantic tones (`success` emerald-800, `warning` amber-800, `info` orange-800, `danger` rose-800, `neutral` stone-700), all verified `>=4.5:1` contrast.

### Cards / Containers

- **Corner Style:** `16px` (`rounded-2xl`), `1px` `border-border`, `bg-card`, `shadow-2xs`.
- **Internal Padding:** `24px` (`p-6`) for primary analytical cards and forms; `20px` (`p-5`) for repeating grid cards (Products, AI Agents, Partners); `20px × 16px` (`px-5 py-4`) for compact KPI summary strips; `14px` (`p-3.5`) for Kanban cards.

### Inputs / Fields & Filter Drawers

- **Style:** Always use React Hook Form wrappers from `@/shared/components` (`InputField`, `MoneyField`, `SelectField`, `DatePickerField`, `TextareaField`, `SwitchField`) and `FilterToolbar` + `FilterDrawer` for list views.
- **Control Geometry:** Toolbar and multi-column form inputs/selects share an exact `36px` (`h-9`) height and `14px` (`px-3.5`) horizontal inset; stacked `FilterDrawer` fields step up to `40px` (`h-10`) height with `8px` (`space-y-2`) label-to-control proximity and `20px` (`space-y-5`) inter-field separation.
- **Drawer & Dialog Alignment:** Right-side sheets (`FilterDrawer`, `sm:max-w-[420px]`) enforce a continuous `24px` (`px-6`) horizontal padding rail across Header (`px-6 py-4 pr-14`), scrollable Body (`px-6 py-5`), and Footer (`px-6 py-4`)—never `0px` flush-to-edge content.
- **Focus:** `caret-color: var(--primary)` and `focus-visible:ring-3 focus-visible:ring-ring/50`.

### Navigation (macOS Concentric Capsule Rail)

- **Geometry:** `40px`-tall `rounded-full` pill (`py-1.5 pl-1.5 pr-3.5 gap-2.5`) housing a concentric `28px` (`size-7 rounded-full`) icon circle inset `6px` from the left arc.
- **States:** Idle pills sit on `bg-background/55` with `1px` `border-border/85`, lifting `-1px` into `bg-brand-soft text-primary` on hover; active pill renders a `#d12d00 → #b02200` gradient with `ring-inset ring-white/25`. Collapses via `Ctrl+B` to a `72px` (`w-18`) icon rail with right-side tooltips.

### Persistent Executive Notification Bell

- **Behavior:** Mounted globally inside `<Page>` (`hidden lg:block`) and `MobileTopbar` (`lg:hidden`) so it follows across 100% of authenticated screens, displaying unread badge counts, `All / Unread` tabs, `Mark all read`, and deep-link navigation.

## Do's and Don'ts

### Do:

- **Do** read `DESIGN.md`, `docs/architecture/02-design-system-fe.md`, and `@/shared/components` before writing or modifying any UI code.
- **Do** use only the defined typography scale (`12px`, `14px`, `16px`, `18px`, `20px`, `24px`, `30px`), spacing scale (`p-4/5/6`, `gap-2.5/4/5`, `space-y-6/7`), and CSS color tokens (`bg-primary`, `text-success`, `text-muted-foreground`).
- **Do** keep `<NotificationBell />` present on every screen via `<Page>` and `MobileTopbar`, and preserve full untruncated logos, taglines, and headings.

### Don't:

- **Don't** invent arbitrary font sizes (`text-[13px]`, `text-[15px]`, `text-[11px]` on prose), arbitrary paddings/margins, or raw hex colors when an established token exists.
- **Don't** nest bordered cards inside cards, add eyebrows/kickers above headings, use colored `border-left` > `1px`, or use Unicode flag/emoji glyphs as UI icons.
- **Don't** create feature-local buttons, inputs, tables, filter bars, or badges when `@/shared/components` already owns the pattern—deviate only when a surface has a documented, genuinely distinct requirement.
