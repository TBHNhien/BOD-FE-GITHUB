# Ma trận phân quyền FE ↔ BE

Nguồn chuẩn: `FE_POLICY_CONVENTIONS.md` của BE và metadata `RequireAuthorization` trong `WebApi/Endpoints/*`.
Mã policy dạng `Module.Action`, so khớp nguyên văn, **các quyền độc lập nhau** (có `ReadAll` không có nghĩa là có `Read`).

| Action    | Dùng cho                                                                                       |
| --------- | ---------------------------------------------------------------------------------------------- |
| `ReadAll` | Xem danh sách, danh mục chọn, bộ lọc, đếm trạng thái                                           |
| `Read`    | Mở chi tiết và dữ liệu đi kèm (liên kết, tài chính, tiến độ…)                                  |
| `Create`  | Tạo bản ghi chính                                                                              |
| `Update`  | Sửa hồ sơ, đổi trạng thái, **ghi dữ liệu con** (liên kết, snapshot tài chính, báo cáo tiến độ) |
| `Delete`  | Xoá bản ghi                                                                                    |

## Cách áp dụng trong code

| Tầng                     | Cách làm                                                                                                   | Ví dụ                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Menu                     | `APP_NAVIGATION[].policies` = **đúng quyền của route đích** (không gate chỉ bằng `Menu.*` vì BE không cấp) | Dự án → `Project.ReadAll`              |
| Route                    | `<PolicyGuard policies={[…]}>` trong `page.tsx`                                                            | `/projects/[id]` → `Project.Read`      |
| Nút / khối UI            | `<Can policy="…" when={…}>` hoặc `useResourcePermissions("Project")`                                       | `canUpdate`, `canDelete`               |
| Truy vấn của module khác | `useQuery({ …, enabled: can("…") })` — không gọi khi thiếu quyền để khỏi 403                               | danh mục lĩnh vực → `Industry.ReadAll` |
| Form                     | `useForm({ disabled: !canUpdate })`, ẩn nút Lưu; mọi nút phụ trong form cũng phải ẩn ở chế độ chỉ xem      | nút "Thêm lĩnh vực"                    |

Khi thiếu quyền: **ẩn** thao tác (thêm, xoá, ngừng sử dụng, lưu), hoặc **đổi giao diện** cho đúng vai trò (menu "…" hiện _Xem chi tiết_ thay cho _Chỉnh sửa_, form chuyển chỉ xem, bộ lọc/danh mục không có quyền đọc thì ẩn). Không để người dùng bấm vào rồi mới nhận 403.

## Danh mục dự án — `/project-base/portfolio`

| Thao tác trên giao diện              | API                                         | Policy            | Khi thiếu quyền                      |
| ------------------------------------ | ------------------------------------------- | ----------------- | ------------------------------------ |
| Toàn màn KPI / biểu đồ / thẻ nổi bật | `GET /api/projects/dashboard`               | `Project.ReadAll` | ẩn menu Dự án, trang báo thiếu quyền |
| Bộ lọc lĩnh vực / KH / PM            | `GET /api/projects/lookups`                 | `Project.ReadAll` | ẩn options (chỉ còn “Tất cả”)        |
| Đổi tab nổi bật                      | `GET /api/projects/dashboard?featuredTab=…` | `Project.ReadAll` | —                                    |
| Bấm thẻ → chi tiết CRUD              | `GET /api/projects/{id}`                    | `Project.Read`    | trang chi tiết báo thiếu quyền       |

## Dự án — `/projects` và Chuyển đổi số — `/digital-transformation-projects`

Hai mục dùng chung màn hình, API và quyền `Project.*` (không có policy riêng cho Chuyển đổi số). Mục Dự án gửi `isDigitalTransformation=false`, mục Chuyển đổi số gửi `true` cho danh sách, đếm trạng thái, dashboard và lookups khách hàng; nhóm do cờ của khách hàng chính quyết định. Tab "Chuyển đổi số" trong Cấu Hình Hệ Thống gate theo `Project.ReadAll`.

| Thao tác trên giao diện                                                                        | API                                                                                                                                         | Policy                                      | Khi thiếu quyền                                                                                                    |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Vào màn danh sách, bộ lọc, đếm Kanban, lookups                                                 | `GET /projects`, `/lookups`, `/status-counts`                                                                                               | `Project.ReadAll`                           | ẩn menu, trang báo thiếu quyền                                                                                     |
| Mở chi tiết, các tab Giai đoạn / Tài chính (đọc)                                               | `GET /projects/{id}`, `/products`, `/partners`                                                                                              | `Project.Read`                              | trang báo thiếu quyền                                                                                              |
| Đọc / lưu hợp đồng (kể cả đổi `status` trực tiếp)                                              | `GET` / `PUT /projects/{id}/contract` (`status` + `expectedProjectRevision`; options từ `lookups.projectContractStatuses`)                  | `Project.Read` / `Project.Update`           | form chỉ xem; ẩn Thêm/Lưu; dropdown trạng thái khóa khi thiếu `Update`                                             |
| Danh sách / CRUD giai đoạn                                                                     | `GET` / `POST` / `PATCH` / `DELETE /projects/{id}/phases…`                                                                                  | `Project.Read` / `Project.Update`           | ẩn thêm/sửa/xoá                                                                                                    |
| Giá trị, doanh thu, chi phí và thu/chi tháng                                                   | cùng `POST` / `PATCH /projects/{id}/phases…`                                                                                                | `Project.Update` và `Project.FinanceUpdate` | ẩn nhóm tiền; thiếu một trong hai quyền thì không lưu một phần. `phaseReceivableAmount` chỉ đọc, không gửi khi lưu |
| Cảnh báo vượt giá trị HĐ                                                                       | `POST /projects/{id}/phases/contract-value-check`                                                                                           | `Project.Read`                              | không chặn lưu; chỉ hiện cảnh báo khi gọi được                                                                     |
| **Cơ cấu chi phí / công nợ** cấp dự án                                                         | `GET` / `POST /projects/{id}/financial-details`                                                                                             | `Project.Read` / `Project.Update`           | form chỉ xem, ẩn nút Lưu                                                                                           |
| **Hồ sơ chung** HĐ / PL / SoW / BBNT                                                           | `GET` / `POST /projects/{id}/documents`, `PATCH` / `DELETE …/{documentId}`                                                                  | `Project.Read` / `Project.Update`           | ẩn Thêm / Sửa / Gỡ                                                                                                 |
| Dropdown **Loại tài liệu** hồ sơ (HĐ, PL, SoW, BBNT, BB thanh lý, Hóa đơn, Đề nghị thanh toán) | `GET /projects/lookups` → `documentTypes`                                                                                                   | `Project.ReadAll`                           | thiếu quyền: dùng danh sách mã FE đã biết; mã lạ hiện nguyên mã                                                    |
| Tải file hồ sơ rồi gắn vào tài liệu                                                            | `POST /projects/{id}/document-files`                                                                                                        | `Project.Update`                            | ẩn chọn file                                                                                                       |
| Bộ lọc Sales trên danh mục dự án                                                               | `GET /projects/dashboard?salesUserId=`                                                                                                      | `Project.ReadAll`                           | ẩn bộ lọc                                                                                                          |
| Tab **Tổng quan hồ sơ** (chỉ đọc)                                                              | `GET /projects/{id}/overview`                                                                                                               | `Project.Read`                              | trang báo thiếu quyền                                                                                              |
| Xem / **Lưu phân bổ** giá trị theo giai đoạn                                                   | `GET` / `PUT /projects/{id}/phase-allocations`                                                                                              | `Project.Read` / `Project.Update`           | ô phân bổ chỉ xem; ẩn nút Lưu phân bổ                                                                              |
| Tab **Phụ lục**: danh sách, mở chi tiết                                                        | `GET /projects/{id}/contract/addenda`, `…/{addendumId}`                                                                                     | `Project.Read`                              | trang báo thiếu quyền                                                                                              |
| **Thêm / sửa nháp** phụ lục                                                                    | `POST /projects/{id}/contract/addenda`, `PATCH …/{addendumId}`                                                                              | `Project.Update`                            | ẩn nút Thêm; drawer chuyển chỉ xem                                                                                 |
| **Ghi nhận ký** phụ lục                                                                        | `POST /projects/{id}/contract/addenda/{addendumId}/sign`                                                                                    | `Project.DocumentConfirm`                   | ẩn nút Ghi nhận ký                                                                                                 |
| Tab **SOW**: danh sách                                                                         | `GET /projects/{id}/sows`                                                                                                                   | `Project.Read`                              | trang báo thiếu quyền                                                                                              |
| **Thêm SOW**                                                                                   | `POST /projects/{id}/sows`                                                                                                                  | `Project.Update`                            | ẩn nút Thêm SOW                                                                                                    |
| **Thêm phiên bản / sửa phiên bản nháp** SOW                                                    | `POST …/sows/{sowId}/versions`, `PATCH …/versions/{versionId}`                                                                              | `Project.Update`                            | ẩn nút Thêm phiên bản (chỉ khi chưa có bản nháp / chờ xác nhận) và nút Sửa (chỉ bản nháp)                          |
| **Mở lại nghiệm thu** giai đoạn                                                                | `POST /projects/{id}/phases/{phaseId}/reopen-acceptance`                                                                                    | `Project.DocumentCorrect`                   | ẩn nút (chỉ hiện khi giai đoạn `ACCEPTED`)                                                                         |
| **Xác nhận phiên bản** SOW                                                                     | `POST /projects/{id}/sows/{sowId}/versions/{versionId}/confirm`                                                                             | `Project.DocumentConfirm`                   | ẩn nút Xác nhận phiên bản                                                                                          |
| Tab **Nghiệm thu**: danh sách, mở chi tiết                                                     | `GET /projects/{id}/acceptances`, `/acceptances/{acceptanceId}`                                                                             | `Project.Read`                              | trang báo thiếu quyền                                                                                              |
| **Thêm / sửa nháp** biên bản nghiệm thu                                                        | `POST /projects/{id}/acceptances`, `PUT …/acceptances/{acceptanceId}`                                                                       | `Project.Update`                            | ẩn nút Thêm; drawer chuyển chỉ xem                                                                                 |
| **Ghi nhận ký** biên bản nghiệm thu                                                            | `POST /projects/{id}/acceptances/{acceptanceId}/sign`                                                                                       | `Project.DocumentConfirm`                   | ẩn nút Ghi nhận ký                                                                                                 |
| **Nghiệm thu hoàn tất** giai đoạn                                                              | `POST /projects/{id}/phases/{phaseId}/accept`                                                                                               | `Project.DocumentConfirm`                   | ẩn nút (chỉ hiện khi giai đoạn `PENDING_ACCEPTANCE`)                                                               |
| **Ghi nhận ký** hợp đồng (hợp đồng nháp)                                                       | `POST /projects/{id}/contract/sign`                                                                                                         | `Project.DocumentConfirm`                   | ẩn nút Ghi nhận ký                                                                                                 |
| **Sửa sai** hợp đồng đã ký                                                                     | `POST /projects/{id}/contract/corrections`                                                                                                  | `Project.DocumentCorrect`                   | ẩn nút Sửa sai hợp đồng (chỉ hiện khi hợp đồng không còn nháp)                                                     |
| **Trình / trả về nháp / huỷ** PL, SOW, BBNT                                                    | `POST …/{submit,return-to-draft,cancel}`                                                                                                    | `Project.Update`                            | ẩn mục tương ứng trong menu `…`                                                                                    |
| **Vô hiệu / bản thay thế** PL, BBNT; vô hiệu SOW                                               | `POST …/{void,replacement-drafts}`                                                                                                          | `Project.DocumentCorrect`                   | ẩn mục tương ứng trong menu `…`                                                                                    |
| **Tải lên + đính kèm** tệp chứng từ                                                            | `POST /projects/{id}/document-files`, `PUT …/files/{fileAttachmentId}`                                                                      | `Project.Update`                            | ẩn khối tải lên (chứng từ đã huỷ / vô hiệu cũng ẩn)                                                                |
| **Gỡ** tệp đính kèm (chỉ chứng từ nháp)                                                        | `DELETE …/files/{fileAttachmentId}`                                                                                                         | `Project.Update`                            | ẩn nút gỡ                                                                                                          |
| **Tải xuống** tệp đính kèm                                                                     | `GET /projects/{id}/document-files/{fileAttachmentId}/download`                                                                             | `Project.Read`                              | —                                                                                                                  |
| **Xem trước** tác động khi ký PL / BBNT                                                        | `POST …/sign-preview`                                                                                                                       | `Project.DocumentConfirm`                   | nút Ký vô hiệu khi thiếu quyền hoặc preview có blocker                                                             |
| Nút **Tạo dự án**, trang tạo                                                                   | `POST /projects` (body có `code` bắt buộc, tối đa 100 ký tự; form sửa giữ mã chỉ đọc nhưng `PUT` vẫn gửi `code`)                            | `Project.Create`                            | ẩn nút; trang tạo báo thiếu quyền                                                                                  |
| Nút **Cập nhật tiến độ** (thanh tiến độ, drawer)                                               | `POST /projects/{id}/progress-reports` (`reportDate`, `progressPercent`, `plannedProgressPercent`, `scheduleStatus`, `summary`, `blockers`) | `Project.Update`                            | ẩn nút                                                                                                             |
| **Tiến Trình** (5 mốc) trong từng thẻ giai đoạn — tab Hợp đồng & Giai đoạn                     | Đọc `GET /projects/{id}/phases/{phaseId}/milestones`; lưu `PUT /projects/{id}/phases/{phaseId}/milestones` (`expectedProjectRevision`)      | `Project.Read` / `Project.Update`           | thiếu `Update`: form chỉ xem, ẩn nút Lưu giai đoạn (lưu cả Tiến Trình)                                             |
| **Lưu thay đổi** (hồ sơ)                                                                       | `PUT /projects/{id}`                                                                                                                        | `Project.Update`                            | form chỉ xem, ẩn nút Lưu                                                                                           |
| Đổi trạng thái nhanh trên Kanban                                                               | `PATCH /projects/{id}/status`                                                                                                               | `Project.Update`                            | ẩn nút chuyển cột                                                                                                  |
| **Chỉnh sửa liên kết** sản phẩm                                                                | `PUT /projects/{id}/products`                                                                                                               | `Project.Update`                            | ẩn nút; chọn thêm cần `Product.ReadAll`. (Đối tác liên kết đã gỡ khỏi form dự án)                                  |
| **Xoá** (menu "…")                                                                             | `DELETE /projects/{id}`                                                                                                                     | `Project.Delete`                            | ẩn mục Xoá                                                                                                         |
| Menu "…" → Sửa                                                                                 | —                                                                                                                                           | `Project.Update`                            | đổi thành **Xem chi tiết**                                                                                         |
| Nút **Thêm lĩnh vực** trong form                                                               | `POST /industries`                                                                                                                          | `Industry.Create` **và** form đang cho sửa  | ẩn                                                                                                                 |
| Danh mục quản lý / lookups trong form chi tiết                                                 | `GET /projects/lookups`                                                                                                                     | `Project.ReadAll`                           | không gọi; dùng dữ liệu trong chi tiết (PM, lĩnh vực đang gắn)                                                     |

