# Quy chuẩn Thiết kế Giao diện Chi tiết (FE Design System Specification)

> **TÀI LIỆU BẮT BUỘC ĐỌC ĐẦU TIÊN TRƯỚC KHI CHẠM VÀO BẤT KỲ FILE GIAO DIỆN NÀO.**
> Song hành cùng [`DESIGN.md`](../../DESIGN.md) và [`src/app/globals.css`](../../src/app/globals.css), tài liệu này khoá cứng toàn bộ thông số Frontend của **Mebisoft BOD Dashboard**.
> **Nguyên tắc tối thượng:** Cấm tuyệt đối Developer và AI Agent tự ý bịa thêm `font-size`, `font-weight`, `tracking`, `padding`, `margin`, `gap`, `border-radius`, màu sắc cứng (`#hex` / `slate-*` / `gray-*` / `sky-*`) hoặc viết mới component đã có trong `@/shared/components`. Chỉ khi một màn hình có **đặc thù nghiệp vụ thực sự khác biệt với phần chung** mới được phép viết riêng (và vẫn phải dùng đúng hệ Token bên dưới).

---

## 1. Hệ thống Font chữ (Font Family & Numeric Features)

| Vai trò                       | Biến CSS / Class Tailwind        | Font thực tế                                              | Quy định bắt buộc                                                                                                      |
| :---------------------------- | :------------------------------- | :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| **Font chính (UI & Tiêu đề)** | `font-sans` (`var(--font-sans)`) | **Be Vietnam Pro** (`400, 500, 600, 700, 800`)            | Dùng cho 100% tiêu đề, nhãn, nút bấm, bảng biểu, nội dung tiếng Việt & tiếng Anh. Không nạp thêm font trang trí thứ 3. |
| **Font mã định danh**         | `font-mono` (`var(--font-mono)`) | **JetBrains Mono** (`500, 600`)                           | Chỉ dùng cho mã dự án (`DAT-SOLAR-ERP`), mã AI Agent (`AGT-01`), nhãn ngôn ngữ (`VI` / `EN`).                          |
| **Chữ số thẳng cột**          | `tabular-nums`                   | `font-variant-numeric: tabular-nums`                      | **Bắt buộc 100%** trên mọi con số tiền tệ (`tỷ VNĐ`), phần trăm (`%`), số đếm KPI, tiến độ, ngày tháng và ô bảng.      |
| **Ngắt dòng thông minh**      | Mặc định qua `globals.css`       | `h1–h4 { text-wrap: balance }`, `p { text-wrap: pretty }` | Tự động cân bằng dòng tiêu đề; riêng slogan thương hiệu dùng `whitespace-nowrap` để giữ trọn 1 dòng.                   |

---

## 2. Thang Cỡ chữ · Độ đậm · Chiều cao dòng · Khoảng cách chữ (`Typography Ramp`)

Tuyệt đối chỉ sử dụng **7 nấc thang chuẩn** dưới đây — cấm dùng các giá trị tuỳ tiện như `text-[11px]`, `text-[13px]`, `text-[15px]`, `text-[19px]`, `text-[22px]`:

