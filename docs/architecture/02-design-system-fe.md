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

> **Ngoại lệ duy nhất dưới `12px`:** Chỉ cho phép `text-[10px]` trên **con số đếm tròn gắn góc chuông thông báo** (`5`, `9+`) và **nhãn trục toạ độ bên trong `<svg>` biểu đồ** (`text-[10px]` / `text-[11px]`), cùng **chú giải biểu đồ** (`DonutLegend`, `SeriesLegend` và các hàng chú giải dưới biểu đồ) dùng `text-[11px]` (BOD chốt 11/12/2026). Tuyệt đối cấm dùng `<12px` cho `<p>`, `<span>` mô tả hay nhãn giao diện.

---

## 3. Khoảng cách Bố cục · Khoảng cách Thẻ · Padding & Margin (`Spatial System — 4px Grid`)

Mọi khoảng cách trong hệ thống đều bội số của `4px` (ngoại trừ các bước đệm vi tinh chỉnh `6px` = `1.5`, `10px` = `2.5`, `14px` = `3.5`):

### 3.1. Khung trang & Nhịp điệu dọc (Page & Vertical Cadence)

| Thành phần                                    | Class chuẩn                                                                           | Giá trị thực (`px` / `rem`) | Quy tắc sử dụng                                                                                                                 |
| :-------------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Khung nội dung `<main>`**                   | `mx-auto w-full max-w-[1440px] p-4`                                                   | `16px` (mọi màn)            | Khai báo duy nhất tại `(dashboard)/layout.tsx`. Các View con **không tự bọc thêm padding ngoài**.                               |
| **Khoảng cách `<Page>` Header → Thân**        | `space-y-6`                                                                           | `24px` (`1.5rem`)           | Khai báo sẵn trong `@/shared/components/layout/Page.tsx`.                                                                       |
| **Khoảng cách giữa các Vùng đọc lớn (Zones)** | `space-y-7` (Dashboard nhiều khối) / `space-y-5` hoặc `space-y-4` (Trang list/detail) | `28px` / `20px` / `16px`    | Tạo nhịp nghỉ mắt rõ ràng giữa các nhóm nội dung khác bản chất (VD: Khối Tài chính → Dải KPI → Bảng Dự án → Khối Hệ sinh thái). |
| **Khoảng cách các nút trên Header / Toolbar** | `gap-2.5` (nhóm chính) / `gap-2` (nhóm phụ)                                           | `10px` / `8px`              | Khoảng cách giữa các nút `AppButton`, bộ chọn kỳ, `NotificationBell`.                                                           |

### 3.2. Khoảng cách giữa các Thẻ (`Card Grid Gaps`)

| Loại lưới thẻ                                 | Class chuẩn | Giá trị thực       | Nơi áp dụng                                                                                                                                                                                                                      |
| :-------------------------------------------- | :---------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lưới Card phân tích / báo cáo lớn**         | `gap-5`     | `20px` (`1.25rem`) | Hàng Tài chính + Biên lợi nhuận (`lg:grid-cols-12 gap-5`), Hàng 3 trụ cột Hệ sinh thái (`lg:grid-cols-3 gap-5`).                                                                                                                 |
| **Lưới Card danh sách / KPI / Kanban / Form** | `gap-4`     | `16px` (`1rem`)    | Dải 4 thẻ KPI (`xl:grid-cols-4 gap-4`), danh sách Sản phẩm (`xl:grid-cols-3 gap-4`), AI Agent (`lg:grid-cols-2 gap-4`), Đối tác (`xl:grid-cols-3 gap-4`), cột Kanban (`xl:grid-cols-4 gap-4`), các ô Input trong Form (`gap-4`). |

### 3.3. Khoảng đệm bên trong Thẻ & Bảng (`Internal Card & Table Padding`)

