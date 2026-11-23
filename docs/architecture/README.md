# Kiến trúc & Coding Rules — `bod-dashboard` (Mebisoft OS)

> **Nguồn luật chuẩn cho cả Developer & AI Agent:** [`AGENTS.md`](../../AGENTS.md).
> **Quy chuẩn Thiết kế Giao diện Chi tiết (Font, Size, Weight, Tracking, Gap, Padding, Màu sắc):** [`02-design-system-fe.md`](./02-design-system-fe.md) & [`DESIGN.md`](../../DESIGN.md).
> **Kiến trúc Chuẩn hóa Backend & API Contract (Auth + Dự án):** [`03-backend-api-contract.md`](./03-backend-api-contract.md).
> **Ma trận phân quyền FE ↔ BE:** [`04-fe-permission-matrix.md`](./04-fe-permission-matrix.md).
> **Nhật ký các bước lệnh đã chạy để dựng dự án:** [`SETUP_STEPS.md`](../../SETUP_STEPS.md).

## 1. Tech Stack Cốt lõi

- **Framework & Routing:** Next.js 16 (App Router, Turbopack, `src/proxy.ts`)
- **UI & Styling:** `shadcn/ui` (`src/shared/ui/`) + Common Business Wrappers (`src/shared/components/`) + Tailwind CSS v4
- **Server State & Cache:** TanStack Query v5 (`queryOptions` + Query Key Factory + auto `AbortSignal`)
- **Data Table:** TanStack Table v9 (`useTable` + `createColumnHelper`)
- **Client State:** Zustand v5 (Global Auth store + Feature UI stores)
- **URL View State:** `nuqs` (`useQueryState` / `useQueryStates`, `clearOnDefault: true`)
- **Forms & Validation:** React Hook Form + Zod v4 + `useFormAction` (`useActionState` + `handleApiResponse`)
- **HTTP Client:** `ky` v2 (Web Fetch wrapper + single-flight `401` token refresh queue)
- **Auth & Phân quyền:** `HttpOnly Cookie` (BFF Route Handlers) + Phân quyền 3 lớp theo Policy (`POLICY_CATALOG`, `Menu.*`, `<PolicyGuard>`, `<Can>`)
- **Đa ngôn ngữ:** `next-intl` v4 (chế độ Cookie `NEXT_LOCALE`, giữ sạch URL không ép `/vi`)
- **Enforcement:** ESLint 9 Flat Config + Prettier + Husky (`pre-commit` & `pre-push`)

## 2. Ba tầng phụ thuộc một chiều (ESLint chặn tự động)

| Tầng                 | Thư mục                   | Được phép import                                          | Bị cấm import                                |
| :------------------- | :------------------------ | :-------------------------------------------------------- | :------------------------------------------- |
| **1. App Shell**     | `src/app/`                | `@/features/<feature>` (chỉ qua `index.ts`), `@/shared/*` | Ruột bên trong của feature (deep-import)     |
| **2. Features**      | `src/features/<feature>/` | `@/shared/*`, feature khác qua `@/features/<other>`       | `@/app/*`, `ky` trực tiếp, ruột feature khác |
| **3. Shared (Leaf)** | `src/shared/`             | Nội bộ `@/shared/*`                                       | `@/features/*`, `@/app/*`                    |

## 3. Feature Mẫu Vàng để tham chiếu

Khi xây dựng một module CRUD mới, hãy đọc và bám theo cấu trúc của **`src/features/projects/`**:

- `views/ProjectListView.tsx`: Danh sách (URL state `nuqs` + `FilterToolbar` + `FilterDrawer` + chuyển đổi `Bảng ↔ Kanban` + `DataTable` + `DataPagination` + `useConfirm`).
- `views/ProjectCreateView.tsx`: Tạo mới (nút `Điền nhanh` gated bởi `ENV.IS_LOCAL` + `ProjectFormFields` `mode="create"` + `useFormAction`).
- `views/ProjectDetailView.tsx`: Chi tiết = Form cập nhật nhiều tab (`?tab=info | finance | milestones`), tự chuyển sang **chế độ chỉ đọc (Read-only)** khi tài khoản chỉ có quyền `Project.Read` mà không có `Project.Update`.