| Cấp độ (Role)                        | Cỡ chữ (`font-size`)             | Độ đậm (`font-weight`)                                                                | Chiều cao dòng (`leading`)                                                    | Giãn chữ (`tracking`)                                                              | Nơi áp dụng chuẩn                                                                                                                                                                                                                            |
| :----------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Hero Anchor Metric**            | `text-3xl` (`30px` / `1.875rem`) | `font-extrabold` (`800`)                                                              | `leading-tight` (`1.2`–`1.25`)                                                | `tracking-[-0.03em]`                                                               | Chỉ dành cho **Số Neo quan trọng nhất** trên màn hình (VD: Doanh thu `48,6 tỷ`, PnL `17,4 tỷ`, AI Completion `94,2%`).                                                                                                                       |
| **2. Page Title (`h1`) & Scale KPI** | `text-2xl` (`24px` / `1.5rem`)   | `font-bold` (`700`) hoặc `font-extrabold` (`800` cho tâm vòng Gauge)                  | `leading-tight` (`1.25`)                                                      | `tracking-[-0.025em]`                                                              | Tiêu đề trang `<Page title>` (`24px bold`), tâm biểu đồ tròn (`35,8%`), con số trên dải 4 thẻ KPI (`24`, `12`, `36`, `28`).                                                                                                                  |
| **3. Supporting Metric L1**          | `text-xl` (`20px` / `1.25rem`)   | `font-semibold` (`600`) hoặc `font-bold` (`700`)                                      | `leading-tight` (`1.25`)                                                      | `tracking-tight` (`-0.025em`)                                                      | Số đối chiếu lùi 1 bậc sau Hero Metric (VD: Chi phí `31,2 tỷ` dùng `font-semibold text-foreground/85`), Uptime `99,98%`, tiêu đề form Login.                                                                                                 |
| **4. Supporting Metric L2**          | `text-lg` (`18px` / `1.125rem`)  | `font-semibold` (`600`)                                                               | `leading-snug` (`1.375`)                                                      | `tracking-tight` (`-0.025em`)                                                      | Chỉ số mục tiêu so sánh (VD: Mục tiêu năm `32,0%`), chữ `Mebisoft` rút gọn.                                                                                                                                                                  |
| **5. Card Heading (`h2`/`h3`)**      | `text-base` (`16px` / `1rem`)    | `font-bold` (`700`)                                                                   | `leading-snug` (`1.375`)                                                      | `tracking-tight` (`-0.025em`)                                                      | Tiêu đề mọi Card báo cáo (`Hiệu quả tài chính`, `Biên lợi nhuận`, `Danh mục dự án`, tên Sản phẩm/Đối tác/Agent), giá trị ARR chính.                                                                                                          |
| **6. Standard Body & Controls**      | `text-sm` (`14px` / `0.875rem`)  | `400` / `500` / `600`                                                                 | `leading-normal` (`1.5`)                                                      | `tracking-normal` (`0em`)                                                          | Subtitle của `<Page>` (`max-w-[68ch]`), chữ trên viên thuốc Sidebar (`500` nghỉ / `600` chọn), ô dữ liệu bảng (`px-4 py-3.5`), Input, Select, Button.                                                                                        |
| **7. Metadata & Badge Floor**        | `text-xs` (`12px` / `0.75rem`)   | `500` (`font-medium`) / `600` (`font-semibold`) / `700` (`font-bold` cho nhãn in hoa) | `leading-snug` (`1.375`) hoặc `leading-relaxed` (`1.625` cho đoạn mô tả ngắn) | `0em` (thường) · `-0.02em` (slogan Mebisoft) · `0.05em`–`0.08em` (chữ `uppercase`) | **Sàn chữ tối thiểu của toàn hệ thống (`>=12px`)**: Phụ đề Card, nhãn KPI, `StatusBadge`, nút lọc kỳ, thời gian, Breadcrumb, tiêu đề cột bảng `<th>` (`uppercase tracking-wider`), nhóm Sidebar `ĐIỀU HÀNH` (`uppercase tracking-[0.08em]`). |

> **Ngoại lệ duy nhất dưới `12px`:** Chỉ cho phép `text-[10px]` trên **con số đếm tròn gắn góc chuông thông báo** (`5`, `9+`) và **nhãn trục toạ độ bên trong `<svg>` biểu đồ** (`text-[10px]` / `text-[11px]`). Tuyệt đối cấm dùng `<12px` cho `<p>`, `<span>` mô tả hay nhãn giao diện.

---

## 3. Khoảng cách Bố cục · Khoảng cách Thẻ · Padding & Margin (`Spatial System — 4px Grid`)

Mọi khoảng cách trong hệ thống đều bội số của `4px` (ngoại trừ các bước đệm vi tinh chỉnh `6px` = `1.5`, `10px` = `2.5`, `14px` = `3.5`):

### 3.1. Khung trang & Nhịp điệu dọc (Page & Vertical Cadence)

| Thành phần                                    | Class chuẩn                                                                           | Giá trị thực (`px` / `rem`) | Quy tắc sử dụng                                                                                                                 |
| :-------------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Khung nội dung `<main>`**                   | `mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-7`                                     | `16px` → `24px` → `28px`    | Khai báo duy nhất tại `(dashboard)/layout.tsx`. Các View con **không tự bọc thêm padding ngoài**.                               |
| **Khoảng cách `<Page>` Header → Thân**        | `space-y-6`                                                                           | `24px` (`1.5rem`)           | Khai báo sẵn trong `@/shared/components/layout/Page.tsx`.                                                                       |
| **Khoảng cách giữa các Vùng đọc lớn (Zones)** | `space-y-7` (Dashboard nhiều khối) / `space-y-5` hoặc `space-y-4` (Trang list/detail) | `28px` / `20px` / `16px`    | Tạo nhịp nghỉ mắt rõ ràng giữa các nhóm nội dung khác bản chất (VD: Khối Tài chính → Dải KPI → Bảng Dự án → Khối Hệ sinh thái). |
| **Khoảng cách các nút trên Header / Toolbar** | `gap-2.5` (nhóm chính) / `gap-2` (nhóm phụ)                                           | `10px` / `8px`              | Khoảng cách giữa các nút `AppButton`, bộ chọn kỳ, `NotificationBell`.                                                           |