| Loại Container                                                                   | Padding chuẩn                                                                                           | Bo góc (`border-radius`)                                         | Quy tắc nội bộ                                                                                                                                                                                                                                                                                                |
| :------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Card báo cáo trọng tâm & Form lớn**                                            | `p-4` (`16px`)                                                                                          | `rounded-2xl` (`16px`)                                           | Dùng cho `FinancialPerformanceCard`, `ProfitMarginCard`, `PriorityPortfolioCard`, `EcosystemSummaryCards`, `ProjectCreateView` form.                                                                                                                                                                          |
| **Card phần tử trong lưới danh sách**                                            | `p-5` (`20px`)                                                                                          | `rounded-2xl` (`16px`)                                           | Dùng cho từng thẻ `Product`, `AiAgent`, `Partner`, thẻ chỉ số tab `ProjectFinanceTab`.                                                                                                                                                                                                                        |
| **Thẻ KPI tóm tắt gọn (KPI Strip)**                                              | `px-4 py-3.5` (`16px × 14px`)                                                                           | `rounded-2xl` (`16px`)                                           | Nền trắng phẳng `bg-card`, viền `border-border`, không đổ gradient; hàng trên icon trơn nhỏ (`size-4`) + nhãn (`text-xs text-muted-foreground`), dưới là giá trị đậm và delta — canh top.                                                                                                                     |
| **Cột & Thẻ Kanban**                                                             | Cột `p-3.5` (`14px`, `rounded-2xl`), Thẻ `p-3.5` (`14px`, `rounded-xl`), cách nhau `space-y-3` (`12px`) | `16px` (cột) / `12px` (thẻ)                                      | Trường hợp duy nhất có thẻ nằm trong cột nền mờ `bg-muted/30` (vì bản chất bảng Kanban).                                                                                                                                                                                                                      |
| **Bảng dữ liệu (`DataTable`)**                                                   | Header `h-11 px-4` (`44px` cao, `16px` ngang) · Ô dữ liệu `px-4 py-3.5` (`16px × 14px`)                 | Khung ngoài `rounded-2xl` (`16px`)                               | **Legacy** — chỉ còn ở màn chưa chuyển sang Item-First; không thêm `DataTable` hay tự dựng `<table>` mới cho màn danh sách. Cột thao tác cuối cùng (`…` / `RowActionsMenu`) bắt buộc đặt `id: "actions"` để luôn ghim cứng `sticky right-0` bên phải, không bao giờ bị trôi mất khi thu hẹp độ rộng màn hình. |
| **Thanh lọc (`FilterToolbar`)**                                                  | `p-3` (`12px`), `gap-3` (`12px`)                                                                        | `rounded-2xl` (`16px`)                                           | Dùng chung 100% qua `FilterToolbar` + `FilterDrawer`; control trên thanh ngang cao đồng bộ `h-9` (`36px`).                                                                                                                                                                                                    |
| **Ngăn kéo bên (`FilterDrawer` / `FormDrawer` / `DetailSheet` / `Sheet` right)** | Header `px-6 py-4 pr-14` · Thân cuộn `px-6 py-5 space-y-5` · Chân `px-6 py-4 gap-2.5`                   | Mép dọc thẳng tắp, rộng cố định **`sm:max-w-[578px]`** (`578px`) | **Drawer Width Rule:** mọi ngăn kéo phải bên toàn dự án cùng `578px` (mobile `w-full`). Cấm tự đặt `420` / `460` / `480` / `50vw`. **Cấm thân `px-0` sát vách** — Header / Body / Footer thẳng hàng `px-6`. Key–value read-only dùng `InfoFieldList` (§3.7).                                                  |
| **Item danh sách (Item-First List, CEO direction)**                              | `p-5` (`20px`), lưới `grid-cols-1 gap-4 lg:grid-cols-2`                                                 | `rounded-2xl` (`16px`)                                           | Thay table cho màn danh sách. Mỗi item tối đa 1 số neo, 1 biểu đồ so sánh và 1 nhãn cảnh báo. Bấm item vào thẳng trang chi tiết (không sheet xem nhanh). `DetailSheet` / drawer chỉ dùng cho UI tạo mới (và form sửa dạng drawer sẵn có).                                                                     |
| **Hộp thoại xác nhận (`AlertDialog`)**                                           | Khung `p-6` (`24px`), chân `-mx-6 -mb-6 px-6 py-4 bg-muted/35 border-t`                                 | `rounded-2xl` (`16px`)                                           | Nút hành động cao `h-9`, cách nhau `gap-2.5` (`10px`).                                                                                                                                                                                                                                                        |
| **Màn hình Đăng nhập đơn lập**                                                   | `p-8` (`32px`), `max-w-md`                                                                              | `rounded-3xl` (`24px`)                                           | Dành riêng cho card xác thực giữa màn hình `(auth)/layout.tsx`.                                                                                                                                                                                                                                               |

### 3.4. Quy chuẩn Ô nhập liệu & Nhịp điệu Nhãn (`Form & Filter Control Geometry`)

- **Chiều cao đồng bộ tuyệt đối giữa `Input` và `SelectTrigger`**:
  - Trên thanh ngang `FilterToolbar` và trong `FormSection` nhiều cột: cao **`h-9` (`36px`)**, đệm ngang **`px-3.5` (`14px`)**, bo góc `rounded-lg` (`12px`).
  - Bên trong `FilterDrawer` xếp dọc (`layout="stacked"`): cao **`h-10` (`40px`)**, đệm ngang **`px-3.5` (`14px`)** để bấm/chạm thoáng tay trên ngăn kéo phải.
  - **Cấm dùng attribute selector độ ưu tiên cao** như `data-[size=default]:h-8` hoặc `data-[side=right]:sm:max-w-sm` trong `src/shared/ui/*` vì sẽ chặn `twMerge` ghi đè chiều cao / độ rộng từ component cha.
- **Tỷ lệ khoảng cách Nhãn → Ô nhập (`Gestalt Proximity`)**:
  - Trong `FilterDrawer` (`stacked`): Nhãn (`text-xs font-semibold text-foreground`) cách ô nhập `space-y-2` (`8px`), trong khi các nhóm trường cách nhau `space-y-5` (`20px` — tỷ lệ `2.5 : 1`).
  - Trong `FormSection`: Nhãn (`text-sm font-medium text-foreground`) cách ô nhập `space-y-1.5` (`6px`), các hàng/cột cách nhau `gap-4` (`16px`).
  - Cặp ô Từ ngày – Đến ngày trong Drawer dùng `grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3` kèm `tabular-nums` để không bao giờ tràn ngang trên màn hình hẹp.

### 3.5. Nút hành động — Viên thuốc Capsule (`The Capsule Action Rule`)