**Lưu giai đoạn:** `PATCH` chỉ gửi ô đã sửa. Ô Ngày nhận tiền (`acceptedDate`) khoá khi thiếu `Project.FinanceUpdate` (trừ giai đoạn legacy). Ô Ngày nghiệm thu (`actualAcceptanceDate`) theo `Project.Update`; chưa được BE xác nhận có cần thêm quyền tài chính hay không.

## Sản phẩm — `/products`

| Thao tác                                  | API                           | Policy                                     | Khi thiếu quyền                                           |
| ----------------------------------------- | ----------------------------- | ------------------------------------------ | --------------------------------------------------------- |
| Danh sách (Biểu đồ phân tích)             | `GET /products/analytics`     | `Product.ReadAll`                          | ẩn menu                                                   |
| Dropdown lọc & tạo sản phẩm               | `GET /products/lookups`       | `Product.ReadAll`                          | không gọi; dùng ô nhập tay / ẩn bộ lọc                    |
| Chi tiết                                  | `GET /products/{id}`          | `Product.Read`                             | bấm thẻ danh sách không điều hướng; route báo thiếu quyền |
| **Tạo sản phẩm** (kèm lĩnh vực & đối tác) | `POST /products`              | `Product.Create`                           | ẩn nút / trang                                            |
| **Lưu thay đổi**                          | `PUT /products/{id}`          | `Product.Update`                           | form chỉ xem                                              |
| **Chỉnh sửa liên kết** đối tác            | `PUT /products/{id}/partners` | `Product.Update`                           | ẩn nút; chọn thêm cần `Partner.ReadAll`                   |
| **Xoá**                                   | `DELETE /products/{id}`       | `Product.Delete`                           | ẩn nút                                                    |
| Bộ lọc & ô chọn **lĩnh vực**              | `GET /industries`             | `Industry.ReadAll`                         | ẩn bộ lọc; ô chọn chỉ giữ lĩnh vực đang gắn               |
| Chọn **người phụ trách** theo tên         | `GET /users`                  | `User.ReadAll`                             | không gọi; hiện ô nhập ID                                 |
| Nút **Thêm lĩnh vực** trong form          | `POST /industries`            | `Industry.Create` **và** form đang cho sửa | ẩn                                                        |

### Tài liệu và logo sản phẩm (contract 18/12/2026)

| Hành động                                         | API                                                                                      | Quyền            | Khi thiếu quyền                                              |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------ |
| Xem tài liệu sản phẩm ở cấu hình và Contract 360° | `GET /api/products/{id}/documents`, `GET …/documents/{documentId}`                       | `Product.Read`   | không gọi API / không hiển thị khối                          |
| Tải tệp private                                   | `GET /api/products/{id}/document-files/{fileId}/download`                                | `Product.Read`   | ẩn nút                                                       |
| Thêm / sửa / thay tệp / xóa mềm tài liệu          | `POST …/document-files`, `POST …/documents`, `PATCH` / `DELETE …/documents/{documentId}` | `Product.Update` | ẩn nút và form; màn BOD luôn chỉ xem                         |
| Tải / thay / xóa logo                             | `POST` / `DELETE /api/products/{id}/logo`                                                | `Product.Update` | chỉ hiển thị logo                                            |
| Xem ảnh logo                                      | `GET /api/products/{id}/logo`                                                            | Đã đăng nhập     | BFF chuyển tiếp phiên xác thực; 404 dùng biểu tượng mặc định |

Tài liệu Product chỉ có `INTRODUCTION` và `CONTRACT_TEMPLATE`; luồng tải từ thiết bị không dùng quyền `Document.*`, `Project.*` hoặc revision của Dự án. Bộ chọn nguồn hệ thống mới cần riêng `Document.ReadAll` để đọc thư viện (xem phần UI cuối tài liệu). Contract 360° đã bỏ hồ sơ thư viện cũ, chỉ dùng hai nhóm tài liệu Product. Các CTA mới dùng `Product.Update`, đã có trong `CTA_GATED_POLICIES`.

## Đối tác — CRM chỉ xem `/crm/partners`

| Thao tác                                              | API                              | Policy                                | Khi thiếu quyền             |
| ----------------------------------------------------- | -------------------------------- | ------------------------------------- | --------------------------- |
| Danh sách CRM (chỉ xem)                               | `GET /partners`                  | `Partner.ReadAll`                     | ẩn tab CRM                  |
| Chi tiết (kèm khối Sản phẩm sử dụng / Dự án tham gia) | `GET /partners/{id}`             | `Partner.Read`                        | báo thiếu quyền             |
| Bộ lọc Sản phẩm / Dự án                               | `GET /products`, `GET /projects` | `Product.ReadAll` / `Project.ReadAll` | ẩn từng bộ lọc              |
| Tên sản phẩm / dự án thành link sang chi tiết         | —                                | `Product.Read` / `Project.Read`       | hiện chữ thường, không link |

