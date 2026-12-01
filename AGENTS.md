<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Rules — Mebisoft BOD Dashboard (`bod-dashboard`)

Authoritative coding rules for this repository — every developer and AI agent (Claude Code, Cursor, Codex, Amp, Copilot, Antigravity, Kiro) must follow them. ESLint 9 + Husky + Impeccable Design Detector enforce the structural and visual subset automatically; rules marked _(ESLint)_ or _(Design Lock)_ fail verification when violated.

## MANDATORY STEP 0 — Strict FE Design System & Token Lock _(READ FIRST)_

Before creating, editing, or styling ANY frontend component, view, layout, or CSS file, **every AI agent MUST first read**:

1. [`docs/architecture/02-design-system-fe.md`](docs/architecture/02-design-system-fe.md) — authoritative Vietnamese specification for every font family, font size, font weight, line-height, letter-spacing (`tracking`), card grid `gap`, internal `padding`/`margin`, `border-radius`, shadow, and Fire-element color token.
2. [`DESIGN.md`](DESIGN.md) & [`.impeccable/design.json`](.impeccable/design.json) — machine-readable design system enforced by the Impeccable detector.
3. [`src/shared/components/index.ts`](src/shared/components/index.ts) & [`src/app/globals.css`](src/app/globals.css) — existing shared components and CSS variables.

**Strict Non-Negotiable Mandates:**

- **DO NOT invent new visual values or ad-hoc components.** Agents are strictly forbidden from improvising arbitrary font sizes (`text-[13px]`, `text-[15px]`, `<12px` prose), arbitrary weights/tracking, arbitrary card paddings/margins/gaps, raw hex colors, cold `slate-*`/`gray-*`/`sky-*` classes, nested bordered cards, or duplicate feature-local UI wrappers when `@/shared/components` already covers the pattern. _(Design Lock)_
- **Reuse 100% of the shared visual grammar** (`Be Vietnam Pro` + `JetBrains Mono` + `tabular-nums`, the 7-step type scale `12px–30px`, `p-4`/`p-5`/`px-5 py-4` card paddings, `gap-5`/`gap-4` card grids, `space-y-7`/`space-y-6` vertical cadence, `rounded-2xl` cards, and `rounded-full` capsules for both navigation and every action button).
- **Single narrow exception:** Custom layout or component styling is permitted **ONLY** when a screen has a genuinely distinct domain requirement that no shared component or standard layout pattern covers (e.g., a specialized data visualization or custom interactive canvas) — and even then, it MUST still consume the exact typography, spacing, radius, and color tokens from `globals.css` and `02-design-system-fe.md`.

Path alias: `@/` = `src/`.

- Raw shadcn primitives live at **`@/shared/ui/*`**.
- Business-ready shared UI lives at **`@/shared/components`** (`form`, `data-display`, `layout`, `feedback`).

Import paths:

- Any import crossing a top-level boundary (`shared`, `app`, another feature) MUST use the `@/` alias — never climb out with relative paths (`../../shared/…`). _(ESLint)_
- Inside a feature, relative imports up to two levels (`./`, `../`, `../../`) are allowed; deeper than two levels must switch to `@/features/<feature>/…`. _(ESLint)_

## Architecture layers (3-layer strict one-way dependency)

- `src/app/` (Next.js App Router + shell `_providers`, `_components`, `_config`, `api/`) → `src/features/<feature>/` (self-contained domain modules) → `src/shared/` (leaf layer: `ui`, `components`, `api`, `auth`, `config`, `hooks`, `types`, `utils`).
- `src/shared/**` MUST NOT import `@/features` or `@/app`. _(ESLint)_
- `src/features/<feature>/**` MUST NOT import `@/app`. _(ESLint)_
- Cross-feature and `app -> feature` imports MUST go ONLY through the feature's public barrel `@/features/<feature>` (`index.ts`) — no deep imports into another feature's internals. _(ESLint)_
- Next.js `page.tsx` files in `src/app/` stay ultra-thin (~15–25 lines: `<PolicyGuard>` + `<Suspense>` + `<FeatureView />`); all orchestration lives inside `src/features/<feature>/views/`.
- Next.js 16 uses `src/proxy.ts` (replaces legacy `middleware.ts`) for optimistic HttpOnly Cookie session checks.

