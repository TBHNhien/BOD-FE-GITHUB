---
name: Mebisoft BOD Dashboard
description: Executive SaaS portfolio and AI Agent command center crafted in the signature Fresh Emerald Jade & Warm Mebisoft Coral/Amber palette with tactile macOS geometry.
colors:
  brand-logo-vermilion: "#fd3f00"
  primary-emerald-jade: "#0c8253"
  emerald-chart-bright: "#18a36b"
  emerald-mint-soft: "#eaf6ef"
  emerald-ink-deep: "#096e46"
  brand-coral-orange: "#ec6f2d"
  warning-golden-amber: "#e09112"
  chart-amber-soft: "#ffd17e"
  destructive-crimson: "#d8212a"
  canvas-sage-alabaster: "#f4f7f5"
  surface-pure-white: "#ffffff"
  surface-sage-muted: "#ebf1ed"
  border-sage-hairline: "#e1e8e3"
  ink-forest-charcoal: "#17251e"
  ink-muted-sage: "#54655c"
  dark-canvas-forest: "#0f1713"
  dark-surface-pine: "#16211c"
  dark-primary-mint: "#34d399"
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
    backgroundColor: "{colors.primary-emerald-jade}"
    textColor: "{colors.surface-pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0px 16px"
  button-outline:
    backgroundColor: "{colors.canvas-sage-alabaster}"
    textColor: "{colors.ink-forest-charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0px 16px"
  nav-pill-active:
    backgroundColor: "{colors.emerald-mint-soft}"
    textColor: "{colors.emerald-ink-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "6px 14px 6px 6px"
  nav-pill-idle:
    backgroundColor: "{colors.canvas-sage-alabaster}"
    textColor: "{colors.ink-forest-charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "6px 14px 6px 6px"
  card-executive:
    backgroundColor: "{colors.surface-pure-white}"
    textColor: "{colors.ink-forest-charcoal}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Mebisoft BOD Dashboard

## Overview

**Creative North Star: "The Fresh Emerald Command Room"**

Mebisoft BOD Dashboard pairs the original Mebisoft Emerald-and-Coral executive identity with tactile macOS capsule precision and strict WCAG AA contrast calibration. Surfaces rest on a calm sage-alabaster canvas (`#f4f7f5`) beneath pure white cards (`#ffffff`), while Fresh Emerald Jade (`#0c8253`), luminous chart Jade (`#18a36b → #3cc089`), Golden Yellow (`#ffb340` / `#ffd17e`), and Clean Coral (`#ec6f2d` / `#fb6b3d`) encode revenue, cost, PnL, and operational alerts with instant clarity.

**Key Characteristics:**

- Fresh, airy Emerald Jade (`#0c8253` UI / `#18a36b` data bars — softened from dark `#076b42` so greens feel vibrant rather than heavy while maintaining `4.85:1` AA contrast with white text).
- Clean original Coral (`#ec6f2d` / `#fb6b3d` / `#f26a3d`) and Sunshine Gold (`#e9a727` / `#ffd17e`) accents directly from `design-dashboard`—zero earthy brown-orange tones.
- Soft Mint (`#eaf6ef`) active sidebar capsules housing a concentric `28px` Fresh Emerald icon circle—keeping navigation light and uncluttered.
- Strictly tiered numerical hierarchy (`30px` Hero → `24px` Scale → `20px/18px` Supporting → `14px` Table → `12px` Floor) with `tabular-nums` everywhere and zero nested cards.

## Colors

### Primary

- **Brand Logo Vermilion** (`#fd3f00`): Reserved exclusively for the official Mebisoft vector logotype and sunburst emblem (`public/mebisoft-logo.svg` and `public/mebisoft-icon.svg`).
- **Primary Emerald Jade** (`#0c8253` Light / `#34d399` Dark): Primary CTA buttons, active `Năm` period capsule, concentric active nav icon, AI completion hero (`94,2%`), and positive growth indicators (`4.85:1` contrast with `#ffffff`).
- **Emerald Chart Bright** (`#18a36b` → `#0c8253`) & **Emerald Mint Soft** (`#e7f6ee`): Luminous gradient for revenue bars, profit-margin donut, and progress bars, paired with airy mint tint (`5.65:1` with `#096e46`) for active sidebar pills and growth badges.

### Secondary & Tertiary

- **Brand Coral Orange** (`#ec6f2d` / `#fb6b3d` Light, `#ff7849` Dark): Clean coral accent directly from `design-dashboard` for the PnL trend line (`#fb6b3d`), KPI icons (`#ec6f2d`), unread notification counter (`#f26a3d`), and risk/attention counters.
- **Warning Golden Amber** (`#e9a727` / `#ffd17e` chart fill): Clean golden yellow for comparative monthly cost bars and "watching" project status pills (`#b56d0b` on `#fff5df`).
- **Destructive Crimson** (`#d8212a`): Irreversible deletion actions and critical validation errors.