## Cấu hình hệ thống — nhóm menu + tab theo `SETTINGS_GROUPS`

Sidebar **Cấu hình hệ thống** gom các nhóm (Org / Access / Catalog / Workflow / Audit). Nhóm **Danh mục** gồm Lĩnh vực, Dự án, Sản phẩm, Chi phí DN, **Lead** (`/leads`), **Cơ hội** (`/opportunities`), Các màn danh sách dùng `SettingsSectionPage` + tab theo nhóm. CRM (`/crm/leads`, `/crm/opportunities`, `/crm/closed-won`) chỉ xem cho BOD, kể cả chi tiết: ẩn Tạo / Sửa / Xoá / Chuyển đổi / Chốt thắng-thua / Đổi giai đoạn.

### Vai trò chỉ xem (BOD) không vào Cấu Hình Hệ Thống

- Màn dùng chung quyền xem với phân hệ 1–6 (Dự án, Sản phẩm, Lead, Opty, Won, Org Chart, Nhập số liệu, Hồ sơ kế toán, Tỉnh hiển thị CĐS, Hướng dẫn) khai báo thêm `manage` trong `SETTINGS_GROUPS`: mở được khi có quyền xem **và** ít nhất một quyền trong `manage`. Menu, tab (`canOpenSettingsTab`) và route (`PolicyGuard`) dùng chung luật này.
- Thiếu `manage` mà mở link chi tiết (`/projects/12`, `/products/12`, `/leads/12`, `/opportunities/12`) → chuyển sang màn chỉ xem tương ứng (`viewDetail`); các màn khác báo thiếu quyền.
- Màn phân quyền: phân hệ báo cáo chỉ hiện quyền xem (`isViewPolicy`), quyền thêm / sửa / xoá của cùng dữ liệu nằm ở Cấu Hình Hệ Thống. Để trống Cấu Hình Hệ Thống = không thấy phân hệ này. Mỗi quyền chỉ hiện một nơi; test `tests/settings-access.test.mts` giữ luật.
- Đây là chặn ở giao diện. BE vẫn cho người có quyền xem đọc dữ liệu qua API, và chặn ghi theo quyền ghi.

## Lĩnh vực — `/industries`

| Thao tác                                   | API                          | Policy             | Khi thiếu quyền                                      |
| ------------------------------------------ | ---------------------------- | ------------------ | ---------------------------------------------------- |
| Danh sách quản lý, lọc, tìm                | `GET /industries/management` | `Industry.ReadAll` | ẩn tab Danh mục lĩnh vực (và ẩn menu nếu thiếu cả 4) |
| Mở form xem/sửa (lấy bản mới nhất)         | `GET /industries/{id}`       | `Industry.Read`    | dùng dữ liệu dòng trong danh sách                    |
| **Thêm lĩnh vực**                          | `POST /industries`           | `Industry.Create`  | ẩn nút                                               |
| **Sửa**, **Ngừng sử dụng / Kích hoạt lại** | `PUT /industries/{id}`       | `Industry.Update`  | form chỉ xem; ẩn mục ngừng/kích hoạt                 |
| **Xoá**                                    | `DELETE /industries/{id}`    | `Industry.Delete`  | ẩn mục Xoá                                           |

## Cấu hình nhân sự cho dự án — `/resource-roles` (DASHBO-186)

| Thao tác                                           | API                           | Policy                 | Khi thiếu quyền                                          |
| -------------------------------------------------- | ----------------------------- | ---------------------- | -------------------------------------------------------- |
| Danh sách, lọc trạng thái, tìm                     | `GET /resource-roles`         | `ResourceRole.ReadAll` | ẩn tab Cấu Hình Nhân Sự Cho Dự Án                        |
| Mở form xem/sửa (lấy bản mới nhất)                 | `GET /resource-roles/{id}`    | `ResourceRole.Read`    | dùng dữ liệu dòng trong danh sách                        |
| **Thêm vai trò**                                   | `POST /resource-roles`        | `ResourceRole.Create`  | ẩn nút                                                   |
| **Sửa** (kể cả đơn giá), **Ngừng / Kích hoạt lại** | `PUT /resource-roles/{id}`    | `ResourceRole.Update`  | form chỉ xem; ẩn mục ngừng/kích hoạt                     |
| **Xoá**                                            | `DELETE /resource-roles/{id}` | `ResourceRole.Delete`  | ẩn mục Xoá; cũng ẩn khi `assignedProjectCount > 0` (409) |

Form dự án (khối **Cơ Cấu Nhân Sự**) lấy vai trò từ `GET /projects/lookups` → `resourceRoles` (gate `Project.ReadAll`), **không** gọi `/resource-roles` để người chỉ có quyền Dự án không bị 403; thiếu `Project.ReadAll` thì chỉ hiện các vai trò đã gán. Lưu cùng `PUT /projects/{id}` (`Project.Update`).

## Danh mục thẻ SaaS — `/saas-categories`

| Thao tác                      | API                                      | Policy                 | Khi thiếu quyền                                  |
| ----------------------------- | ---------------------------------------- | ---------------------- | ------------------------------------------------ |
| Danh sách, tìm, lọc đang dùng | `GET /api/saas-categories`               | `SaasCategory.ReadAll` | ẩn tab Danh mục thẻ SaaS                         |
| Mở form xem/sửa               | `GET /api/saas-categories/{id}`          | `SaasCategory.Read`    | dùng dữ liệu dòng trong danh sách                |
| **Thêm danh mục**             | `POST /api/saas-categories`              | `SaasCategory.Create`  | ẩn nút                                           |
| **Sửa**, bật/tắt              | `PUT /api/saas-categories/{id}`          | `SaasCategory.Update`  | form chỉ xem; ẩn mục ngừng/kích hoạt             |
| **Xoá mềm**                   | `DELETE /api/saas-categories/{id}`       | `SaasCategory.Delete`  | ẩn mục Xoá                                       |
| Dropdown trên form thuê bao   | `GET /api/saas-categories?isActive=true` | `SaasCategory.ReadAll` | ẩn ô chọn; giữ `saasCategoryId` đang gắn khi lưu |

Form thuê bao (`SaasSubscription.Create` / `Update`) gửi `partnerId` (bắt buộc), `saasCategoryId` hoặc `null`, `productId` theo loại gói (combo → `null`), không gửi `planTier` / `customerName` / `productName` (BE snapshot). Form gói (`SaasCategory`) gửi `price`, `billingCycle`, `productIds` hoặc `products[]` (combo %); không gửi `code`.

### Tài Chính MebiOS

| Vị trí                                                         | Quyền của luồng hiện tại                                                                  | Trạng thái tích hợp                                                                                                                                                                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chi Phí Ban Đầu trong Tạo Sản Phẩm                             | `Product.Create`                                                                          | Gửi số tiền và ngày tạo theo giờ Việt Nam qua API tạo sản phẩm.                                                                                                                                                                  |
| Chi phí triển khai trong Chốt Thắng MebiOS                     | `CrmOpportunity.Close`                                                                    | Gửi chi phí, diễn giải và hoa hồng khi chốt thắng nhánh MebiOS.                                                                                                                                                                  |
| Nhập Số Liệu Tài Chính theo thuê bao tại Nhập Số Liệu → MebiOS | Dùng quyền hiện có của tab. Nút mở biểu mẫu được giới hạn bằng `SaasSubscription.Create`. | Tạo hợp đồng, tạo kỳ phải thu hoặc ghi thực thu với quyền Create. `POST /api/saas-contracts/{contractId}/payment-schedules` tạo kỳ trên hợp đồng đã xác nhận. Danh sách hợp đồng và kỳ phải thu dùng `SaasSubscription.ReadAll`. |

Danh sách Tài Chính MebiOS theo tháng dùng `SaasSubscription.ReadAll` cho `GET /api/saas-contracts` và `GET /api/saas-contracts/{contractId}/payment-schedules`. Nút Ghi nhận thực thu trên mỗi kỳ dùng `SaasSubscription.Create`; không gọi API danh sách khi thiếu ReadAll.

Nút **Xoá kỳ phải thu** dùng quyền `SaasSubscription.Delete` của tab và gọi `DELETE /api/saas-payment-schedules/{id}`. BE quyết định quyền cuối cùng và từ chối xoá nếu kỳ có thực thu hợp lệ (`409`).

## Chi phí doanh nghiệp — `/company-expenses`

| Thao tác                              | API                                                      | Policy                             | Khi thiếu quyền                                       |
| ------------------------------------- | -------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------- |
| Lưới năm + summary (donut/bar)        | `GET /company-expenses`, `GET /company-expenses/summary` | `CompanyExpense.ReadAll`           | ẩn tab Chi phí DN                                     |
| Hàng lưới / dropdown nhóm             | `GET /company-expense-categories?isActive=true`          | `CompanyExpenseCategory.ReadAll`   | không gọi; lưới rỗng / báo thiếu quyền                |
| **Lưu ô** (POST tạo / PUT sửa từng ô) | `POST` / `PUT /company-expenses…`                        | `CompanyExpense.Create` / `Update` | ẩn nút Lưu / lưới chỉ đọc                             |
| Tab **Danh mục nhóm**                 | `GET /company-expense-categories`                        | `CompanyExpenseCategory.ReadAll`   | ẩn tab Danh mục nhóm                                  |
| Mở drawer sửa nhóm                    | `GET /company-expense-categories/{id}`                   | `CompanyExpenseCategory.Read`      | dùng dữ liệu dòng list; form chỉ xem nếu thiếu Update |
| **Thêm nhóm**                         | `POST /company-expense-categories`                       | `CompanyExpenseCategory.Create`    | ẩn nút Thêm                                           |
| **Lưu nhóm** / kích hoạt / ngừng      | `PUT /company-expense-categories/{id}`                   | `CompanyExpenseCategory.Update`    | form chỉ xem; ẩn mục kích hoạt/ngừng                  |
| **Xoá nhóm**                          | `DELETE /company-expense-categories/{id}`                | `CompanyExpenseCategory.Delete`    | ẩn mục Xoá                                            |