Apple HIG vẽ nút bấm là **capsule**: bo góc bằng một nửa chiều cao, hai đầu là nửa hình tròn. Ảnh minh hoạ trên trang Buttons dùng nền gradient chỉ để làm nổi control — **không copy gradient đó**. Màu nút vẫn bám token Emerald / viền sage / Crimson đã khoá ở mục 4.

Lý do senior, và là luật cho mọi màn mới:

1. **Một hình học cho mọi nút bấm.** `Button` và `AppButton` luôn `rounded-full`. Cấm đưa `rounded-lg` trở lại primitive. Sidebar, chuông, và CTA header cùng một họ viên thuốc — người dùng không phải học hai ngôn ngữ bo góc.
2. **Hình tách vai trò, chiều cao thì chung.** Ô nhập / Select giữ `rounded-lg` (`12px`) vì chúng _chứa dữ liệu_. Nút _thực hiện hành động_ là capsule. Trên `FilterToolbar` cả hai cao `h-9` (`36px`) để thẳng hàng, nhưng khác bán kính để mắt tìm thấy nút mà không cần đậm màu hơn. **Ngoại lệ duy nhất — trang Đăng nhập / Đổi mật khẩu (`(auth)/login`, `LoginView`):** ô nhập là capsule `rounded-full px-4` (class `auth-glass-input`) để đồng bộ với nút Đăng nhập trên thẻ kính, theo chỉ đạo chủ dự án. Không nhân rộng ngoại lệ này sang form trong dashboard.
3. **Ba kiểu, một cỡ trong cùng một vùng.**
   - **Prominent** (`variant` mặc định): nền `--primary` `#0c8253`, chữ trắng, `font-semibold`. Một nút mỗi header (`Tạo dự án`, `Lưu`).
   - **Bordered** (`outline`): viền `1px` `--border`, nền canvas, `font-medium`. Hành động phụ (`Xuất báo cáo`, Quay lại, Xoá bộ lọc).
   - **Plain** (`ghost`): không khung, **chỉ** dùng cho nút chỉ có icon và có `aria-label` (chuông, `…` cuối dòng, thùng rác gỡ dòng, `×` xoá giá trị, icon lịch, mép sidebar) — hình tròn cùng chiều cao hàng xóm.
   - **Cấm hành động dạng chữ trơn.** Mọi hành động có nhãn chữ (Thêm lĩnh vực, Bỏ chọn tất cả, Hôm nay, Xoá ngày, Đánh dấu đã đọc…) phải là `AppButton` có khung capsule: Prominent cho hành động chính duy nhất của vùng, Bordered (`outline`) cho các hành động còn lại — kể cả bên trong popover/drawer. Chữ màu không khung chỉ dành cho **điều hướng** sang trang khác (breadcrumb, tên bản ghi trong danh sách), không dùng cho hành động.
4. **Đệm quang học ở hai đầu capsule, và icon cùng đường giữa với chữ.** Cao `36px` thì padding ngang `16px` (`px-4`), icon cách chữ `8px` (`gap-2`). Padding `10px` làm cung tròn cắt vào nhãn. Nhãn dùng `leading-none`: icon và chữ nằm trong một cụm `inline-flex items-center`, căn theo thân chữ chứ không theo line-box `20px` (line-box đó đẩy dấu tiếng Việt lên và làm icon trông cao hơn chữ). Cỡ gọn cho phân trang: `h-8` (`32px`), `px-3.5`, `text-xs`. Chân `FilterDrawer` và nút Đăng nhập full-width: `h-10` (`40px`), `px-5`. Không thêm bậc cao nào khác.
5. **Control phân đoạn** (`Bảng | Kanban`, `Tháng | Quý | Năm`) là track capsule cao `36px` chứa các đoạn capsule. Không dựng lại thành hàng chữ nhật bo `12px`.
6. **Nút hành động Header trên Mobile (`<640px`, VD `375px`):** Trong `<Page actions={...}>`, các nút hành động (`AppButton` / `Link`) bắt buộc xếp **mỗi nút 1 hàng `w-full`** (`flex-col gap-2.5 [&>button]:w-full`) trên màn hình nhỏ và tự động thu gọn về hàng ngang (`sm:flex-row sm:[&>button]:w-auto`) từ `>=640px` trở lên — áp dụng đồng bộ qua `Page.tsx` cho toàn bộ dự án.
7. **Thanh hành động trang dính khi cuộn (`Sticky Page Action Bar`):** Khi `<Page>` có `actions`, cả cụm tiêu đề + nhãn trạng thái + các nút (`Quay lại`, `Xoá`, `Lưu thay đổi`…) dính ngay dưới topbar khi người dùng cuộn xuống (`sm:sticky sm:top-14 lg:top-16 z-20`, nền `bg-background/90 backdrop-blur-sm`, tràn ra mép `main` bằng `sm:-mx-4 sm:px-4 sm:py-2`) để luôn bấm được Lưu/Xoá mà không phải cuộn ngược lên. `Page.tsx` tự áp dụng cho mọi màn — đặt nhãn trạng thái và mọi hành động cấp trang vào `actions`, không dựng thanh nút riêng ở cuối trang và không thêm footer Lưu dính thứ hai. Dưới `640px` thanh **không** dính vì các nút xếp dọc full-width sẽ che nửa màn hình.
8. **Tiêu đề nhóm dính khi cuộn (`Sticky Section Header`):** Trên màn dài chia nhóm có tiêu đề (Tổng quan điều hành `/`, dựng bằng `OverviewGroup`; `/overview/hr` và `/overview/general` chủ ý KHÔNG có thanh tiêu đề nhóm, chỉ sắp xếp các khối dưới tiêu đề trang), thanh tiêu đề của nhóm đang đọc dính ngay dưới thanh hành động trang để người dùng luôn biết đang xem phần nào; hết nhóm thì tiêu đề nhóm kế tiếp tiếp quản. Vị trí dính: `top-14` (<640px, thanh trang không dính), **không dính** ở 640–767px (thanh trang có thể xuống 2 dòng và che mất), `md:top-28` (768–1023px = topbar 56px + thanh trang 56px), `lg:top-30` (≥1024px = topbar 64px + thanh trang 56px). Giữ nền `bg-background/90 backdrop-blur-sm` và `z-10` (thấp hơn thanh trang `z-20`, topbar `z-40`). Dùng lại `OverviewGroup`, không tự dựng thanh dính khác; đổi chiều cao thanh trang thì đổi các mức này cùng lúc.