### Neutral

- **Canvas Sage Alabaster** (`#f4f7f5`) & **Surface Pure White** (`#ffffff`): Crisp structural separation with `1px` **Border Sage Hairline** (`#e1e8e3`).
- **Ink Forest Charcoal** (`#17251e`, `15.91:1`) & **Ink Muted Sage** (`#54655c`, `6.19:1` on card, `5.40:1` on muted): Calibrated from raw `#839087` (`3.33:1`) so all secondary copy passes WCAG AA comfortably.

### Named Rules

**The Fresh-Not-Heavy Green Rule.** Keep interactive Emerald at `#0c8253` (`4.85:1` AA) and use `#e7f6ee` soft mint capsules for navigation active states and `#18a36b → #3cc089` gradients for data bars so green never feels dark or oppressive.

**The Semantic Role Rule.** Revenue & on-track health = Emerald Jade; Cost & watching = Golden Amber; PnL line, risks & unread alerts = Mebisoft Coral-Orange.

## Typography

**Display & Body Font:** Be Vietnam Pro (`400, 500, 600, 700, 800`)
**Label/Mono Font:** JetBrains Mono (`500, 600`)

### Named Rules

**The 12px Floor Rule.** Never render readable prose, `<p>` captions, or UI labels below `12px` (`text-xs`); `10px`–`11px` is permitted solely inside SVG chart axis ticks, chart legends, and the file names of the Hồ Sơ Kế Toán card on screen 1.1 Quản Trị (BOD request 17/12/2026).

**The Anti-Truncation & Ellipsis Hover Disclosure Rule.** Brand logos, brand taglines (`Minh Bạch • Chuyên Nghiệp • Hiệu Quả`), navigation labels, KPI titles, and headings (`h1`–`h4`) must never use `truncate`, `text-ellipsis`, or `line-clamp-1`. Whenever long secondary descriptions or metadata must show `...` due to limited space, always wrap them in `TruncatedText` (`@/shared/components`) so hovering over truncated text reveals the complete content in a tooltip.

**The Mock Data Marking Rule.** Blocks and KPIs fed by FE mock data (the BE returns nothing yet) use a dashed Golden Amber border (`border-warning/90`) over a faint amber fill (`bg-warning-soft/25`) and carry `data-mock`. Real data keeps the solid hairline card. A block mixing real and mock numbers counts as mock. No text badge, no opacity dimming.

**The No Mock Fallback Rule.** Sample data is allowed **only** for data the BE has no API for yet. Once a BE endpoint (or the Nhập số liệu feed) exists for a value, the FE shows exactly what it returns — including empty: `[]` renders an empty state ("Chưa có dữ liệu" / a short reason), a missing or zero number (money, count, %, growth) renders `0` in cards, legends and lists, never blank or "—" (BOD request 23/12/2026); "—" is only for an empty text/date field or a number that could not be loaded (loading, error, no permission). Chart points with no data stay empty. Never substitute sample values, sample lists, or numbers extrapolated from another figure (e.g. "revenue = contract × 0.72", "headcount = 18 if 0") when the real call succeeded but returned nothing — that reads as real data and misleads the BOD. Decide per block from that block's own source, never from a page-level flag like "the project loaded". A sample-backed block (BE has no API) keeps the Mock Data Marking; a component's `mock` prop defaults to `false` so real blocks never turn amber by omission. Mark each remaining sample with a `shortcut:` comment naming the missing BE API.

**The Empty vs Filled Field Rule.** Inside a `<form>`, an empty field must read as "still to fill" without relying on colour alone: dashed border + sunken `bg-muted/40` + placeholder at `text-muted-foreground/55` (unit suffix dimmed too); a filled field has a solid border, card background and `font-medium` value. Focus and `aria-invalid` always switch back to a solid border. This lives in the shared `Input` / `Textarea` / `SelectTrigger` / `NumericInput` via `:placeholder-shown` / `data-placeholder` scoped with `in-[form]:` — search boxes and filter pills outside forms keep the plain style. Do not re-style empty fields per screen.

**The Money In Billions Rule (CEO 22/12/2026).** On the 6 BOD display modules every VND amount is shown in `tỷ` with at most 3 decimals (`241.405.000` → `0,241 tỷ`); never `triệu`, never 1–2 decimal billions. Amounts under 1 million fall back to whole dong. Use the shared `format.utils` helpers only. Exceptions shown with `formatVndCompact`: service package list prices (28/12/2026) and employee money on the HR cards (31/12/2026, `500 triệu`, never `0,5 tỷ`). Cấu Hình Hệ Thống screens and the BOD Sales AI chat (`/documents/ai`) are out of scope: they keep the compact `tỷ / triệu / đ` format (`formatVndCompact`), and form inputs keep whole dong.