> **Hoa hồng (23/12/2026):** không còn là hàng nhập theo tháng của lưới. Nhập một lần ở form Dự án / CĐS (`Project.Create` / `Project.Update`) và, với MebiOS, ở form Chốt Thắng của cơ hội (`CrmOpportunity.Close`); sửa lại sau đó ở thuê bao đã chốt thắng (`SaasSubscription.Update`), form thêm thuê bao không có ô này; BE cộng vào `summary` theo tháng khởi động và trả 400 nếu ghi tay nhóm này.

### Thẻ Tổng Doanh Thu (trong tab Chi phí doanh nghiệp)

> **Tạm ẩn từ 22/12/2026 (BOD):** `CompanyExpensesScreen` không còn truyền `renderTotals`, nên thẻ không hiển thị. `RevenueCostTotalsCard` và API vẫn giữ để bật lại.

Tab riêng "Doanh thu – chi phí dự án" (`/project-revenue-costs`) đã bỏ 07/12/2026; số dự án nhập lại ở Nhập số liệu → Tài chính.
Dòng "Tổng chi phí" nhập tay đã bỏ 07/12/2026: BE tự tính `costTotal` từng tháng = Giá vốn (Nhập số liệu → Tài chính) + Chi phí doanh nghiệp của tháng, trả trong feed `manual-entries` — người xem Điều Hành không cần quyền `CompanyExpense.*`.

| Thao tác                                          | API                                                                                            | Policy                    | Khi thiếu quyền                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------- |
| Lưới năm (1 hàng × 12 tháng) + dòng nhắc lệch     | `GET /monthly-metrics?from&to` (BFF `/api/monthly-metrics/revenue-cost-totals`)                | `MonthlyMetric.ReadAll`   | ẩn thẻ                              |
| **Lưu tổng** (chỉ FINANCE.revenueTotal)           | `PUT /monthly-metrics/{YYYY-MM-01}/FINANCE`                                                    | `MonthlyMetric.Update`    | ẩn nút Lưu tổng / Huỷ, lưới chỉ đọc |
| 1.1 Doanh Thu Và Chi Phí, Phân hệ 2 biểu đồ dự án | `GET /dashboard/executive/manual-entries` (BFF `/api/dashboard/executive/revenue-cost-months`) | `Dashboard.ExecutiveRead` | thẻ báo lỗi / không có quyền        |

## Vai trò — `/roles`

| Thao tác                            | API                  | Policy                               | Khi thiếu quyền                                                                 |
| ----------------------------------- | -------------------- | ------------------------------------ | ------------------------------------------------------------------------------- |
| Danh sách, tìm, lọc trạng thái      | `GET /roles`         | `Role.ReadAll`                       | ẩn tab Phân quyền (và ẩn menu Cấu hình hệ thống nếu thiếu cả 4 tab)             |
| Danh mục checkbox quyền             | `GET /roles/policy`  | `Role.ReadAll`                       | không gọi; form tạo gửi `selectedPolicyIds: []`; form sửa chỉ hiện quyền đã gắn |
| Mở chi tiết                         | `GET /roles/{id}`    | `Role.Read`                          | trang báo thiếu quyền / 404 hệ thống                                            |
| **Tạo vai trò**                     | `POST /roles`        | `Role.Create` (+ `ReadAll` để tick)  | ẩn nút / trang                                                                  |
| **Lưu** metadata + thay quyền       | `PATCH /roles/{id}`  | `Role.Update`                        | form chỉ xem, ẩn Lưu                                                            |
| **Khoá / Kích hoạt lại** (menu "…") | `PATCH /roles/{id}`  | `Role.Update` (không gửi policy ids) | ẩn mục                                                                          |
| **Xoá**                             | `DELETE /roles/{id}` | `Role.Delete`                        | ẩn mục Xoá                                                                      |

Tick sẵn khi sửa: map `rolePolicies[].code` ↔ `GET /roles/policy[].code` rồi lấy `id`. Catalog/detail lỗi → khoá Lưu. Có code không map được → cảnh báo, chỉ lưu metadata (bỏ `selectedPolicyIds`).

`SUPERADMINISTRATOR`: badge **Toàn quyền**, chi tiết chỉ đọc (hiện `rolePolicies` + mô tả; mô tả rỗng → `—`), ẩn Lưu / Khoá / Xoá. `PATCH` BE trả `403`. User khác gọi `GET` có thể `404` → ErrorState riêng + về list.

## Sơ đồ tổ chức — `/org-chart`

| Thao tác trên giao diện    | API                                                    | Policy           | Khi thiếu quyền                   |
| -------------------------- | ------------------------------------------------------ | ---------------- | --------------------------------- |
| Xem cây + danh sách đơn vị | `GET /api/v1/org-chart?includeInactive=true`, `/units` | `OrgUnit.Read`   | ẩn menu/tab Tổ chức               |
| Mở drawer sửa              | `GET /api/v1/org-chart/units/{id}`                     | `OrgUnit.Read`   | dùng dữ liệu list/tree            |
| **Thêm đơn vị**            | `POST /api/v1/org-chart/units`                         | `OrgUnit.Create` | ẩn nút Thêm                       |
| **Lưu đơn vị**             | `PUT /api/v1/org-chart/units/{id}`                     | `OrgUnit.Update` | form chỉ xem; ẩn Lưu              |
| **Xoá**                    | `DELETE /api/v1/org-chart/units/{id}`                  | `OrgUnit.Delete` | ẩn mục Xoá; ẩn nếu còn đơn vị con |

Cross-module: khối **Sơ đồ tổ chức** trên `/overview/hr` cũng gọi `GET /api/v1/org-chart?includeInactive=false` với `OrgUnit.Read` (read-only). Thiếu quyền → **ẩn khối**, không 403 cả trang Nhân sự. Donut “Cơ cấu theo phòng ban” vẫn mock HR (`/api/mock/overview/hr`).

## Tài khoản — `/users`

| Thao tác                           | API                                        | Policy                           | Khi thiếu quyền                                                    |
| ---------------------------------- | ------------------------------------------ | -------------------------------- | ------------------------------------------------------------------ |
| Danh sách, tìm, lọc status/role    | `GET /users`                               | `User.ReadAll`                   | ẩn tab Tài khoản (và ẩn menu Cấu hình hệ thống nếu thiếu cả 4 tab) |
| Lọc theo role                      | `GET /roles?isActive=true`                 | `Role.ReadAll`                   | ẩn filter role                                                     |
| Mở chi tiết                        | `GET /users/{id}`                          | `User.Read`                      | trang báo thiếu quyền                                              |
| **Tạo tài khoản** + gán 1 role     | `POST /users` (+ `GET /roles`)             | `User.Create` (+ `Role.ReadAll`) | ẩn nút / trang; thiếu role catalog → khoá tạo                      |
| **Lưu** (metadata + role + status) | `PATCH /users/{id}`                        | `User.Update`                    | form chỉ xem, ẩn Lưu                                               |
| **Khoá / Kích hoạt** (menu "…")    | `PATCH /users/{id}` (luôn gửi role+status) | `User.Update`                    | ẩn mục; không resolve được role → mở form chi tiết                 |
| **Tải / thay / xoá ảnh đại diện**  | `POST` / `DELETE /users/{id}/avatar`       | `User.Update`                    | chỉ hiển thị ảnh; user hệ thống `id=1` cũng chỉ xem                |
| **Đặt lại mật khẩu**               | `POST /users/{id}/reset-password`          | `User.Update`                    | ẩn nút; ẩn với user hệ thống `id=1` và tài khoản đang đăng nhập    |
| Xem ảnh đại diện (cả thẻ CRM)      | `GET /users/{id}/avatar`                   | Đã đăng nhập                     | 404 → hiện chữ viết tắt của tên                                    |
| **Xoá** (soft delete)              | `DELETE /users/{id}`                       | `User.Delete`                    | ẩn mục; ẩn với user hệ thống `id=1` và tài khoản đang đăng nhập    |

`userRoles[]` không có id — chỉ preselect khi khớp **duy nhất** với catalog role active; ambiguous/unmatched → bắt chọn lại, khoá Lưu đến khi có `roleId`. Dropdown gán **loại** `SUPERADMINISTRATOR`. User `id === 1`: chỉ xem. Không còn field `managerId` trên form/payload. PATCH luôn gửi `roleIds` (đúng 1) + `status`. Sau tạo: tìm lại theo username rồi mở chi tiết. Toast success lấy `message` từ BE. `DELETE` là soft delete (`IsActive=false`); BE chặn tự xoá chính mình.

## Nhật ký hệ thống — `/audits`

| Thao tác                         | API                         | Policy             | Khi thiếu quyền                                     |
| -------------------------------- | --------------------------- | ------------------ | --------------------------------------------------- |
| Danh sách, tìm, lọc              | `GET /audits`               | `AuditLog.ReadAll` | ẩn tab Nhật ký hệ thống (và ẩn menu nếu thiếu cả 4) |
| Metadata dropdown lọc            | `GET /audits/filters`       | `AuditLog.ReadAll` | không gọi; drawer thiếu option động                 |
| Mở drawer chi tiết `changeSetId` | `GET /audits/{changeSetId}` | `AuditLog.Read`    | không mở được (ẩn / không gắn onRowClick)           |

Chỉ đọc — không Create/Update/Delete. List gom theo `(changeSetId, entityTable, entityId, action)`; detail trả cả giao dịch. Giá trị nhạy cảm BE che `******` → FE hiện “Đã che”.

## Tổng quan — `/`

Thiếu `Dashboard.ExecutiveRead` thì `/` tự chuyển sang màn đầu tiên trên menu trái mà tài khoản xem được (`HomeRedirect` + `resolveHomeHref`). Không có quyền màn nào thì vẫn báo không có quyền.