### 3.6. Hình học Viên thuốc iOS/macOS & Màu sắc Sidebar (`Concentric Pill Geometry`)

- **Chế độ mở đầy đủ (`Expanded`)**:
  - Độ rộng `<aside>`: `w-fit`, padding ngoài `px-4 py-5` (`16px` trái = `16px` phải đối xứng tuyệt đối theo chiều dài dòng `Minh Bạch • Chuyên Nghiệp • Hiệu Quả`).
  - Khối `<nav>` và khối chân Sidebar bắt buộc gắn `w-full [contain:inline-size]` để không bao giờ đẩy phình độ rộng của slogan.
  - **Viên thuốc Menu (`Nav Pill` chuẩn iOS/macOS)**: Cao `40px` (`py-1.5 pl-1.5 pr-3.5 gap-2.5 rounded-full border`), bên trong chứa vòng tròn icon đồng tâm `28px` (`size-7 rounded-full`) cách mép trái đúng `6px` (`pl-1.5`), khoảng cách dọc `space-y-2` (`8px`):
    - **Đang chọn (`Active`)**: Viền cam đào dịu `#ffd8c7`, nền đào phớt `#fff5f0`, vòng icon `#ffe8de`, chữ & icon cam đỏ tươi `#f53d00` (`font-semibold`).
    - **Chưa chọn (`Idle`)**: Viền mảnh `border-border/85` trên nền `bg-background/55` (hover sang `#fff7f3` viền `#ffd8c7`), chữ xám-lục đậm `#526259`, vòng icon cam phấn `#f19768` / vàng phấn `#efbe61`.
- **Chế độ thu gọn (`Collapsed Icon Rail` — `Ctrl+B`)**:
  - Độ rộng `<aside>`: `w-18` (`72px`), `px-2.5 py-5`, hiển thị logo vuông `mebisoft-icon.svg` (`size-10`) và các nút tròn `size-10 rounded-full border` kèm Tooltip bên phải.

### 3.7. Khối key–value trong Drawer / Sheet (`InfoFieldList Rule`)

Khối đọc-only dạng **nhãn | giá trị** bên trong ngăn kéo phải đồng bộ một ngữ pháp duy nhất qua **`InfoFieldList`** (`@/shared/components/data-display/InfoFieldList`):

| Quy tắc                   | Chi tiết bắt buộc                                                                                                                                                                                            |
| :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phạm vi**               | **Chỉ** `DetailSheet` / Drawer **view (read-only)** — ví dụ sheet tài liệu nguồn BOD Sales, sheet hồ sơ KH trên `/saas/[id]`, `RecordPreviewSheet`.                                                          |
| **Cấm trên page**         | **Không** thay khối key–value / hồ sơ trên `SectionCard` của trang chi tiết (Lead/Opty/Customer 360, Project 360, Product 360, card funnel…) bằng `InfoFieldList`.                                           |
| **Cấm trong create/edit** | Drawer tạo/sửa vẫn dùng form fields (`InputField`, `SelectField`, …) — không dùng `InfoFieldList`.                                                                                                           |
| **Bố cục hàng**           | `[icon lucide size-4] nhãn` \| `giá trị` — một hàng ngang `flex items-center gap-4`, cột nhãn cố định `w-40` (đổi qua `labelWidthClassName` khi nhãn dài hơn), giá trị `flex-1`.                             |
| **Nhịp dọc đều**          | Mọi hàng **cùng** `py-3` — **cấm** `first:pt-0 last:pb-0` (làm hàng đầu/cuối mỏng hơn hàng giữa). Ngăn cách bằng `divide-y` trên `<dl>`; **không** bọc thêm `border-y` ngoài làm khoảng trên/dưới lệch.      |
| **Typography**            | Nhãn `text-sm text-muted-foreground`; giá trị `text-sm font-semibold text-foreground tabular-nums`; tên tệp trong list giữ `text-sm` + wrap (`break-all` / `wrap-break-word`), **không** hạ xuống `text-xs`. |
| **Tái sử dụng**           | Cấm tự viết `<dl>` `justify-between` / padding lệch trong feature — luôn import `InfoFieldList` từ `@/shared/components`.                                                                                    |

---

## 4. Hệ thống Màu sắc Emerald Jade & Cam Mebisoft (Chuẩn WCAG AA)