**The Tabular Numerals Rule.** Every currency value, percentage, KPI count, progress label, date range, and table cell must apply `tabular-nums`.

**The Title Case Heading Rule.** Every title — page titles, section/group titles (`OverviewGroup`, `FormSection`), card titles (`SectionCard`, chart and donut cards), and their i18n strings in both `vi` and `en` — capitalizes the first letter of every word: "Doanh Thu Chi Tiết", "Tổng Quan", "Giai Đoạn Dự Án"; "Revenue Detail", "Project Stage". Keep code-like tokens and brand spellings as written (`SaaS`, `MebiOS`, `AI`, `CRM`). Body copy, subtitles, helper text, button labels, legend items, and table cells stay in sentence case.

## Layout & Elevation

- **Page Header to Content:** `24px` (`space-y-6`).
- **Between Major Dashboard Reading Zones:** `28px` (`space-y-7`).
- **Primary Multi-Column Card Grids:** `20px` (`gap-5`); **Dense Item & KPI Grids:** `16px` (`gap-4`).
- **The No-Nested-Cards Rule:** Never place a bordered or shadowed card inside another card. Group internal metrics and lists with `1px` hairlines (`border-y`, `border-t`, `divide-x`, `divide-y`) and whitespace.
- **The Item-First List Rule (CEO direction, matches `AGENTS.md`):** List screens render records as item cards, not tables: `grid-cols-1` on mobile, `lg:grid-cols-2` on desktop, `gap-4`, each item `p-5 rounded-2xl` with at most one anchor metric, one comparison bar/chart and one warning badge. The section wrapper stays borderless (no card inside a bordered card). Clicking an item goes straight to the detail page (or the edit form drawer when the module has no detail route) — no right-side preview sheet. `DetailSheet` / form drawers are for create (and existing edit drawers) only. Do not add `DataTable` or a `Cards | Table` toggle to new list screens (`ViewModeToggle` is reserved for status boards such as Kanban); `DataTable` (with its sticky right `id: "actions"` column) remains only on legacy screens not yet migrated.

- **Audit & Security exception:** The sole exception to the Item-First List Rule is Nhật Ký & Bảo Mật (`/audits`), which uses the shared `DataTable` at every viewport size. The table scrolls horizontally with a pinned right actions column for users with `AuditLog.Read`, and retains the existing read-only detail drawer.

## Components

### Action Buttons — The Capsule Action Rule

A button starts an action in one click. Its shape has to say that before the label does. Apple's Human Interface Guidelines draw this as a capsule: the corner radius is half the height, so the ends are full semicircles and two buttons in the same row share one silhouette.

Mebisoft keeps that geometry and refuses the illustration's coral gradient. The gradient is the documentation backdrop. Color stays on the existing semantic tokens.

- **One radius.** Every push button is `rounded-full` (`pill: 9999px`). Do not put `rounded-lg` back on `Button` or `AppButton`. Navigation capsules and action capsules are the same shape family.
- **Shape separates role.** Fields hold a value and stay `rounded-lg` (`12px`) at `h-9`. Buttons commit and are capsules at the same `36px` height. In a toolbar the search field and "Bộ lọc" line up, and the eye still finds the action.
- **Three styles, one height per zone.** Prominent: filled Emerald Jade `#0c8253`, `font-semibold`, white label — one per header ("Tạo dự án"). Bordered: hairline plus canvas fill, `font-medium` ("Xuất báo cáo", Back, Clear). Plain: no chrome, for text actions inside a popover. Icon-only controls (bell, row `…`, sidebar edge) are circles of the neighboring height.
- **Optical end cap.** At `36px`, horizontal padding is `16px` (`px-4`), with `8px` (`gap-2`) between icon and label. `10px` padding lets the curve eat the label. The label uses `leading-none` inside one `inline-flex items-center` cluster, so the icon shares the letter center instead of a `20px` line box that lifts Vietnamese diacritics above the symbol. Compact pagination is `32px` (`h-8`, `px-3.5`, `text-xs`). Drawer footers and the full-width login submit step up to `40px` (`h-10`, `px-5`). No other height.
- **Segmented controls** (Bảng | Kanban, Tháng | Quý | Năm) use a `36px` capsule track and capsule segments. They are not a row of rounded rectangles.
- **Mobile Header Actions (`<640px`):** Inside `<Page actions={...}>`, action buttons stack **one full-width capsule per row** (`flex-col gap-2.5 [&>button]:w-full`) on narrow mobile viewports (e.g., `375px`) and collapse back to an inline row (`sm:flex-row sm:[&>button]:w-auto`) from `640px` upward.

### Inputs / Fields & Filter Drawers

