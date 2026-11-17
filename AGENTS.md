<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Rules — Mebisoft BOD Dashboard (`bod-dashboard`)

Authoritative coding rules for this repository — every developer and AI agent (Claude Code, Cursor, Codex, Amp, Copilot, Antigravity, Kiro) must follow them. ESLint 9 + Husky enforce the structural subset automatically; rules marked _(ESLint)_ fail the build when violated.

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
- Page chrome: `Page` (`title`, `subtitle`, `breadcrumb`, `actions`) — mandatory for every screen inside `(dashboard)/layout.tsx`; standalone screens (`(auth)/login`, `not-found.tsx`) do NOT wrap `<Page>`.
- Inside `src/features/**`, NEVER import raw primitives from `@/shared/ui/*` _(ESLint)_ — always import from `@/shared/components`.
- Data display & feedback: `DataListView`, `DataTable` (TanStack Table v9 `useTable`), `DataPagination`, `FilterToolbar`, `FilterDrawer`, `ViewModeToggle`, `RowActionsMenu`, `StatusBadge`, `AppButton`, `AppSearchInput`, `EmptyState`, `ErrorState`, `TableSkeleton`, `DataCardSkeleton`, `PageLoading`, `ConfirmProvider` (`useConfirm`), `toast`.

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
- Enforce at all three UI layers: Sidebar menu (`APP_NAVIGATION` using `Menu.*`), Route (`<PolicyGuard>`), and mutating CTAs (`<Can>` / `usePermissions`, registered in `CTA_GATED_POLICIES`).
- **Detail = Update form**: Clicking a record opens its pre-filled update form directly (`/projects/[id]`). Users with `Read` but without `Update` still open the detail view in **read-only mode** (`useForm({ disabled: !canUpdate })` + hide Save button).

## Internationalization (`next-intl`) & Vietnamese Quality

- Multi-language via **`next-intl`** (cookie-based `NEXT_LOCALE`, clean URLs without `/vi` prefix).
- Keep `src/messages/vi.json` (canonical) and `src/messages/en.json` strictly in sync (`IntlMessages` typechecks keys at compile time).
- Always verify Vietnamese spelling, diacritics (dấu), and word spacing.

## Code Hygiene & Verification

- No `any` _(ESLint)_, no `eslint-disable` comments, no nested ternaries (`a ? b : c ? d : e`), no `alert()` _(ESLint)_, no stray `console.log`/`console.debug`, minimal self-explanatory comments.
- Prefer `Boolean(condition) && <Component />` over `condition ? <Component /> : null`.
- Run `pnpm run verify` (`lint` + `typecheck` + `build`) before considering any task complete. Never bypass git hooks (`--no-verify`) and never add AI attribution trailers to git commits.