Bảng màu bám sát thiết kế gốc `design-dashboard` và đã được tinh chỉnh bằng **Impeccable Contrast Audit** (làm sáng dịu sắc xanh rừng đậm `#076b42` sang **Xanh Ngọc Tươi `#0c8253`** kết hợp dải chuyển sắc `#18a36b → #3cc089`, đồng thời nâng độ rõ của chữ phụ `#839087` lên `#54655c` để đạt chuẩn tương phản WCAG AA `>=4.5:1` trên mọi nền):

| Token                       | Light Mode (Chủ đạo)               | Dark Mode (Hỗ trợ đầy đủ)          | Độ tương phản & Quy tắc dùng                                                                                                  |
| :-------------------------- | :--------------------------------- | :--------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| **Logo gốc Mebisoft**       | `#FD3F00` (Cam Đỏ thương hiệu)     | `#FD3F00`                          | Dành riêng cho tài sản vector thương hiệu chính thức (`mebisoft-logo.svg`, `mebisoft-icon.svg`).                              |
| `--background`              | `#f4f7f5` (Trắng sương bạc hà)     | `#0f1713` (Đen rừng sâu)           | Nền tổng thể của trang, nhẹ mắt và tách bạch với Card trắng.                                                                  |
| `--card` / `--sidebar`      | `#ffffff` (Trắng tinh)             | `#16211c` / `#131d18`              | Bề mặt Card, Bảng, Popover, Sidebar.                                                                                          |
| `--foreground`              | `#17251e` (`15.91:1`)              | `#f2f7f4` (`15.28:1`)              | Chữ chính, tiêu đề, con số tiêu chuẩn.                                                                                        |
| `--muted-foreground`        | `#54655c` (`6.19:1` trên trắng)    | `#9cb0a5` (`7.23:1` trên tối)      | Chữ phụ, nhãn mô tả, placeholder (tinh chỉnh từ `#839087` để đạt chuẩn AA `>=5.4:1` trên cả nền `muted`).                     |
| `--primary`                 | `#0c8253` (`4.85:1` với `#fff`)    | `#34d399` (`8.92:1` với `#0c1f17`) | Xanh Ngọc Tươi (dịu & sáng hơn `#076b42` gốc): Nút CTA chính, kỳ `Năm`, tiến độ, AI `94,2%`, vòng tròn icon menu đang chọn.   |
| `--accent` / `--brand-soft` | `#eaf6ef` (`5.65:1` với `#096e46`) | `#16382a` / `#143326`              | Nền xanh bạc hà dịu nhẹ đúng bản thiết kế cho viên thuốc Sidebar đang chọn (`Tổng quan`), icon box trang con, badge `+18,4%`. |
| `--brand` / `--chart-3`     | `#ec6f2d` / `#fb6b3d` / `#f26a3d`  | `#ff7849`                          | Cam tươi nguyên bản từ file thiết kế (icon SVG `#ec6f2d`, đường `PnL` `#fb6b3d`, badge chuông `#f26a3d`).                     |
| `--warning` / `--chart-2`   | `#e09112` / biểu đồ `#ffd17e`      | `#f4b942` / `#ffd17e`              | Vàng tươi nguyên bản cho cột `Chi phí` (`#ffb340` / `#ffd17e`) và trạng thái `Cần theo dõi` (`#fff5df`).                      |
| `--success`                 | `#0c8253` (`4.85:1` trên trắng)    | `#34d399` (`8.61:1` trên tối)      | Xanh Ngọc cho tăng trưởng dương (`+18,4%`), trạng thái `LIVE` / `Đúng tiến độ`, `99,98%` Uptime.                              |
| `--border`                  | `#e1e8e3`                          | `#26362e`                          | Viền mảnh `1px` của Card, Input và đường phân cách `divide-border`.                                                           |
| `--chart-6`                 | `#b5473c` (Đỏ gạch)                | `#d9625a`                          | Màu phân loại thứ 4 của biểu đồ. KHÔNG phải `--destructive` (đỏ báo lỗi) — không dùng thay cho nhau.                          |

### Thứ tự màu biểu đồ (BOD chốt 10/12/2026)

Mọi biểu đồ phân loại (lát donut, cột, đường) lấy màu từ **một bảng duy nhất** `CHART_PALETTE` ở `src/shared/config/chart-palette.ts`, theo đúng thứ tự ưu tiên:

| Vị trí | Màu        | Token                |
| ------ | ---------- | -------------------- |
| 1      | Xanh lá    | `--chart-1`          |
| 2      | Cam        | `--chart-3`          |
| 3      | Vàng       | `--chart-2`          |
| 4      | Đỏ gạch    | `--chart-6`          |
| 5      | Xanh dương | `--chart-4`          |
| 6      | Tím        | `--chart-5`          |
| 7      | Xám        | `--muted-foreground` |