- **Control Geometry:** Toolbar and multi-column form inputs/selects share an exact `36px` (`h-9`) height and `14px` (`px-3.5`) horizontal inset; stacked `FilterDrawer` fields step up to `40px` (`h-10`) height with `8px` (`space-y-2`) label-to-control proximity and `20px` (`space-y-5`) inter-field separation.
- **Drawer Width Rule _(Design Lock)_:** Every right-side drawer (`FilterDrawer`, `FormDrawer`, `DetailSheet`, default `SheetContent side="right"`) is capped at **`sm:max-w-[578px]`** (`578px`; `w-full` under that). Do not invent other widths (`420`, `460`, `480`, `50vw`). Mobile nav (`MobileTopbar` left sheet) is exempt.
- **Drawer & Dialog Alignment:** Right-side sheets enforce a continuous `24px` (`px-6`) horizontal padding rail across Header (`px-6 py-4 pr-14`), scrollable Body (`px-6 py-5`), and Footer (`px-6 py-4`).
- **Drawer InfoFieldList Rule _(Design Lock)_:** Read-only key–value rows inside a `DetailSheet` / Drawer view use shared `InfoFieldList` only — `[icon] label | value`, fixed `w-40` label column, equal `py-3` per row, `items-center`, `divide-y`. Do **not** apply it to page `SectionCard` blocks; create/edit drawers keep form fields. Never hand-roll uneven `first:pt-0 last:pb-0` / outer `border-y` lists (see `docs/architecture/02-design-system-fe.md` §3.7).

### Donut Charts & Filter Tabs

- **Standard Donut.** Use `DonutChart` at `160px` with `32px` thickness and `showPercent` on (slices >= 5%) for breakdowns, tabs, and secondary metrics. The centre shows a `text-lg font-extrabold tracking-tight tabular-nums` value over a `text-xs text-muted-foreground` label.
- **Donut Legend Rule _(Design Lock, CEO direction)_.** Every donut legend renders through the shared `DonutLegend` (`@/shared/components`) — never hand-roll a `<ul>` legend in a feature. It is a content-sized 2-column grid (`grid-cols-[minmax(0,auto)_auto] gap-x-4 gap-y-2 text-xs`, each `<li>` is `display: contents` — no `subgrid`, so older phone browsers render it too): column 1 = `size-2.5 rounded-xs` colour square + `TruncatedText lines={1}` label; column 2 = right-aligned `value` in `font-semibold tabular-nums` followed by the muted `(xx%)` share — ONE line per item, never label on one line and value on the next. The value column sits right after the longest label (16px gap), so it is NEVER pushed to the card edge: do not give the legend `w-full` / `flex-1`, and do not use `justify-between` rows. The ring + legend pair sits centred in the card: wrapper `@container` → `flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-6` (stacks under the ring on narrow cards). Clickable rows (drill-down) pass `onItemClick`; a total/summary row omits `color` (blank square keeps alignment).
- **Shared Legend Columns.** Pass the full item list to one `DonutLegend`: 6+ entries automatically form two columns, read across rows, on mobile and desktop. The left column uses `pr-4`; the right uses `border-border border-l border-dashed pl-4`, matching Kinh Doanh > Doanh Thu. Use `columns={2}` for always-split layouts. Never build columns or dividers in a feature. `LegendSkeleton` mirrors this shared layout.
- **Legend Percentages (CEO direction, 16/12/2026).** Preserve `value (xx%)` on one line for every donut slice legend row, on desktop and mobile, including two-column legends. Use a semibold tabular value and muted percentage at the same legend font size. Ring percentages do not replace legend percentages; totals and supplementary metrics are exempt.

- **Active Filter Tab.** The selected tab keeps the white `bg-background` fill with `text-foreground` (default `Tabs` styling); unselected tabs stay `text-foreground/60`. Do not use a solid primary fill for filter tabs.
- **Title Icons (`titleIcon`).** Every `<Page>` and `SectionCard` carries a `lucide-react` `titleIcon` before its heading for instant visual recognition.

### Navigation (iOS/macOS Concentric Capsule Rail with Warm-Peach Palette)

- **Geometry & Palette:** `40px`-tall `rounded-full` bordered capsule (`py-1.5 pl-1.5 pr-3.5 gap-2.5`) housing a concentric `28px` (`size-7 rounded-full`) icon circle inset `6px` from the left arc. Active pill pairs a `#fff5f0` warm-peach fill and `#ffd8c7` border with vivid `#f53d00` icon and label; idle pills pair `border-border/85` and `#526259` text with `#f19768` peach and `#efbe61` gold icon circles. Collapses via `Ctrl+B` to a `72px` (`w-18`) icon rail.

**AOP Mock Presentation Exception (explicit product request).** AOP report and management cards use standard `bg-card border-border` surfaces with no amber fill or dashed border. `mock highlightMock={false}` retains internal `data-mock` metadata. Other modules retain the default mock highlighting.