| Thao tác                          | API                                               | Policy                                           |
| --------------------------------- | ------------------------------------------------- | ------------------------------------------------ |
| Toàn bộ dashboard điều hành       | `GET /dashboard/executive/overview`, `/portfolio` | `Dashboard.ExecutiveRead`                        |
| Sơ đồ tổ chức trên `/overview/hr` | `GET /api/v1/org-chart?includeInactive=false`     | `OrgUnit.Read` (cross-module; ẩn khối nếu thiếu) |

## Chuyển đổi số — đọc từ dự án, nhập qua khách hàng, cấu hình tỉnh toàn hệ thống

| Thao tác trên giao diện                            | API (BFF → BE)                                                                      | Policy                                      | Khi thiếu quyền |
| -------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------- | --------------- |
| Donut tỉnh trên `/overview/general`                | `GET /api/v1/digital-transformation/summary`                                        | `DigitalTransformationRevenue.Read`         | ẩn donut        |
| Tổng quan `/gov-dx` (lọc tỉnh, Sales)              | `GET /api/projects/dashboard?isDigitalTransformation=true[&provinceId]`             | `Project.ReadAll`                           | ẩn menu         |
| Chi tiết 360° `/gov-dx/{projectId}`                | `GET /api/projects/{id}/overview`, `GET /api/projects?isDigitalTransformation=true` | `Project.Read` / `Project.ReadAll`          | báo thiếu quyền |
| Bật cờ chuyển đổi số + chọn tỉnh khi tạo/sửa khách | `POST` / `PUT /api/crm/customers`, `GET /provinces`                                 | `CrmCustomer.Create` / `CrmCustomer.Update` | ẩn form         |
| Danh mục dự án doanh nghiệp                        | `GET /api/projects/dashboard?isDigitalTransformation=false`                         | `Project.ReadAll`                           | ẩn menu         |

Segment **Tỉnh Hiển Thị CĐS** (`/digital-transformation-provinces`) nằm trong **Cấu Hình Hệ Thống → Quản Lý Dự Án**, ngang cấp với **Danh Mục Lĩnh Vực**. Menu, segment và route cần `DigitalTransformationRevenue.Read` và một quyền ghi `DigitalTransformationRevenue.*`. Màn hình gọi `GET /api/digital-transformation/provinces` → `GET /api/v1/digital-transformation/provinces`; người chỉ có Read xem cấu hình ở chế độ chỉ đọc. Nút Lưu và Huỷ thay đổi chỉ hiện với `DigitalTransformationRevenue.Update` (đã đăng ký trong `CTA_GATED_POLICIES`). Lưu dùng `PUT` cùng route, cần `DigitalTransformationRevenue.Update`, thay thế toàn bộ `{ provinceIds }`, cho phép `[]`. Response cập nhật cache cấu hình; invalidate summary và mọi query dashboard CĐS có `meta.refreshOnDxProvinceChange`. Danh mục `/provinces` hiện có vẫn độc lập với cấu hình ghim. Tổng quan `/gov-dx` không chứa hành động cấu hình.

Cấu hình áp dụng toàn hệ thống, không cần tạo khách hàng. Tỉnh bỏ chọn vẫn xuất hiện nếu có dự án hoặc khách hàng CĐS khác Nháp. Backend cần migration `20261225020522_AddDigitalTransformationFeaturedToVietnamProvinces`.

Số chuyển đổi số không còn nhập theo tháng. Tạo khách hàng gắn tỉnh, rồi tạo dự án và ghi hợp đồng / giai đoạn như dự án thường.

## Điều hướng khi thiếu `ReadAll`

Người chỉ có `Read`/`Create` mà không có `ReadAll` không có danh sách để quay về, nên: ẩn nút **Quay lại** và bỏ link breadcrumb tới danh sách; sau khi **tạo mới** thì ở lại form (đã xoá trắng) thay vì chuyển về danh sách.

## SaaS — `/saas` (Tổng Quan) & `/saas/[id]` (Chi Tiết)

| Thao tác                                 | API / nguồn                                                                                   | Policy                 | Khi thiếu quyền                                                              |
| ---------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------------------------- |
| Xem danh mục sản phẩm                    | `GET /api/saas/portfolio`                                                                     | `Product.ReadAll`      | Ẩn menu, báo thiếu quyền                                                     |
| Xem chi tiết sản phẩm                    | `GET /api/saas/products/{id}/overview`                                                        | `Product.Read`         | Ẩn nút Xem chi tiết. Đường dẫn trực tiếp báo thiếu quyền.                    |
| Xem thẻ Gói Dịch Vụ trong chi tiết       | `GET /api/saas-categories?productId={id}`                                                     | `SaasCategory.ReadAll` | Ẩn thẻ Gói Dịch Vụ.                                                          |
| Xem File và Tải File trong Contract 360° | `GET /api/products/{id}/documents`, `GET /api/products/{id}/document-files/{fileId}/download` | `Product.Read`         | Không gọi API / ẩn hành động khi thiếu quyền                                 |
| Logo trên thẻ sản phẩm và Product 360°   | `GET /api/products/{id}/logo`                                                                 | Đã đăng nhập           | 404 dùng biểu tượng mặc định; không cần gọi chi tiết Product.Read để lấy ảnh |

Contract 360° chỉ hiển thị `INTRODUCTION` (Tài Liệu Sản Phẩm) và `CONTRACT_TEMPLATE` (Hợp đồng mẫu) từ API Product Documents. Đã bỏ khối Hồ Sơ / SOW và nguồn `overview.documents` cũ; không còn phụ thuộc quyền `Document.*` hay chờ `files[]` trong overview. Logo dùng `logoFileId` nếu portfolio/profile có trả; nếu trường vắng thì đọc trực tiếp endpoint logo private (BFF không cache), không tải thêm một API chi tiết cho mỗi thẻ.

**Giá trị từng lát donut MebiOS còn thiếu:** `packageMix[]` và `industryMix[]` đang dùng `value` làm tỷ lệ phần trăm. BE cần trả riêng giá trị gốc và tỷ lệ, đồng thời xác nhận `packageMix` là cơ cấu doanh thu hay số thuê bao. FE hiển thị `— (xx%)` khi thiếu giá trị gốc, không suy ngược từ tỷ lệ làm tròn và tổng ở tâm vòng.

## Tài Liệu (SaaS, Solution) — `/documents` (Tổng Quan) & `/documents/ai` (Tương Tác AI)

`/documents` (Tổng Quan) vẫn là placeholder ("Đang phát triển") khi BE chưa cấp policy `Document.*`; hiển thị cho mọi tài khoản đã đăng nhập.

| Thao tác trên giao diện                                     | API (BFF → BE)                                                                                                              | Policy                                                                | Khi thiếu quyền                                     |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------- |
| Mở Tương Tác AI, xem lịch sử, cuộn tải lượt cũ hơn          | `GET /api/ai/chat/history?conversationId&beforeId&pageSize`                                                                 | `Ai.Chat` (route, menu con)                                           | ẩn menu con Tương Tác AI; route báo thiếu quyền     |
| Gửi câu hỏi                                                 | `POST /api/ai/chat`                                                                                                         | `Ai.Chat`                                                             | (không vào được màn)                                |
| Xem danh sách cuộc trò chuyện của mình                      | `GET /api/ai/chat/conversations?page&pageSize`                                                                              | `Ai.Chat`                                                             | (không vào được màn)                                |
| Đổi tên / xoá cuộc trò chuyện của mình                      | `PATCH`, `DELETE /api/ai/chat/conversations/{id}`                                                                           | `Ai.Chat`                                                             | (không vào được màn)                                |
| Xem trước / tải tài liệu trong khung xem                    | `GET /api/documents/{id}/preview`, `GET /api/documents/{id}/download-url`; không có link thì `GET /api/documents/{id}/file` | `Document.Read` hoặc `Document.ReadAll`                               | khung xem báo thiếu quyền                           |
| Mở / tải tài liệu trong câu trả lời AI                      | `GET /api/documents/{id}/file`, `GET /api/accounting-documents/{id}/file` (`?download=true` để tải)                         | `Document.Read` hoặc `Document.ReadAll`; `AccountingDocument.ReadAll` | AI chỉ liệt kê tài liệu tài khoản được xem          |
| Đồng bộ SharePoint                                          | `POST /api/documents/sync-sharepoint`                                                                                       | `Document.Sync`                                                       | ẩn nút                                              |
| Hủy đồng bộ SharePoint đang chạy                            | `POST /api/documents/sync-sharepoint/cancel`                                                                                | `Document.Sync`                                                       | ẩn nút                                              |
| Xem / đổi / khôi phục link SharePoint (Cấu hình SharePoint) | `GET`, `PUT`, `DELETE /api/documents/sharepoint-config`                                                                     | `Document.Sync`                                                       | ẩn nút Cấu hình SharePoint (chỉ ở Quản Lý Tài Liệu) |
| Bật / tắt tài liệu SharePoint cho cả hệ thống               | `PATCH /api/documents/sharepoint-config/toggle`                                                                             | `Document.Sync`                                                       | ẩn nút Cấu hình SharePoint (chỉ ở Quản Lý Tài Liệu) |
| Upload / thay file tài liệu trên 20 MB (tối đa 1,5 GB)      | `POST /api/documents/upload/init`, `POST /api/documents/upload/commit`, `PUT /api/documents/{id}/upload/commit`             | tạo: `Document.Create`; thay file: `Document.Update`                  | ẩn nút Upload / Sửa                                 |

**Quản Lý Tài Liệu** (`/document-library`, Cấu Hình Hệ Thống → Nhập Số Liệu): menu và route cần `DocumentFolder.ReadAll`, không dùng `Document.ReadAll` để role chỉ có BOD Sales không thấy màn quản trị. Danh sách tài liệu trong màn vẫn cần thêm `Document.ReadAll` (`GET /api/documents`); cây thư mục nhận một trong hai quyền. Cây và danh sách nằm chung tab **Thư mục & tài liệu**: thiếu `Document.ReadAll` thì chỉ hiện cây, không gọi API tài liệu. Ở màn phân quyền, nhóm **Thư mục tài liệu** nằm dưới Cấu Hình Hệ Thống → Nhập Số Liệu; nhóm **Tài liệu** có quyền xem ở BOD Sales, quyền thêm / sửa / xoá / đồng bộ ở Nhập Số Liệu. Đây là chặn ở giao diện: người có `Document.ReadAll` vẫn đọc dữ liệu tài liệu qua API vì BOD Sales cần quyền đó.