- Chuỗi/lát thứ N dùng `CHART_PALETTE[N]`. Không khai báo mảng màu riêng trong feature, không viết `"var(--chart-N)"` trực tiếp cho chuỗi phân loại.
- Số của token (`--chart-2`, `--chart-3`…) **không** phải thứ tự ưu tiên — thứ tự nằm ở `CHART_PALETTE`.
- Cùng một đối tượng giữ cùng màu trên các màn: Doanh thu / Thực thu = xanh lá, Chi phí / Thực chi = cam, Lợi nhuận trên biểu đồ cột-đường = vàng; mảng Dự án = xanh lá, SaaS = cam, CĐS = vàng.
- Nhóm gộp "Khác" / chưa phân loại dùng xám (`CHART_OTHER_COLOR`).
- **Ngoại lệ (không theo thứ tự):** màu mang nghĩa trạng thái hoặc tiến trình — `--success` / `--warning` / `--destructive`, Đúng tiến độ / Cần theo dõi / Chậm, các bước phễu CRM, tuyển mới / nghỉ việc — và tông `info` xanh dương của icon/nhãn.
- Kiểm tra khi đổi bảng màu: cặp liền kề phải phân biệt được với người mù màu; vàng và cam có độ tương phản thấp trên nền trắng nên biểu đồ luôn phải có chú giải kèm số.

### Bố cục donut: dùng chung và ngoại lệ (BOD chốt 14/12/2026)

| Nhóm                      | Component                                                                                                                                                                                    | Bố cục                                                                                                                                                                                                                                          |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dùng chung**            | `StructureDonutCard`, `ExecutivePnlDonutCard` (Điều Hành, Kinh Doanh), `LegendDonutCard` (Dự Án), `SaasCustomerStatusPanel` (SaaS), `CrmStatusBreakdownSection` (CRM), `GeneralMixDonutCard` | Vòng và chú giải `DonutLegend` **cạnh nhau 6:6** từ `sm` (640px) trở lên; dưới `sm` (mobile) chú giải **xuống dưới vòng**, rộng hết card để tên không bị cắt.                                                                                   |
| **Viết riêng (ngoại lệ)** | `HrDonutCard` — chỉ màn 1.2 Nhân Sự                                                                                                                                                          | Vòng **luôn ở trên** (cỡ cố định `w-40`), chú giải **bên dưới chia đôi 6-6** (`@min-[17rem]`: 2 cột, hẹp hơn: 1 cột). Dòng chỉ số phụ (Nghỉ Việc, Lương TB) nằm riêng, rộng hết card ở cuối. Theo ý sếp: "dưới vòng tròn, chia 6-6 hoặc 4-4-4". |

- `HrDonutCard` khác thiết kế có chủ đích; **không "đồng bộ" nó về bố cục dùng chung** và không sửa `DonutLegend` dùng chung để phục vụ riêng màn này.
- Thêm bố cục biểu đồ riêng mới thì ghi vào bảng này để agent sau biết đó là ngoại lệ, không phải lỗi.

---

## 5. Các Quy tắc Cấm & Bắt buộc Tuyệt đối (Hard Guardrails)

1. **Cấm lồng Card trong Card (`No Nested Cards`)**: Bên trong một `.bg-card` đã có `border` và `rounded-2xl`, **cấm tuyệt đối** tạo thêm các thẻ con có `border` + `rounded-xl` để bọc từng chỉ số hay từng dòng danh sách. Bắt buộc dùng đường kẻ mảnh `1px` (`border-t`, `border-y`, `divide-x`, `divide-y divide-border/70`) và khoảng trắng.
2. **Bảo toàn 100% Logo, Slogan & Tiêu đề (`Anti-Truncation`) + Quy tắc 3 chấm Hiện Đầy Đủ Khi Hover (`Ellipsis Hover Disclosure`)**:
   - Tuyệt đối không đặt `truncate`, `text-ellipsis`, `line-clamp-1` lên `BrandMark`, slogan `Minh Bạch • Chuyên Nghiệp • Hiệu Quả`, nhãn menu Sidebar, tên chỉ số KPI hay bất kỳ thẻ `h1`–`h4` nào.
   - Với các đoạn **mô tả dài, ghi chú hoặc dữ liệu phụ** trong ô bảng / thẻ mobile bắt buộc phải cắt bớt bằng dấu `...` vì không đủ chỗ: **cấm dùng `line-clamp-*` hoặc `truncate` trần** — bắt buộc dùng component chung **`TruncatedText`** (`@/shared/components`, `lines={1 | 2 | 3}`) để khi người dùng hover chuột vào phần bị cắt `...` thì hệ thống luôn bật `Tooltip` hiển thị **đầy đủ 100% thông tin gốc** (và tự tắt Tooltip nếu câu ngắn hiển thị trọn vẹn).
3. **Chuông Thông Báo Xuyên Suốt (`Global Notification Bell`)**: `NotificationBell` bắt buộc đi theo qua **tất cả các màn hình** thông qua `<Page>` (Desktop) và `MobileTopbar` (Mobile). Không tự vẽ nút chuông cục bộ ở từng màn.
4. **Cấm Eyebrow / Kicker trên đỉnh Heading & Cấm Emoji làm Icon**: Không đặt dòng chữ in hoa nhỏ phía trên `<h1>`; không dùng emoji cờ/biểu tượng (`🇻🇳`, `🇺🇸`, `🔥`...) thay cho icon SVG của `lucide-react`.
5. **Khung tải dữ liệu khớp bố cục (`Zero-CLS Skeleton Loading`)**:
   - Mọi màn hình gọi API (`query.isLoading`) và route `Suspense` / `loading.tsx` bắt buộc hiển thị **Skeleton khớp đúng hình học thật của màn hình đó** từ `@/shared/components`: `DashboardSkeleton` (4 vùng Dashboard), `TableSkeleton` (bảng dữ liệu + phân trang), `KanbanSkeleton` (4 cột Kanban), `DataCardSkeleton` (`columns={2 | 3 | 4}`), `DetailFormSkeleton` (thanh sức khoẻ + tab + form), `NotificationListSkeleton` (chuông thông báo).
   - **Cấm dùng vòng xoay `Spinner` treo giữa màn trắng** và **cấm dùng chung một skeleton lệch số cột** gây giật bố cục (`CLS`) khi BE trả dữ liệu về. Hiệu ứng ánh sáng quét ngang dùng `.ds-skeleton` (`--skeleton-base` → `--skeleton-highlight` tông đá ấm, tự tắt chuyển động khi bật `prefers-reduced-motion`).