### 3.2. Khoảng cách giữa các Thẻ (`Card Grid Gaps`)

| Loại lưới thẻ                                 | Class chuẩn | Giá trị thực       | Nơi áp dụng                                                                                                                                                                                                                      |
| :-------------------------------------------- | :---------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lưới Card phân tích / báo cáo lớn**         | `gap-5`     | `20px` (`1.25rem`) | Hàng Tài chính + Biên lợi nhuận (`lg:grid-cols-12 gap-5`), Hàng 3 trụ cột Hệ sinh thái (`lg:grid-cols-3 gap-5`).                                                                                                                 |
| **Lưới Card danh sách / KPI / Kanban / Form** | `gap-4`     | `16px` (`1rem`)    | Dải 4 thẻ KPI (`xl:grid-cols-4 gap-4`), danh sách Sản phẩm (`xl:grid-cols-3 gap-4`), AI Agent (`lg:grid-cols-2 gap-4`), Đối tác (`xl:grid-cols-3 gap-4`), cột Kanban (`xl:grid-cols-4 gap-4`), các ô Input trong Form (`gap-4`). |

### 3.3. Khoảng đệm bên trong Thẻ & Bảng (`Internal Card & Table Padding`)

| Loại Container                              | Padding chuẩn                                                                                           | Bo góc (`border-radius`)                   | Quy tắc nội bộ                                                                                                                       |
| :------------------------------------------ | :------------------------------------------------------------------------------------------------------ | :----------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **Card báo cáo trọng tâm & Form lớn**       | `p-6` (`24px`)                                                                                          | `rounded-2xl` (`16px`)                     | Dùng cho `FinancialPerformanceCard`, `ProfitMarginCard`, `PriorityPortfolioCard`, `EcosystemSummaryCards`, `ProjectCreateView` form. |
| **Card phần tử trong lưới danh sách**       | `p-5` (`20px`)                                                                                          | `rounded-2xl` (`16px`)                     | Dùng cho từng thẻ `Product`, `AiAgent`, `Partner`, thẻ chỉ số tab `ProjectFinanceTab`.                                               |
| **Thẻ KPI tóm tắt gọn (KPI Strip)**         | `px-5 py-4` (`20px × 16px`)                                                                             | `rounded-2xl` (`16px`)                     | Giữ chiều cao thanh thoát, icon tròn `size-10 rounded-full` bên trái, `gap-3.5` (`14px`).                                            |
| **Cột & Thẻ Kanban**                        | Cột `p-3.5` (`14px`, `rounded-2xl`), Thẻ `p-3.5` (`14px`, `rounded-xl`), cách nhau `space-y-3` (`12px`) | `16px` (cột) / `12px` (thẻ)                | Trường hợp duy nhất có thẻ nằm trong cột nền mờ `bg-muted/30` (vì bản chất bảng Kanban).                                             |
| **Bảng dữ liệu (`DataTable`)**              | Header `h-11 px-4` (`44px` cao, `16px` ngang) · Ô dữ liệu `px-4 py-3.5` (`16px × 14px`)                 | Khung ngoài `rounded-2xl` (`16px`)         | Tuyệt đối không tự dựng thẻ `<table>` mới cho màn danh sách khi đã có `DataTable`.                                                   |
| **Thanh lọc (`FilterToolbar`)**             | `p-3` (`12px`), `gap-3` (`12px`)                                                                        | `rounded-2xl` (`16px`)                     | Dùng chung 100% qua `FilterToolbar` + `FilterDrawer`; control trên thanh ngang cao đồng bộ `h-9` (`36px`).                           |
| **Ngăn kéo bên (`FilterDrawer` / `Sheet`)** | Header `px-6 py-4 pr-14` · Thân cuộn `px-6 py-5 space-y-5` · Chân `px-6 py-4 gap-2.5`                   | Mép dọc thẳng tắp, rộng `sm:max-w-[420px]` | **Cấm tuyệt đối để phần thân `px-0` sát vách!** 3 vùng Header / Body / Footer bắt buộc thẳng hàng trục dọc `24px` (`px-6`).          |
| **Hộp thoại xác nhận (`AlertDialog`)**      | Khung `p-6` (`24px`), chân `-mx-6 -mb-6 px-6 py-4 bg-muted/35 border-t`                                 | `rounded-2xl` (`16px`)                     | Nút hành động cao `h-9`, cách nhau `gap-2.5` (`10px`).                                                                               |
| **Màn hình Đăng nhập đơn lập**              | `p-8` (`32px`), `max-w-md`                                                                              | `rounded-3xl` (`24px`)                     | Dành riêng cho card xác thực giữa màn hình `(auth)/layout.tsx`.                                                                      |