## Đối Tác & Khách Hàng — CRM chỉ xem + Quản Lý CRM nhập liệu

Menu **Đối Tác & Khách Hàng** mở Tổng Quan (`/crm`) và có đúng 3 mục con **Lead | Opty | Won** (`/crm/leads`, `/crm/opportunities`, `/crm/closed-won`). Bấm thẻ mở chi tiết chỉ đọc (`/crm/leads/{id}`, `/crm/opportunities/{id}`, `/crm/closed-won/{id}`), kể cả khi tài khoản có quyền ghi. Không có tạo, sửa, xoá, chuyển đổi, chốt thắng/thua hoặc kéo đổi giai đoạn trong luồng này. Menu và route danh sách cần `ReadAll`; thẻ/route chi tiết cần `Read` độc lập. Won luôn lọc `stage=CLOSED_WON`.

**Cấu Hình Hệ Thống → Quản Lý CRM** giữ các thao tác theo quyền tại `/leads`, `/leads/{id}`, `/opportunities`, `/opportunities/{id}`, tab Won tại `/opportunities/closed-won` và Customer tại `/crm/customers`. Các route `/leads` và `/opportunities` hiển thị màn quản lý, không redirect về CRM chỉ xem.

| Thao tác trên giao diện                                                                    | API (BFF → BE)                                           | Policy                                                                   | Khi thiếu quyền                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Xem tổng quan Phễu Kinh doanh (`/crm`)                                                     | `GET /api/crm/analytics/funnel`                          | `CrmAnalytics.FunnelRead`                                                | ẩn tab Tổng quan phễu; route báo thiếu quyền                                                                                                                                                                                |
| Danh sách Lead CRM (`/crm/leads`, chỉ xem)                                                 | `GET /api/crm/leads`                                     | `CrmLead.ReadAll`                                                        | ẩn tab Khách hàng tiềm năng; route báo thiếu quyền                                                                                                                                                                          |
| Thẻ Khách Hàng Tiềm Năng Ưu Tiên (`/crm`, top 5 Lead đang theo dõi)                        | `GET /api/crm/leads/priority-top`                        | `CrmLead.ReadAll`                                                        | ẩn thẻ                                                                                                                                                                                                                      |
| Chi tiết Lead CRM (`/crm/leads/{id}`, chỉ xem)                                             | `GET /api/crm/leads/{id}`                                | `CrmLead.Read`                                                           | bấm thẻ không điều hướng; route báo thiếu quyền                                                                                                                                                                             |
| Danh sách Lead CRUD (`/leads`)                                                             | `GET /api/crm/leads`                                     | `CrmLead.ReadAll`                                                        | ẩn tab Lead trong Cấu hình                                                                                                                                                                                                  |
| Chi tiết Lead CRUD (`/leads/{id}`)                                                         | `GET /api/crm/leads/{id}`                                | `CrmLead.Read`                                                           | route báo thiếu quyền                                                                                                                                                                                                       |
| **Tạo / Sửa / Xoá Lead** (chỉ `/leads`)                                                    | `POST` / `PUT` / `DELETE /api/crm/leads…`                | `CrmLead.Create` / `Update` / `Delete`                                   | ẩn nút tương ứng. Form Lead bắt buộc `partnerId` (Customer); company/contact optional (BE kế thừa)                                                                                                                          |
| **Chuyển sang Cơ hội** (chỉ Cấu hình)                                                      | `POST /api/crm/leads/{id}/convert`                       | `CrmLead.Convert`                                                        | ẩn nút Chuyển sang Cơ hội                                                                                                                                                                                                   |
| **Sửa ngày Lead** (nút "Sửa Ngày", chỉ `/leads/{id}`; dùng được cả khi Lead đã Chuyển đổi) | `PATCH /api/crm/leads/{id}/dates`                        | `CrmLead.Update` hoặc `CrmLead.Convert`                                  | ẩn nút khi thiếu cả hai quyền. Ô "Ngày chuyển sang Cơ hội" chỉ hiện khi Lead `CONVERTED`                                                                                                                                    |
| **Sửa ngày Cơ hội** (nút "Sửa Ngày", chỉ `/opportunities/{id}`; mọi giai đoạn)             | `PATCH /api/crm/opportunities/{id}/dates`                | `CrmOpportunity.Update` hoặc `CrmOpportunity.Close`                      | ẩn nút khi thiếu cả hai quyền. Ô "Ngày chốt" chỉ hiện khi `CLOSED_WON`/`CLOSED_LOST`                                                                                                                                        |
| Won (`/crm/closed-won`, chỉ xem; `/opportunities/closed-won`, Cấu hình)                    | `GET /api/crm/opportunities?stage=CLOSED_WON`            | `CrmOpportunity.ReadAll`                                                 | ẩn segment; route chặn truy cập; danh sách dạng thẻ như Lead; bấm bản ghi cần `CrmOpportunity.Read`; không có nút tạo / xoá tại danh sách                                                                                   |
| Danh sách Opty CRM (`/crm/opportunities`, chỉ xem)                                         | `GET /api/crm/opportunities`                             | `CrmOpportunity.ReadAll`                                                 | ẩn tab Cơ hội & Pipeline                                                                                                                                                                                                    |
| Chi tiết Cơ hội CRM (`/crm/opportunities/{id}`, chỉ xem)                                   | `GET /api/crm/opportunities/{id}`                        | `CrmOpportunity.Read`                                                    | bấm thẻ không điều hướng; route báo thiếu quyền                                                                                                                                                                             |
| Pipeline CRUD (`/opportunities`)                                                           | `GET /api/crm/opportunities/pipeline`                    | `CrmOpportunity.ReadAll`                                                 | ẩn tab Cơ hội trong Cấu hình                                                                                                                                                                                                |
| Chi tiết Cơ hội CRUD (`/opportunities/{id}`)                                               | `GET /api/crm/opportunities/{id}`                        | `CrmOpportunity.Read`                                                    | route báo thiếu quyền                                                                                                                                                                                                       |
| **Tạo / Sửa / Xoá / kéo giai đoạn** (chỉ `/opportunities`)                                 | `POST` / `PUT` / `DELETE` / `PATCH /stage`               | `CrmOpportunity.Create` / `Update` / `Delete`                            | ẩn nút; tắt kéo thả trên CRM view. Cơ hội đã Chốt (Thắng/Thua): nút "Sửa Tên" (cùng `Update`) chỉ đổi Tên + Ghi chú, BE bỏ qua trường khác.                                                                                 |
| **Chốt thắng / Đóng thất bại** (chỉ Cấu hình)                                              | `POST /close-won`, `POST /close-lost`                    | `CrmOpportunity.Close`                                                   | ẩn 2 nút. Close-won rẽ theo `needDescription`: `PROJECT`/`DIGITAL_TRANSFORMATION` → Project; `SAAS` → SaasSubscription (cần `Product.ReadAll` để chọn SP); `OTHER`/null → chỉ chốt Opty. Customer `DRAFT→ACTIVE` khi thắng. |
| Đối tác CRM (`/crm/partners`, chỉ xem)                                                     | `GET /partners`                                          | `Partner.ReadAll`                                                        | ẩn tab Đối tác CRM                                                                                                                                                                                                          |
| Chi tiết Đối tác CRM (`/crm/partners/{id}`, chỉ xem)                                       | `GET /partners/{id}`                                     | `Partner.Read`                                                           | route báo thiếu quyền                                                                                                                                                                                                       |
| Đối tác CRUD (`/partners`)                                                                 | `GET /partners`                                          | `Partner.ReadAll`                                                        | ẩn tab Đối tác trong Cấu hình                                                                                                                                                                                               |
| **Tạo / Sửa / Xoá Đối tác** (chỉ `/partners`)                                              | `POST` / `PUT` / `DELETE /partners…`                     | `Partner.Create` / `Update` / `Delete`                                   | ẩn nút tương ứng                                                                                                                                                                                                            |
| Danh mục Khách hàng (`/crm/customers`)                                                     | `GET /api/crm/customers/portfolio`                       | `CrmCustomer.ReadAll`                                                    | ẩn tab Khách hàng; route báo thiếu quyền                                                                                                                                                                                    |
| Hồ sơ Khách hàng 360 (`/crm/customers/{id}`)                                               | `GET /api/crm/customers/{id}/360`                        | `CrmCustomer.Read`                                                       | bấm thẻ không điều hướng; route báo thiếu quyền                                                                                                                                                                             |
| **Thêm / Sửa** khách hàng (không có ô mã; tạo mới FE tự sinh `code`)                       | `POST /api/crm/customers`, `PUT /api/crm/customers/{id}` | `CrmCustomer.Create` / `CrmCustomer.Update`                              | ẩn nút Thêm / Sửa. `400` mã rỗng; `409` trùng mã → toast `detail`                                                                                                                                                           |
| **Xoá** khách hàng (dùng chung bản ghi đối tác)                                            | `DELETE /api/partners/{id}`                              | `Partner.Delete`                                                         | ẩn nút Xoá. `409` khi đang là khách hàng chính của dự án chưa xoá                                                                                                                                                           |
| **Tạo Cross-sell / Upsell** từ Customer 360                                                | `POST /api/crm/customers/{id}/cross-sell`                | `CrmOpportunity.Create`                                                  | ẩn nút Tạo Cross-sell / Upsell                                                                                                                                                                                              |
| Bộ lọc & dropdown chéo (Lĩnh vực / Nhân sự / Đối tác / Dự án)                              | `GET /industries`, `/users`, `/partners`, `/projects`    | `Industry.ReadAll`, `User.ReadAll`, `Partner.ReadAll`, `Project.ReadAll` | không gọi API thiếu quyền; ẩn bộ lọc / giữ option mặc định                                                                                                                                                                  |