6. **Quy tắc Item-First (`Item-First List Rule`, CEO direction — khớp `AGENTS.md`)**:
   - Mọi màn hình danh sách (Dashboard tổng quan, `Sản phẩm`, `Dự án`, `Đối tác`, `Người dùng`, `Vai trò`, `Lĩnh vực`, Audit log, AI usage...) **hiển thị bản ghi dạng item (thẻ/khối), không dùng bảng**: lưới `grid-cols-1` trên mobile, `lg:grid-cols-2` trên desktop, `gap-4`, mỗi item `p-5 rounded-2xl`. Wrapper của section **không viền**; không lồng card có viền trong card có viền. Danh sách phân trang vẫn dùng `DataPagination` (mặc định `pageSize = 10`, tập `[10, 20, 50]`).
   - **Cấm thêm `DataTable` vào màn danh sách mới** và cấm nút chuyển đổi `Thẻ | Bảng` (`ViewModeToggle` chỉ dành riêng cho màn hình có quy trình kéo/chuyển cột trạng thái như `Dự án` dạng Kanban). `DataTable` chỉ còn ở các màn chưa được chuyển đổi (legacy).
   - Mỗi item chỉ có tối đa 1 số neo, 1 thanh/biểu đồ so sánh và 1 nhãn cảnh báo. Bấm item **vào thẳng trang chi tiết** (Direct Detail Rule trong `AGENTS.md`) — không mở sheet xem nhanh bên phải; `DetailSheet` / drawer chỉ cho UI tạo mới (và form sửa dạng drawer sẵn có). Dữ liệu nhiều cột để ở trang chi tiết, tránh cuộn ngang trên mobile.
7. **Tái sử dụng trước — Ngoại lệ phải có lý do xác đáng**:
   - Mọi màn hình mới bắt buộc dựng từ bộ khung chuẩn trong `@/shared/components`: `<Page>`, `FilterToolbar`, `FilterDrawer`, `DataListView`, `DataPagination`, `ViewModeToggle`, `StatusBadge`, `AppButton`, `AppSearchInput`, `InfoFieldList` (chỉ Drawer/Sheet read-only — §3.7), `DetailSheet`, `FormDrawer`, `InputField`, `MoneyField`, `SelectField`, `DatePickerField`, `TextareaField`, `SwitchField`, `EmptyState`, `ErrorState`, `DashboardSkeleton`, `TableSkeleton`, `KanbanSkeleton`, `DataCardSkeleton`, `DetailFormSkeleton`.
   - **Chỉ được phép viết giao diện/style riêng** khi màn hình đó có cấu trúc trực quan đặc thù không tồn tại trong phần chung (ví dụ: sơ đồ biểu đồ SVG chuyên biệt, bảng điều phối thời gian thực riêng biệt) — và kể cả khi viết riêng vẫn **phải tuân thủ 100%** bảng Font, Size, Weight, Tracking, Gap, Padding và Color Token tại tài liệu này.
8. **Đánh dấu dữ liệu mẫu (`Mock Data Marking`)**: Mọi khối hoặc ô KPI mà BE chưa trả dữ liệu (FE đang dùng mock qua `/api/mock/*`) bắt buộc dùng **đúng một kiểu**: **viền đứt màu vàng + nền vàng rất nhạt** (`border-dashed border-warning/90 bg-warning-soft/25`), áp dụng qua `SectionCard mock` / `KpiTile mock` (thẻ item tự gắn cùng class) và gắn thuộc tính `data-mock`.
   - Dữ liệu thật giữ khung liền `border-border`. Khối trộn số thật và số mẫu được tính là **mẫu**.
   - **Cấm** thêm nhãn chữ "Dữ liệu mẫu" và cấm làm mờ bằng `opacity` (giữ tương phản AA).
   - Khi nối API thật: gỡ prop `mock` và route mock, đồng thời ghi lại mọi chỗ BE còn thiếu vào tài liệu "BE data gap" của màn đó.

## 6. Biểu đồ tròn, Tiêu đề Card & Thanh Tab (`Donut, Card Title & Tab Bar Rules`)