### 3.4. Quy chuẩn Ô nhập liệu & Nhịp điệu Nhãn (`Form & Filter Control Geometry`)

- **Chiều cao đồng bộ tuyệt đối giữa `Input` và `SelectTrigger`**:
  - Trên thanh ngang `FilterToolbar` và trong `FormSection` nhiều cột: cao **`h-9` (`36px`)**, đệm ngang **`px-3.5` (`14px`)**, bo góc `rounded-lg` (`12px`).
  - Bên trong `FilterDrawer` xếp dọc (`layout="stacked"`): cao **`h-10` (`40px`)**, đệm ngang **`px-3.5` (`14px`)** để bấm/chạm thoáng tay trên ngăn kéo phải.
  - **Cấm dùng attribute selector độ ưu tiên cao** như `data-[size=default]:h-8` hoặc `data-[side=right]:sm:max-w-sm` trong `src/shared/ui/*` vì sẽ chặn `twMerge` ghi đè chiều cao / độ rộng từ component cha.
- **Tỷ lệ khoảng cách Nhãn → Ô nhập (`Gestalt Proximity`)**:
  - Trong `FilterDrawer` (`stacked`): Nhãn (`text-xs font-semibold text-foreground`) cách ô nhập `space-y-2` (`8px`), trong khi các nhóm trường cách nhau `space-y-5` (`20px` — tỷ lệ `2.5 : 1`).
  - Trong `FormSection`: Nhãn (`text-sm font-medium text-foreground`) cách ô nhập `space-y-1.5` (`6px`), các hàng/cột cách nhau `gap-4` (`16px`).
  - Cặp ô Từ ngày – Đến ngày trong Drawer dùng `grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3` kèm `tabular-nums` để không bao giờ tràn ngang trên màn hình hẹp.

### 3.5. Hình học Sidebar kiểu macOS (`Concentric Pill Geometry`)

- **Chế độ mở đầy đủ (`Expanded`)**:
  - Độ rộng `<aside>`: `w-fit`, padding ngoài `px-4 py-5` (`16px` trái = `16px` phải đối xứng tuyệt đối theo chiều dài dòng `Minh Bạch • Chuyên Nghiệp • Hiệu Quả`).
  - Khối `<nav>` và khối chân Sidebar bắt buộc gắn `w-full [contain:inline-size]` để không bao giờ đẩy phình độ rộng của slogan.
  - **Viên thuốc Menu (`Nav Pill`)**: Cao `40px` (`py-1.5 pl-1.5 pr-3.5 gap-2.5 rounded-full`), bên trong chứa vòng tròn icon đồng tâm `28px` (`size-7 rounded-full`) cách mép trái đúng `6px` (`pl-1.5`) để hai cung tròn chia sẻ chung một tâm (`6 + 14 = 20px`). Khoảng cách dọc giữa các viên thuốc là `space-y-2` (`8px`).
- **Chế độ thu gọn (`Collapsed Icon Rail` — `Ctrl+B`)**:
  - Độ rộng `<aside>`: `w-18` (`72px`), `px-2.5 py-5`, hiển thị logo vuông `mebisoft-icon.svg` (`size-10`) và các nút tròn `size-10 rounded-full` kèm Tooltip bên phải.

---

## 4. Hệ thống Màu sắc Hợp Mệnh Hỏa & Độ tương phản WCAG AA