### Người đại diện & danh bạ công ty

Chi tiết Lead (`/leads/{id}` và `/crm/leads/{id}`) đọc trực tiếp `representativeName` và toàn bộ `contacts` trong response API chi tiết Lead theo quyền đọc Lead hiện có. Không gọi thêm API hồ sơ/danh bạ công ty, không yêu cầu `CrmCustomer.Read`/`Partner.Read` cho các dữ liệu đã được BE trả trong Lead. Danh sách luôn chỉ đọc, không chọn liên hệ chính, không suy ra từ `contactName`/`phone`/`email` cũ.

Theo contract BE về người đại diện và người liên hệ.
Lead giữ `contactName`; Customer/Partner dùng `representativeName`. Danh bạ là dữ liệu con của công ty.

Drawer sửa Lead đã gắn công ty dùng `CompanyContactsSection` với `scope="customer"` và mã khách hàng đang chọn (mặc định `lead.partnerId`), thay cho ba ô liên hệ cũ. Đọc danh bạ cần `CrmCustomer.Read`; thêm/sửa/xóa cần `CrmCustomer.Update`. Liên hệ được lưu độc lập ngay trong form liên hệ, làm mới cache CRM (bao gồm chi tiết Lead); hủy drawer Lead không hoàn tác danh bạ đã lưu. Không đồng bộ ngược danh bạ vào `contactName`/`phone`/`email` cũ và không suy ra liên hệ chính. Phần chi tiết Lead bên ngoài vẫn chỉ đọc dữ liệu từ API Lead theo quyền đọc Lead.

| Thao tác                                                    | API                                                                                                  | Policy                              | Khi thiếu quyền                                                                  |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------- |
| Xem danh bạ khách hàng (hồ sơ 360 và drawer sửa khách hàng) | `GET /api/crm/customers/{id}/contacts`                                                               | `CrmCustomer.Read`                  | Không gọi API, ẩn danh bạ                                                        |
| Thêm / sửa / xóa người liên hệ của khách hàng               | `POST /api/crm/customers/{id}/contacts`, `PUT / DELETE /api/crm/customers/{id}/contacts/{contactId}` | `CrmCustomer.Update`                | Ẩn nút thêm và menu thao tác; item chỉ đọc                                       |
| Xem danh bạ đối tác                                         | `GET /api/partners/{id}/contacts`                                                                    | `Partner.Read`                      | Không gọi API, ẩn danh bạ                                                        |
| Thêm / sửa / xóa người liên hệ của đối tác                  | `POST /api/partners/{id}/contacts`, `PUT / DELETE /api/partners/{id}/contacts/{contactId}`           | `Partner.Update`                    | Ẩn nút thêm và menu thao tác; thông tin công ty vẫn chỉ đọc                      |
| Tải danh bạ để chọn người liên hệ dự án                     | `GET /api/projects/customers/{customerId}/contacts`                                                  | `Project.Read`                      | Không gọi API, khóa bộ chọn và giữ người liên hệ đã lưu; không yêu cầu quyền CRM |
| Lưu lựa chọn người liên hệ dự án                            | `POST /api/projects`, `PUT /api/projects/{id}`                                                       | `Project.Create` / `Project.Update` | Theo quyền lưu form dự án hiện tại                                               |

Xóa người liên hệ dùng quyền **Update**, không phải `Partner.Delete`; hộp xác nhận giải thích việc ẩn khỏi mọi dự án. Bỏ chọn trong dự án chỉ gỡ liên kết của dự án đó.

### Nhập danh bạ ngay khi tạo Lead / Customer

- Nhóm **Thông Tin Khách Hàng** của drawer tạo Lead có thêm **Người đại diện** cho công ty mới: cần `CrmCustomer.Read` + `CrmCustomer.Update`. POST Lead vẫn theo contract cũ (không gửi `representativeName`); sau khi có công ty mới, FE GET hồ sơ 360 và PUT công ty với tên đại diện cùng các trường hồ sơ đang có. Bước này có checkpoint riêng trước danh bạ. Với công ty đã có hoặc drawer sửa Lead, đại diện chỉ đọc từ hồ sơ 360 và không bị cập nhật qua thao tác lưu Lead.

- Nút **Thêm Khách Hàng** tại `/crm/customers` chuyển tới `/crm/customers/create`, route dùng `CrmCustomer.Create`, fallback là `CrmCustomerCreateSkeleton`. Form trang có Thông Tin Khách Hàng và Danh Sách Người Liên Hệ; nút lưu dùng thanh hành động sticky của `Page`. Không có `CrmCustomer.ReadAll` thì không hiện breadcrumb/hủy về danh sách; sau tạo chỉ mở hồ sơ nếu có `CrmCustomer.Read`, nếu không có cả hai quyền đọc thì reset form tại chỗ.
- Tại `/crm/customers/{id}`, tab **Hồ Sơ** dùng form chỉnh sửa trực tiếp khi có `CrmCustomer.Update`, nút **Lưu thay đổi** ở thanh hành động của `Page` gọi `PUT /api/crm/customers/{id}`. Không có quyền Update thì giữ hồ sơ chỉ đọc và ẩn nút lưu; route vẫn yêu cầu `CrmCustomer.Read`. Chuyển tab giữ dữ liệu chưa lưu. Skeleton trong trang và fallback của route khớp bố cục form theo quyền.
- **Tạo Lead vẫn là drawer**. Nhập nhiều người liên hệ đủ 5 trường cần `CrmCustomer.Update` và `CrmCustomer.Read`: sau POST Lead, dùng `partnerId` để ghi danh bạ; nếu BE đã tự sinh người đầu tiên cho công ty mới, GET danh bạ để tìm đúng bản ghi theo tên/điện thoại/email rồi PUT bổ sung chức danh/ghi chú. Không tìm thấy duy nhất một bản ghi thì dừng, không POST thêm bản trùng. Thiếu quyền danh bạ vẫn giữ 3 ô liên hệ ban đầu của Lead như contract.
- Danh bạ chờ trong form tạo Customer (kể cả form tạo nhúng) cần `CrmCustomer.Update`; không yêu cầu `Read` vì không cần tìm bản ghi BE tự sinh. Tạo Customer vẫn chỉ cần `CrmCustomer.Create` nếu không nhập danh bạ.
- Kiểm tra toàn bộ dữ liệu trước khi ghi. Một lần bấm Tạo sẽ POST hồ sơ chính rồi POST từng liên hệ; đây là hai bước trên FE, không phải transaction BE và không gửi thêm trường ngoài contract vào POST Lead/Customer. Nhóm liên hệ trống hoàn toàn bị bỏ qua.
- Nếu bước sau lỗi: giữ ID hồ sơ chính và ID từng liên hệ đã nhận phản hồi thành công trong phiên form, khóa phần hồ sơ chính, giữ phần liên hệ chưa lưu và hiện **Tiếp tục lưu thông tin**. Thử lại không POST lại các bản ghi đã được xác nhận lưu. Đóng drawer/rời trang sẽ kết thúc phiên checkpoint; không tự xóa/rollback dữ liệu đã ghi. Quyền upload logo không thay đổi.

## Nhập số liệu phân hệ 1 — `/data-entry`

> **Lưu ý:** Toàn bộ policy dưới đây là **tạm, sẽ thay bằng `Finance.*` / `Accounting.*` / `HrMetric.*` / `Subscription.*` khi BE cấp**. Dữ liệu hiện đi qua BFF mock `/api/mock/data-entry/*`.

| Thao tác trên giao diện                                         | API (BFF mock → BE đề xuất)                                                | Policy tạm                                           | Khi thiếu quyền                                                  |
| --------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| Mở màn Nhập số liệu, xem tình trạng nhập 12 tháng & 4 tab       | `GET /api/mock/data-entry/*`                                               | `CompanyExpense.ReadAll`                             | ẩn menu, trang báo thiếu quyền                                   |
| Lưu form theo tháng (Tài chính, Kế toán, Nhân sự, Chi phí SaaS) | `PUT /api/mock/data-entry/{finance\|accounting\|hr\|saas-costs}/{yyyy-MM}` | `CompanyExpense.Create` hoặc `CompanyExpense.Update` | form chỉ xem, ẩn nút Lưu, Sao chép tháng trước, Đặt về chưa nhập |
| Thêm dòng mới (Thuê bao SaaS)                                   | `POST /api/mock/data-entry/subscriptions`                                  | `CompanyExpense.Create`                              | ẩn nút Thêm dòng                                                 |
| Sửa dòng (Thuê bao SaaS)                                        | `PUT /api/mock/data-entry/*/{id}`                                          | `CompanyExpense.Update`                              | ẩn mục Sửa, tắt double-click                                     |
| Xoá dòng (Thuê bao SaaS)                                        | `DELETE /api/mock/data-entry/*/{id}`                                       | `CompanyExpense.Delete`                              | ẩn mục Xoá                                                       |
| Chọn sản phẩm thật ở tab SaaS                                   | `GET /api/products`                                                        | `Product.ReadAll`                                    | không gọi API; chuyển sang ô nhập tên sản phẩm thủ công          |
| **+ Thêm gói** trong ô Gói SaaS (tab SaaS, khoá theo sản phẩm)  | `POST /api/saas-categories`                                                | `SaasCategory.Create`                                | ẩn lựa chọn + Thêm gói                                           |

## Hồ sơ kế toán — `/accounting-documents` + khối Hồ Sơ Kế Toán ở Điều Hành `/`

