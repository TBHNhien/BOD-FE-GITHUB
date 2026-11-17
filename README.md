# Mebisoft — BOD Dashboard & SaaS OS

Hệ thống Báo cáo Điều hành (BOD Dashboard), Quản trị Dự án, Danh mục Sản phẩm SaaS và Điều phối AI Agent trên nền tảng **MebiOS**, được xây dựng theo kiến trúc **3 tầng nghiêm ngặt (`app` → `features` → `shared`)**.

## Yêu cầu môi trường

- **Node.js 24 LTS** (xem `.nvmrc`)
- **pnpm 10.10+**
- **Next.js 16.4.6** + **React 19.3** + **TypeScript 5 (`strict: true`)**

## Khởi tạo & Chạy phát triển (Cổng `3008`)

```bash
cp .env.example .env.local
pnpm install
pnpm run dev
```

Ứng dụng khởi chạy tại `http://localhost:3008`.

## Tech Stack Chuẩn hoá

- **Framework & Routing:** Next.js 16 App Router (Turbopack, `src/proxy.ts`)
- **UI & Design System:** `shadcn/ui` (`src/shared/ui/`) + Common Business Wrappers (`src/shared/components/`) + Tailwind CSS v4
- **Server State & Cache:** TanStack Query v5 (`queryOptions` + Query Key Factory + tự động `AbortSignal`)
- **Bảng dữ liệu:** TanStack Table v9 (`useTable` + `createColumnHelper`)
- **Client State:** Zustand v5 (Global Auth store + Feature UI stores)
- **URL View State:** `nuqs` (`useQueryState` / `useQueryStates`, `clearOnDefault: true`)
- **Form & Validation:** React Hook Form + Zod v4 + `useFormAction` (`useActionState` + `handleApiResponse`)
- **HTTP & Bảo mật:** `ky` v2 (hàng đợi refresh token `401`) + `HttpOnly Cookie` Auth + Phân quyền 3 lớp theo Policy (`POLICY_CATALOG`, `<PolicyGuard>`, `<Can>`)
- **Đa ngôn ngữ:** `next-intl` v4 (chế độ Cookie `NEXT_LOCALE`, đồng bộ `vi.json` & `en.json` có kiểm tra TypeScript)
- **Enforcement:** ESLint 9 Flat Config + Prettier + Husky (`pre-commit` & `pre-push`)

## Kiểm chứng Chất lượng & Smoke Test

```bash
pnpm run verify      # Chạy toàn bộ: lint (0 warning) + typecheck + next build
```

Khi máy chủ đang chạy (`pnpm run dev` hoặc `pnpm run start` ở cổng `3008`), chạy kiểm thử nhanh toàn luồng:

```bash
pnpm run test:smoke
```

## Đóng gói Docker (Multi-stage Standalone)

```bash
docker build \
  --build-arg NEXT_PUBLIC_APP_ENV=production \
  --build-arg NEXT_PUBLIC_APP_URL=https://mebisoft.example \
  --build-arg NEXT_PUBLIC_API_URL=/api/mock \
  -t mebisoft-bod-dashboard .

# Hoặc chạy trực tiếp qua Docker Compose:
docker compose up -d --build
```

## Tài liệu Kiến trúc & Coding Rules

- [`AGENTS.md`](./AGENTS.md): Bộ quy tắc bắt buộc cho lập trình viên và AI Agent.
- [`docs/architecture/README.md`](./docs/architecture/README.md): Cấu trúc 3 tầng & hướng dẫn tham chiếu Feature Mẫu Vàng (`src/features/projects/`).