Mọi màu sắc phải gọi qua **semantic token** (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary`, `bg-brand-soft`, `text-success`, `bg-warning`, `border-border`) — **cấm dùng màu lạnh `slate-*`, `gray-*`, `sky-*` hoặc gõ cứng mã hex trong component**:

| Token                   | Light Mode (Chủ đạo)            | Dark Mode (Hỗ trợ đầy đủ)         | Độ tương phản & Quy tắc dùng                                                                                                                                                      |
| :---------------------- | :------------------------------ | :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Logo gốc Mebisoft**   | `#FD3F00` (Đỏ Chu Sa gốc)       | `#FD3F00`                         | Chỉ dùng trong tài sản vector chính thức (`mebisoft-logo.svg`, `mebisoft-icon.svg`).                                                                                              |
| `--background`          | `#faf8f5` (Trắng ngà ấm)        | `#12100e` (Than đá ấm)            | Nền tổng thể của trang.                                                                                                                                                           |
| `--card` / `--sidebar`  | `#ffffff` (Trắng tinh)          | `#1a1714` / `#161311`             | Bề mặt Card, Bảng, Popover, Sidebar.                                                                                                                                              |
| `--foreground`          | `#1c1917` (`17.1:1`)            | `#fafaf9` (`17.8:1`)              | Chữ chính, tiêu đề, con số tiêu chuẩn.                                                                                                                                            |
| `--muted-foreground`    | `#635c55` (`>=5.7:1`)           | `#a8a29e` (`>=6.8:1`)             | Chữ phụ, nhãn mô tả, placeholder (đạt chuẩn AA trên cả nền `muted`).                                                                                                              |
| `--primary`             | `#c92a00` (`5.50:1` với `#fff`) | `#fb923c` (`7.8:1` với `#1c1917`) | Nút CTA chính, số lợi nhuận trọng tâm, tab/kỳ đang chọn, badge đếm thông báo.                                                                                                     |
| `--brand` / `--warning` | `#b45309` / `#d97706`           | `#fbbf24`                         | Điểm nhấn Vàng Đồng / Hổ Phách cho cột chi phí đối chiếu, dải chuyển sắc Gauge, cảnh báo.                                                                                         |
| `--brand-soft`          | `#fff2ec`                       | `#2b180c`                         | Nền nhạt cho icon tròn, hover menu viên thuốc, dòng thông báo chưa đọc.                                                                                                           |
| `--success`             | `#047857` (`5.48:1` trên trắng) | `#34d399` (`8.9:1` trên tối)      | Xanh Ngọc (_Mộc sinh Hỏa_) cho tăng trưởng dương (`+18,4%`), đường PnL, trạng thái `LIVE` / `Đúng tiến độ`. **Cấm dùng `text-emerald-600` trần** vì chỉ đạt `3.77:1` (< `4.5:1`). |
| `--border`              | `#e7e1da`                       | `#2c2723`                         | Viền mảnh `1px` của Card, Input và đường phân cách `divide-border`.                                                                                                               |

---

## 5. Các Quy tắc Cấm & Bắt buộc Tuyệt đối (Hard Guardrails)

1. **Cấm lồng Card trong Card (`No Nested Cards`)**: Bên trong một `.bg-card` đã có `border` và `rounded-2xl`, **cấm tuyệt đối** tạo thêm các thẻ con có `border` + `rounded-xl` để bọc từng chỉ số hay từng dòng danh sách. Bắt buộc dùng đường kẻ mảnh `1px` (`border-t`, `border-y`, `divide-x`, `divide-y divide-border/70`) và khoảng trắng.
2. **Bảo toàn 100% Logo, Slogan & Tiêu đề (`Anti-Truncation`)**: Tuyệt đối không đặt `truncate`, `text-ellipsis`, `line-clamp-1` lên `BrandMark`, slogan `Minh Bạch • Chuyên Nghiệp • Hiệu Quả`, nhãn menu Sidebar, tên chỉ số KPI hay bất kỳ thẻ `h1`–`h4` nào.
3. **Chuông Thông Báo Xuyên Suốt (`Global Notification Bell`)**: `NotificationBell` bắt buộc đi theo qua **tất cả các màn hình** thông qua `<Page>` (Desktop) và `MobileTopbar` (Mobile). Không tự vẽ nút chuông cục bộ ở từng màn.
4. **Cấm Eyebrow / Kicker trên đỉnh Heading & Cấm Emoji làm Icon**: Không đặt dòng chữ in hoa nhỏ phía trên `<h1>`; không dùng emoji cờ/biểu tượng (`🇻🇳`, `🇺🇸`, `🔥`...) thay cho icon SVG của `lucide-react`.
5. **Tái sử dụng trước — Ngoại lệ phải có lý do xác đáng**:
   - Mọi màn hình mới bắt buộc dựng từ bộ khung chuẩn trong `@/shared/components`: `<Page>`, `FilterToolbar`, `FilterDrawer`, `DataListView`, `DataTable`, `DataPagination`, `ViewModeToggle`, `StatusBadge`, `AppButton`, `AppSearchInput`, `InputField`, `MoneyField`, `SelectField`, `DatePickerField`, `TextareaField`, `SwitchField`, `EmptyState`, `ErrorState`.
   - **Chỉ được phép viết giao diện/style riêng** khi màn hình đó có cấu trúc trực quan đặc thù không tồn tại trong phần chung (ví dụ: sơ đồ biểu đồ SVG chuyên biệt, bảng điều phối thời gian thực riêng biệt) — và kể cả khi viết riêng vẫn **phải tuân thủ 100%** bảng Font, Size, Weight, Tracking, Gap, Padding và Color Token tại tài liệu này.