## Components — reuse before building

- Always check **`@/shared/components`** before creating feature-local form controls or data-display UI.
- Shared form fields (React Hook Form wrappers): `InputField`, `MoneyField`, `TextareaField`, `SelectField`, `DatePickerField`, `SwitchField`.
- Shared filter controls & tabs: `FilterInput`, `FilterSelect`, `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.
- Page chrome: `Page` (`title`, `breadcrumb`, `actions` — no subtitle, see No Description Under Titles Rule) — mandatory for every screen inside `(dashboard)/layout.tsx`; standalone screens (`(auth)/login`, `not-found.tsx`) do NOT wrap `<Page>`.
- Inside `src/features/**`, NEVER import raw primitives from `@/shared/ui/*` _(ESLint)_ — always import from `@/shared/components`.
- Data display & feedback: `DataListView`, `DataTable` (TanStack Table v9 `useTable`), `DataPagination`, `FilterToolbar`, `FilterDrawer`, `ViewModeToggle`, `RowActionsMenu`, `StatusBadge`, `AppButton`, `AppSearchInput`, `EmptyState`, `ErrorState`, `TableSkeleton`, `DataCardSkeleton`, `PageLoading`, `ConfirmProvider` (`useConfirm`), `toast`.
- **Item-First List Rule _(Design Lock, CEO direction)_**: List screens (Dashboard overview, Products, Projects, Partners, Users, Roles, Industries, Audit logs, AI usage) MUST present records as **item lists** (cards / blocks) instead of tables. Responsive grid: `grid-cols-1` on mobile, `lg:grid-cols-2` on desktop, `gap-4`, `p-5`, `rounded-2xl`. Each item shows at most one anchor metric, one comparison bar or chart when data exists, and at most one warning badge. Do **not** nest a bordered card inside another bordered card; the section wrapper stays borderless.
- **Preview Sheet Rule _(Design Lock)_**: Clicking an item opens a read-only **`DetailSheet`** (`@/shared/components`) with a summary and charts. The sheet MUST expose an explicit `AppButton` ("Mở chi tiết" / "Open details") that navigates to the record page, gated by `<Product|Project|…>.Read`. Hover tooltips are supplementary only; every detail reachable on hover must also be reachable by click or keyboard focus, because hover does not exist on touch devices.
- **Mock Data Marking Rule _(Design Lock)_**: Any block or KPI whose data the BE does not return yet (FE mock served from `/api/mock/*`) MUST be marked with one single style: **dashed amber border + faint amber fill** (`border-dashed border-warning/90 bg-warning-soft/25`), applied through `SectionCard mock` / `KpiTile mock` (item cards copy the same classes) and tagged `data-mock`. Real data keeps the solid `border-border` card. A block that mixes real and mock numbers counts as mock. No text badge and no opacity dimming (keeps AA contrast). **The marker is local-only**: it shows only when `NEXT_PUBLIC_APP_ENV=local`; on any deployed env `<html>` gets `data-hide-mock` (`app/layout.tsx`) and `globals.css` makes every `[data-mock]` block look like real data (solid `border-border`, `bg-card`). Therefore ALWAYS tag mock blocks with `data-mock` — never rely on the amber classes alone. When the real API is wired, remove the `mock` prop and the mock route, and record every gap in the screen's BE data-gap document.
- **Legacy `DataTable`**: `DataTable` remains only for screens not yet migrated. Do **not** add `DataTable` to any new list screen. When migrating a screen, keep `id: "actions"` sticky behaviour only while the `DataTable` is still in use.
- **Action = Visible Button Rule _(Design Lock)_**: Every user action (add, save, remove, clear, mark read, open a drawer/dialog, pick "Today", …) MUST render as an `AppButton` with a visible capsule — `variant="default"` for the one primary action of a region, `variant="outline"` for every other labelled action. **Never** render an action as bare coloured text (no `variant="ghost"`/`"link"` with a text label, no raw `<button>` styled only with `text-primary`/`text-muted-foreground`). `variant="ghost"` is allowed **only** for icon-only buttons that carry an `aria-label` (`…` row menu, trash icon, clear `×`, calendar icon). Plain text links are reserved for **navigation** to another page (breadcrumb, record name in a list), never for actions.
- **Donut & Filter Tab Rule _(Design Lock)_**: Breakdowns, tabs, and secondary metrics use `DonutChart` (`size 160`, `thickness 32`, `showPercent`, centre `text-lg font-extrabold`). The legend stacks vertically below the ring with a `size-2.5 rounded-xs` colour square, `TruncatedText` label, and right-aligned `value (xx%)`. The active status filter tab uses a white `bg-background` fill with `text-foreground`; inactive tabs stay `text-foreground/60`. Every `<Page>` and `SectionCard` carries a `lucide-react` `titleIcon` before its title.
- **No Description Under Titles Rule _(Design Lock, CEO direction)_**: Page titles (`Page`) and card/section titles (`SectionCard`) show the title ONLY — never a small explanatory line beneath (e.g. "Doanh thu, chi phí, lợi nhuận… theo kỳ báo cáo"). `Page` and `SectionCard` no longer render `subtitle`; do not add description text under any heading, and do not re-introduce it in feature views. If context is truly needed, put it in a tooltip on an icon, not as visible body text.
- **No Icon Circle Background Rule _(Design Lock, CEO direction)_**: Icons inside cards (KPI tiles, item cards, section headers, summary rows) are drawn as bare coloured icons — NO circular background (`rounded-full` + `bg-*-soft` / `bg-card` / `bg-muted`) behind them. Keep the token text colour (`text-primary`, `text-success`, `text-warning`…) and size the icon itself larger (`KpiTile` uses `size-8`). Allowed circles: user avatars, status/step markers that carry state (done / in-progress / pending), and capsule `TitlePill` headers.
- **Visible Border Rule _(Design Lock, CEO direction)_**: Borders and outlines must read clearly — never washed out. Tinted tiles/chips (success, warning, chart colours, muted) carry a 1px border at **≥ 40–50 % of their token colour** (`border-success/50`, `border-chart-4/50`, `border-muted-foreground/40`), not a near-invisible hairline. The mock-data dashed border is `border-warning/90` (not `/60`). Plain card outlines keep `border-border`; if a surface still looks faint on the page background, raise the border opacity before adding shadows.
- **Chart Axis Labels Rule _(Design Lock, CEO direction)_**: Every bar/line chart MUST name both axes — the horizontal axis (what each column/point is: Tháng, Năm…) and the vertical axis (the unit: Tỷ đồng, %, Tiến độ (%)…); dual-axis charts name left, right and bottom. `ComboChart` (`xAxis`, `yAxis`) and `MrrGrowthChart` (`leftAxis`, `rightAxis`, `bottomAxis`) take these as REQUIRED props typed `ChartAxisKind` (`@/shared/components/charts/chart-axis`), with labels from `common.chartAxis.*` — a chart without them fails typecheck. A chart may pass `"none"` for an axis ONLY when that axis' meaning/unit is already stated in the card title (e.g. `Chi phí theo tháng (triệu đồng)`) or the CEO asked to drop it. Series meaning still needs a legend (colour square + name). Donut charts need a legend with value (xx%). Never rely on a removed subtitle to state the unit. Hand-drawn SVG charts (e.g. HR turnover) follow the same rule: axis titles from `common.chartAxis.*`, tick/label text `text-base` inside the 640-wide viewBox, value badges `text-sm`.
- **Chart Text Hierarchy Rule _(Design Lock, CEO direction)_**: Every donut/legend block uses ONE type scale so identical elements look identical across screens: donut `size 160` / `thickness 32` (HR report 1.4 row uses `size 170`); a legend row reads `Label (value)` with the count right next to the label when there is no % column; centre number `text-lg font-extrabold`; centre label `text-xs text-muted-foreground`; legend rows `text-xs` (never `text-sm`) with a `size-2.5 rounded-xs` colour square, label in `text-foreground`, value `font-semibold tabular-nums` and its `(xx%)` in `text-muted-foreground` at the same size. Do not enlarge one chart's legend or centre text on its own; if a legend must be bigger, change it for ALL charts via this rule.
- **Section Card Padding Rule _(Design Lock, CEO direction)_**: Report/section cards (`SectionCard`, the chart/metric blocks on dashboards) use `p-4` (16px) on all sides, with `mt-4` between the title pill and the body. Do not set `p-6`/`p-7` on a section card or override it per screen — change this rule (and `SectionCard`) for all screens at once. Item cards in lists keep `p-5`; dense KPI strips keep their own rule.
- **Chart Legend On One Row Rule _(Design Lock, CEO direction)_**: A chart's legend is ONE row — never wraps onto a second line (`flex-nowrap whitespace-nowrap`, items spread with `justify-between gap-x-3`, `overflow-x-auto` only as a narrow-screen fallback). If the legend does not fit, shorten the labels or use fewer series, don't let it wrap.
- **KPI Card Top Alignment Rule _(Design Lock, CEO direction)_**: In every row/grid of KPI or summary cards, the content is aligned to the **top** of each card (`items-start`), never vertically centred — so labels, values and icons sit on the same baseline across cards even when some cards have an extra delta/hint line. Use `KpiTile` first (it already does this); a custom KPI card must copy `flex items-start gap-3.5 rounded-2xl px-5 py-4` with the bare icon (`size-8`) at the top-left. Do not use `items-center` on a card that holds a multi-line label/value/delta stack. Dense 6-up KPI strips (e.g. HR report 1.4) use the compact padding `p-2` (8px) so the label and value get the width.
- **KPI Label Note Line Rule _(Design Lock, CEO direction)_**: A KPI label with an explanatory note in parentheses at the end (e.g. `Hiệu suất nhân sự (Doanh thu/nhân sự)`, `Đội ngũ nòng cốt (≥ 2 năm)`) puts the note on its OWN line instead of letting the browser break it mid-phrase. Use `breakLabelNote()` (`@/shared/utils/label.utils`) with `whitespace-pre-line` on the label element (`KpiTile`, `HrKpiStrip`, `SaasKpiCard` already do). Short suffixes under 6 characters such as `(YTD)` stay on the same line. Any new label/title that wraps awkwardly gets the same treatment, not a one-off fix.
- **Growth Figure Bold Rule _(Design Lock, CEO direction)_**: Growth / change figures (`+27,3%`, `−2,1 điểm %`, `+14,3%`, trend arrow + value) are always `font-bold` (700) in `text-success` (good) or `text-destructive` (bad) — never `font-semibold`/`font-medium`. Applies to KPI tiles (`KpiTile`, `HrKpiStrip`, `SaasKpiCard`), comparison pills and highlight rows on every screen.
- **Filter Text Size Rule _(Design Lock, CEO direction)_**: Every filter control — pill filters (`FilterPillSelect`, the period picker `DashboardPeriodFilter`), `FilterSelect`, `FilterInput`, `AppSearchInput` and the options inside their dropdowns — uses `text-xs` (12px), with the "Label:" part `font-medium text-muted-foreground` and the value `font-semibold text-foreground`. Never `text-sm` on a filter. Form fields inside forms/drawers keep their own size.
- **KPI Card Gradient Rule _(Design Lock, CEO direction)_**: KPI tiles of Phân hệ 1 (Tổng quan 1.1 / 1.3 / 1.4) are tinted with a vertical gradient — strongest at the **bottom** (≈12%), fading to transparent at the **top** (`bg-linear-to-t from-<tone>/12 via-<tone>/4 to-transparent` — a light wash, mostly in the lower half; never stronger than 12%). Use the `tone` prop of `KpiTile` (`success` | `warning` | `info`, backed by `KPI_TONE_GRADIENT`); custom KPI cards copy the same classes. Never use a flat `bg-*-soft` fill on these tiles.
- **Sticky Right Row-Actions Column Rule _(Design Lock)_**: Every `DataTable` row-actions column (`…` / `RowActionsMenu`) MUST use `id: "actions"` as the trailing column so `DataTable` automatically pins it `sticky right-0` with an opaque row-matched surface and scroll divider shadow — ensuring the `…` action menu never scrolls off-screen when viewport width shrinks.

## Forms & Validation

- Forms use **React Hook Form + Zod (`zodResolver`)** wrapped in `<FormProvider {...form}>` + shared form fields (`InputField`, `SelectField`, …) + **`useFormAction`** (`@/shared/hooks/use-form-action`).
- `useFormAction` wraps React 19 `useActionState` + `startTransition`, runs responses through `handleApiResponse(res, { form, successMessage, fieldMapping })`, maps BE `[{ field, message }]` errors onto RHF fields, scrolls to the first invalid field, and always surfaces a `toast.error` when submission fails so hidden-tab or off-screen errors are never silent.
- Every create form exposes an autofill button gated by `ENV.IS_LOCAL` (`@/shared/config/env`), delegating random data generation to a feature `*.autofill.ts` helper composed from `@/shared/utils/autofill.utils`.

## Filtering, Search & URL View State

- All list views filter through `FilterToolbar` + `FilterDrawer`:
  - `1–2` filter fields → pass both `inlineFilters` (visible at `>=1024px` right next to `AppSearchInput`) and `onOpenFilter` (auto-collapses into `FilterDrawer` below `1024px`).
  - `>=3` filter fields → pass only `onOpenFilter` (always inside `FilterDrawer` across all viewports).
- Active tab, search query (`q`), pagination (`page`, `pageSize`), view mode (`table` | `kanban`), and filters MUST live in the URL via **`nuqs`** (`useQueryState` / `useQueryStates` with `history: "replace"` and `clearOnDefault: true`). Dates in URLs always use `YYYY-MM-DD` (`parseAsUrlDate`).

## Data Layer, API & Error Handling

- **HTTP Client**: `ky` encapsulated inside `@/shared/api/http-client` (with single-flight `401` refresh via `/api/auth/refresh` HttpOnly cookie). Never import `ky` directly inside `src/features/**` _(ESLint)_ — always call `callApi` / `callRaw` (`@/shared/api/handle-api`) with URLs from `ApiRouters` (`@/shared/api/api-routes`).
- **Server State**: 100% **TanStack Query v5** using `queryOptions` + Query Key Factories in `features/<feature>/queries/<feature>.queries.ts`. Always forward `{ signal }` from `queryFn` into the service so stale GET requests abort automatically on filter change or unmount.
- **Client State**: **Zustand** — global auth store in `@/shared/auth/use-auth-store`, feature UI stores in `features/<feature>/stores/use<Feature>UiStore.ts` (UI state only, never copy server data; always select slices `(s) => s.x`).
- **403 Forbidden**: Keep error objects intact (`unknown` / `ApiResultError` preserving `statusCode`) and pass `error={query.error}` to `DataListView` / `ErrorState` so `statusCode === 403` renders the dedicated "Access Denied" lock screen instead of a generic error.

## Permissions (Policy-based 3-layer RBAC)

- Policy codes `<Resource>.<Action>` are strongly typed via `POLICY_CATALOG` (`@/shared/config/policies`). Never gate by role name.
- Enforce at all three UI layers: Sidebar menu (`APP_NAVIGATION`), Route (`<PolicyGuard>`), and mutating CTAs (`<Can>` / `usePermissions` / `useResourcePermissions`, registered in `CTA_GATED_POLICIES`).
- **Policy = the API's real policy _(Design Lock)_**: the BE contract (`FE_POLICY_CONVENTIONS.md`) is authoritative — codes match verbatim (`ReadAll` = list/catalog, `Read` = detail, `Create`, `Update` = edit **and** child writes like links/finance/progress/status, `Delete`) and are **independent** (having `ReadAll` does not imply `Read`). Before wiring any button, route or query, look up the endpoint's `RequireAuthorization` policy and gate by exactly that. The full screen-by-screen table lives in [`docs/architecture/04-fe-permission-matrix.md`](docs/architecture/04-fe-permission-matrix.md) — update it in the same change whenever you add an action.
- **Every action is gated _(Design Lock)_**: each Add / Edit / Save / Delete / Activate / link-edit control carries its policy. Without it, either **hide** it (create, delete, save, deactivate) or **adapt** it (row menu "Edit" → "View details" via `RowActionsMenu readOnly`, form → `disabled`, link → plain text). Secondary buttons inside a form (e.g. "Add industry") must also hide when the form is read-only (`<Can policy="…" when={!isReadOnly}>`). Never let the user click first and discover a `403`.
- **Cross-module data is gated by its owner's policy**: a screen that loads another module's catalog (industries in a product form, partners for linking, users for owner pick, lookups) MUST use `useQuery({ …, enabled: can("<Module>.ReadAll") })` and degrade gracefully (hide the filter/picker, or keep already-linked values) instead of issuing a request that will 403.
- **No list, no "back"**: if the user lacks `<Module>.ReadAll`, do not render "Back to list" / list breadcrumb links, and after creating stay on the (reset) form instead of redirecting to the list.
- **Menu follows the destination route**: a menu item's `policies` must include the exact policy the target `<PolicyGuard>` requires (never gate the menu only by `Menu.*` — BE does not issue them).
- **Detail = Update form**: Clicking a record opens its pre-filled update form directly (`/projects/[id]`). Users with `Read` but without `Update` still open the detail view in **read-only mode** (`useForm({ disabled: !canUpdate })` + hide Save button).

## Brand Identity, Headings, Anti-Truncation & Ellipsis Hover Disclosure

- **Never truncate logos, taglines, or titles**: Brand logos (`BrandMark`), brand taglines/subtitles (`Minh Bạch • Chuyên Nghiệp • Hiệu Quả` / `Transparent • Professional • Effective`), navigation labels, KPI card titles, and page/section headings (`h1`–`h4`) MUST NEVER use `truncate`, `text-ellipsis`, `line-clamp-1`, or clipping `overflow-hidden`.
- **Ellipsis Hover Disclosure Rule _(Design Lock)_**: Whenever secondary body text, descriptions, notification previews, or metadata in table cells/mobile cards must be clamped (`...`) due to space constraints, NEVER use raw `line-clamp-*` or `truncate` alone. ALWAYS use **`TruncatedText`** (`@/shared/components`, `lines={1 | 2 | 3}`), which detects actual DOM overflow and reveals 100% of the full text inside an accessible `Tooltip` on hover/focus.
- Size containers (such as `AppSidebar` and mobile navigation drawers) wide enough to render the complete Vietnamese and English brand identity on a single clean line at default zoom, and allow natural multi-line wrapping (`leading-snug`, `text-wrap: balance`) at narrow viewports or high zoom levels instead of cutting off characters with `...`.
- **Global Notification Bell across all screens**: The executive notification control (`NotificationBell` in `@/shared/components`) MUST persist across every authenticated screen — mounted automatically inside `<Page>` (desktop `>=1024px`) and `MobileTopbar` (`<1024px`). Never hardcode a page-local notification button on one screen while omitting it on others.

## Internationalization (`next-intl`) & Vietnamese Quality

- Multi-language via **`next-intl`** (cookie-based `NEXT_LOCALE`, clean URLs without `/vi` prefix).
- Keep `src/messages/vi.json` (canonical) and `src/messages/en.json` strictly in sync (`IntlMessages` typechecks keys at compile time).
- Always verify Vietnamese spelling, diacritics (dấu), and word spacing.

## Code Hygiene & Verification

- No `any` _(ESLint)_, no `eslint-disable` comments, no nested ternaries (`a ? b : c ? d : e`), no `alert()` _(ESLint)_, no stray `console.log`/`console.debug`, minimal self-explanatory comments.
- Prefer `Boolean(condition) && <Component />` over `condition ? <Component /> : null`.
- Run `pnpm run verify` (`lint` + `typecheck` + `build`) before considering any task complete. Never bypass git hooks (`--no-verify`) and never add AI attribution trailers to git commits.