| Thao tác trên giao diện                                                | API BE                                                                                           | Policy                       | Khi thiếu quyền                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------- | ---------------------------------- |
| Mở trang, xem danh sách hồ sơ & tab Danh mục                           | `GET /api/accounting-documents`, `GET /api/accounting-document-categories`                       | `AccountingDocument.ReadAll` | ẩn tab menu, trang báo thiếu quyền |
| **Xem PDF** ở trang nhập                                               | `GET /api/accounting-documents/{id}/file`                                                        | `AccountingDocument.ReadAll` | (cùng quyền mở trang)              |
| **Thêm hồ sơ** / **Thêm danh mục**                                     | `POST /api/accounting-documents` (multipart), `POST /api/accounting-document-categories`         | `AccountingDocument.Create`  | ẩn nút Thêm                        |
| **Sửa hồ sơ** (đổi thông tin, trạng thái, thay PDF) / **Sửa danh mục** | `PUT /api/accounting-documents/{id}` (multipart), `PUT /api/accounting-document-categories/{id}` | `AccountingDocument.Update`  | ẩn mục Sửa                         |
| **Xoá hồ sơ** / **Xoá danh mục** (xoá mềm)                             | `DELETE /api/accounting-documents/{id}`, `DELETE /api/accounting-document-categories/{id}`       | `AccountingDocument.Delete`  | ẩn mục Xoá                         |
| Khối Hồ Sơ Kế Toán ở Điều Hành + **Xem PDF**                           | `GET /api/v1/dashboard/executive/accounting-documents?year`, `…/{id}/file`                       | `Dashboard.ExecutiveRead`    | (cùng quyền xem Điều Hành)         |

## Chưa khớp với BE (cần hỏi BE)

| Mục                   | Hiện trạng                                                                                 | Hệ quả                              |
| --------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| `Project.Export`      | FE có nút **Xuất báo cáo** (chưa nối API, chỉ hiện thông báo) nhưng BE **không có** mã này | chỉ super admin thấy nút            |
| `AiAgent.*`, `Menu.*` | BE không có mã nào; màn AI vẫn dùng dữ liệu mock                                           | tài khoản thường không thấy menu AI |

### Logo và tài liệu trong Tạo sản phẩm

Trang `/products/create` vẫn yêu cầu `Product.Create`. Chọn logo, thêm/sửa/gỡ tài liệu chờ chỉ hiển thị khi có thêm `Product.Update`, vì API con yêu cầu quyền này. Tệp được giữ trên trình duyệt trước khi tạo. Sau khi có ID sản phẩm, FE mới gọi upload logo và luồng stage → tạo tài liệu. Nếu một bước sau khi tạo lỗi, giữ ID, OperationId và tiến trình trong phiên trang; thử lại chỉ chạy phần chưa hoàn thành, không gọi lại POST sản phẩm. Không có `Product.ReadAll` thì sau khi hoàn tất vẫn ở form đã reset như hiện tại. Khối **Gói Dịch Vụ MebiOS** chờ (thêm/sửa/gỡ gói) chỉ hiển thị khi có `SaasCategory.Create`; gói được giữ trên trình duyệt và FE gọi `POST /api/saas-categories` với ID sản phẩm vừa tạo, sau logo và tài liệu, cũng theo cơ chế thử lại chỉ phần chưa xong.

Trong form tạo/sửa Dự án, nút **Thêm nhanh người liên hệ** yêu cầu đã chọn khách hàng, form có thể sửa, `Project.Read` và (`CrmCustomer.Update` hoặc `Partner.Update`). Ưu tiên POST CRM Customer, fallback POST Partner theo quyền Update tương ứng, không đòi quyền Read CRM/Partner. Lưu thành công thêm option và tự chọn ID mới; liên kết chỉ được ghi khi lưu dự án. Danh bạ công ty được lưu ngay cả khi hủy form dự án. Không bắt buộc có liên hệ vì contract cho phép `contactIds: []`.

Drawer Chốt Thắng, nhánh tạo Dự án/CĐS mới: chọn liên hệ cần `Project.Read` + `Project.Update`; danh bạ nạp bằng endpoint dự án, thêm nhanh dùng quyền Update CRM Customer/Partner. Luồng chốt thắng vẫn theo quyền hiện có khi không có quyền chọn. Sau close-won thành công, giữ checkpoint và khóa thông tin chốt; bước hai GET dự án mới nhất và PUT danh sách liên hệ, giữ profile/revision. Retry chỉ chạy bước hai. Chọn dự án có sẵn không ghi đè liên hệ. Drawer không đổi bố cục trang chi tiết, skeleton trang không cần thay đổi; trạng thái tải danh bạ dùng shared MultiSelectField.

Chi tiết Opty và Chốt thắng (`/opportunities/{id}`, `/crm/opportunities/{id}`, `/crm/closed-won/{id}`) hiển thị đại diện và toàn bộ liên hệ trực tiếp từ `representativeName`/`contacts` trong API chi tiết cơ hội theo quyền `CrmOpportunity.Read` hiện có. Danh sách chỉ xem, không yêu cầu thêm quyền CRM Customer/Partner, không gọi thêm API công ty và không suy ra người liên hệ chính hay liên hệ dự án.

## AOP — báo cáo và quản lý kế hoạch

Theo `FE_AOP_INTEGRATION_GUIDE.md` do BE cung cấp ngày 28/12/2026, FE gọi `/api/aop/*` qua BFF tới `/api/v1/aop/*`.

| Thao tác                             | Route                         | Policy                           |
| ------------------------------------ | ----------------------------- | -------------------------------- |
| Báo cáo AOP                          | `/overview/aop`, report       | `Aop.ReportRead`                 |
| Xem kế hoạch nhập liệu               | `/aop-plans`, plans           | `Aop.Read`                       |
| Lookups, danh sách/file hồ sơ        | lookups, documents, download  | `Aop.Read` hoặc `Aop.ReportRead` |
| Lưu số liệu, stage/gắn/sửa/xóa hồ sơ | plans PUT; document mutations | `Aop.Update`                     |

Menu/route/CTA sử dụng ba quyền độc lập này. `Aop.Update` nằm trong `CTA_GATED_POLICIES`. Không dùng `MonthlyMetric.*` hoặc `Dashboard.ExecutiveRead` thay quyền AOP. Người chỉ có `Aop.ReportRead` vẫn truy cập mục AOP trong Tài Chính - Kế Toán, không hiện các màn tổng quan khác nếu thiếu quyền. Màn báo cáo không có nút ghi dữ liệu.

Kế Hoạch AOP là menu riêng thuộc Cấu Hình Hệ Thống, ngang cấp Nhập Số Liệu; `/aop-plans` không còn là tab của nhóm Nhập Số Liệu. Menu riêng tiếp tục yêu cầu `Aop.Read`.

### Bộ chọn tài liệu công ty trong form sản phẩm (30/12/2026)

| Thao tác                                   | Endpoint                                                                                         | Quyền                                                          | Thiếu quyền                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------- |
| Duyệt cây / tìm tài liệu trong Kho Công Ty | `GET /api/document-folders/tree?isActive=true`, `GET /api/documents?source=MANUAL&isActive=true` | `Document.ReadAll` theo luồng kho hiện tại; BE lọc AccessLevel | Không gọi API, hiện thông báo thiếu quyền               |
| Gắn 1–50 tài liệu công ty vào sản phẩm     | `POST /api/products/{id}/documents/from-company`                                                 | `Product.Update`; BE kiểm tra AccessLevel từng tài liệu        | Ẩn thao tác ghi; trang tạo còn yêu cầu `Product.Create` |
| Xem / tải qua SAS hoặc stream dự phòng     | `GET /api/products/{id}/document-files/{fileId}/download-url?inline=true/false`                  | `Product.Read`                                                 | Không hiển thị thao tác xem/tải                         |

Bộ chọn dùng public barrel `@/features/documents`, giữ lựa chọn và metadata xuyên phân trang/tìm kiếm. Cả truy vấn theo thư mục và tìm kiếm đều gửi `source=MANUAL&isActive=true`; không suy ra fileAttachmentId từ companyDocumentId. Ngày và quyền AI chung áp dụng cho batch. Nguồn hệ thống không nhập tên/ghi chú; mỗi item chỉ gửi companyDocumentId và BE lấy tên tài liệu nguồn. BE copy server-side, không tải lại file. Tạo sản phẩm mới gửi batch sau khi có ID. POST import tắt tự retry mạng; batch đã thành công được bỏ qua khi tiếp tục phần khác. Batch mất kết nối/5xx được giữ trạng thái chưa xác định để kiểm tra danh sách trước khi thêm lại. Các điểm BE chưa xác nhận ghi tại [FE_PRODUCT_DOCUMENTS_IMPLEMENTATION.md](FE_PRODUCT_DOCUMENTS_IMPLEMENTATION.md).

## Quyền Trợ Lý AI Theo User (30/12/2026)

| Thao tác                                      | Endpoint BE (BFF thêm `/api`)    | Policy                             | Không đủ quyền           |
| --------------------------------------------- | -------------------------------- | ---------------------------------- | ------------------------ |
| Xem cấu hình AI của user                      | `GET /users/{id}/ai-permissions` | `User.Read` **hoặc** `User.Update` | Không gọi GET            |
| Lưu toàn bộ quyền AI (kể cả bỏ hết bằng `[]`) | `PUT /users/{id}/ai-permissions` | `User.Update`                      | Chỉ xem, ẩn Lưu quyền AI |

Role chỉ giữ `Ai.Chat`; sáu quyền `Ai.ReadCompanyDocument`, `Ai.ReadProjectContract`, `Ai.ReadProjectDelivery`, `Ai.ReadAllProjects`, `Ai.ReadAccountingDocument`, `Ai.SendEmail` thuộc cấu hình user, không thuộc catalog RBAC Role.

`/users/[id]` cho `User.Read` hoặc `User.Update`: người chỉ có Update được xem/lưu riêng khối quyền AI, không gọi GET hồ sơ (`User.Read`) hoặc tải catalog Role. Khi có Read, trang giữ form hồ sơ và thêm khối AI với thao tác lưu độc lập. Khối AI không phụ thuộc `Role.ReadAll`.

`isSuperAdministrator` từ API khóa khối AI và hiển thị toàn bộ đang bật, không suy ra từ id/role name. `hasAiChat=false` cảnh báo nhưng vẫn cho cấu hình trước. Quyền đọc tài liệu/cấp bảo mật/phạm vi PM-Sales và gửi email do BE thực thi ở lượt chat tiếp theo. FE không chuyển quyền Role cũ thành quyền User.