1. **Biểu đồ Donut chuẩn**: dùng `DonutChart` (`fluid`, kích thước `size={160}`, độ dày `thickness={32}`, bật `showPercent` — chỉ hiện `%` trên lát từ 5% trở lên) cho các khối cơ cấu, tab và chỉ số phụ. Tâm vòng gồm số neo `text-lg font-extrabold tracking-tight tabular-nums` và nhãn `text-xs text-muted-foreground`.
2. **Chú giải Donut**: đặt **bên phải** vòng khi card đủ rộng (`@container` + `@min-[18rem]:flex-row`, xếp dọc trên card hẹp); mỗi dòng gồm ô vuông màu `size-2.5 rounded-xs`, tên bọc `TruncatedText lines={1}` bên trái và `%` hoặc `giá trị (xx%)` canh phải với `font-semibold tabular-nums` (`space-y-2`).
3. **Thanh Tab (`TabsList` / `TabsTrigger`)**: nằm trong thanh nền trắng có viền mảnh (`bg-card border-border rounded-xl border p-1 shadow-2xs`); tab đang chọn là viên thuốc capsule tô màu cam thương hiệu (`bg-brand text-brand-foreground rounded-full font-semibold`) kèm icon; tab chưa chọn là chữ + icon màu `text-muted-foreground`, không nền.
4. **Tiêu đề Card & Icon (`SectionCard` / `titleIcon`)**: tiêu đề card là chữ thường trên nền card (`text-sm font-semibold text-foreground`) kèm `titleIcon` trơn (`size-4`) từ `lucide-react` — không nền pill xanh/cam, không viền capsule, không tô màu header (`headerTint`).
5. **Thẻ KPI nền phẳng (`Flat KPI Card`)**: mọi thẻ KPI (`KpiTile`, `HrKpiStrip`, `SaasKpiCard`, `CrmKpiCard`) dùng nền trắng phẳng `bg-card` + viền `border-border` (không đổ gradient từ đáy lên); hàng trên gồm icon nhỏ trơn + nhãn `text-xs`, dưới là giá trị đậm `text-2xl font-bold` và delta đậm. Khối mock vẫn giữ viền đứt vàng local-only (`data-mock`).

---

## 7. Quy chuẩn Responsive Bề rộng Trung gian (`1024px → 1536px`)

Từ mốc `lg` (`1024px`), `AppSidebar` (`240px`) + `<main className="p-4">` (`32px`) cố định lấy **`272px`**, nên bề rộng vùng nội dung thực chỉ còn `828px` (`1100`), `928px` (`1200`), `1028px` (`1300`) và `1168px` (`1440`). Khi chia lưới và kích thước thành phần con phải tuân thủ:

1. **Mốc chia cột lưới theo mật độ thẻ (`xl` vs `2xl`)**:
   - **Dải KPI dày 6 thẻ / 8 thẻ** (`ExecutiveKpiGrid`, `HrKpiStrip`, `GeneralKpiGrid`, `SaasPortfolioView`, `SaasDetailView`): giữ `md:grid-cols-3` hoặc `md:grid-cols-4` cho tới **`2xl`** (`1536px`) để con số và dòng tăng trưởng không gãy dòng.
   - **Dải 5 thẻ gọn & hàng phân tích/chi tiết 3 cột** (`ProjectPortfolioView`, `CrmFunnelView`, `ProjectFinanceTab`, hàng 3 biểu đồ `DashboardView` / `GeneralView` / `HrView` / `ProjectDetailSections` / `SaasDetailView`): mở đủ 5 cột / 3 cột từ **`xl`** (`1280px`), không đẩy tới `2xl` để tránh khoảng trống thừa lớn ở `1300–1440px`.
   - **Hàng 4 card báo cáo**: xếp lưới `2×2` cân đối ở `lg`–`xl`, tránh kéo `col-span-2` xen kẽ gây lỗ trống lẻ 50% hoặc làm phình biểu đồ.
2. **Dùng CSS Container Queries (`@container`) bên trong thẻ lưới**: Mọi bố cục con nằm trong card (dải 4–5 chỉ số phụ, đổi hướng icon KPI ngang/dọc, chia đôi Donut/hồ sơ) bắt buộc dùng `@container` + `@min-[...]:*` thay cho `sm:` / `md:` theo viewport (VD: `SaasKpiCard`, `CrmKpiCard`, `SaasProductCard`, `PortfolioProjectCard`, `CashCollectionCard`).
3. **Biểu đồ SVG co giãn tỷ lệ, chặn trần độ rộng & đệm đỉnh nhãn trục (`PAD.top >= 44`)**: Biểu đồ cột/đường dùng `viewBox` rộng `640` (`ComboChart`, `MrrGrowthChart`, `HrTurnoverCard`, `GeneralRevenueChartCard`) luôn co giãn linh hoạt (`w-full h-auto`, không đặt cứng `px`) kết hợp `mx-auto max-w-2xl` để không phóng to quá khổ nhãn trục khi thẻ chiếm trọn hàng. Khi có nhãn đơn vị trục Y trên đỉnh (`Tỷ đồng`, `Số người`, `%`…), `PAD.top` trong `viewBox` bắt buộc **`>= 44`** và dòng chữ đơn vị đặt tại `y={16}` để dấu tiếng Việt cách thoáng tối thiểu `16px` phía trên con số tick cao nhất và đường lưới đỉnh (cấm đặt `PAD.top <= 30`).
4. **Dải bước ngang bằng chiều cao (`Equal-Height Stepper`)**: Các thanh quy trình mũi tên/bước nằm ngang (`PipelineSummary`) bắt buộc kéo bằng chiều cao giữa các bước (`md:items-stretch`, `flex` trên `<li>`, `h-full justify-center` trên `<button>`) kèm padding ngang theo breakpoint.
