# Kiến trúc Chuẩn hóa Backend & API Contract (Auth + Dự án)

> **Tài liệu Hợp đồng Tích hợp chính thức giữa `bod-dashboard` (Next.js 16 FE/BFF) và `mebisoft-bod-api` (Backend).**
> Kế thừa và chuẩn hóa trực tiếp từ kiến trúc thực chiến của hệ thống `recruitment-system/api` (**.NET 10 · C# 13 · Modular Monolith · CQRS Mediator · FluentValidation · PostgreSQL snake_case**), đồng thời khớp 1:1 với tầng HTTP/Auth/Form của `bod-dashboard`.

---

## Phần 1. Kiến trúc Dự án BE & Cơ chế Xử lý Tập trung (Centralized Architecture)

### 1.1. Cấu trúc Giải pháp Modular Monolith chuẩn

Tham chiếu trực tiếp mô hình đã kiểm chứng tại `recruitment-system/api`, dự án Backend tổ chức thành **4 tầng + các Module nghiệp vụ độc lập**:

```text
mebisoft-bod-api/
├── Directory.Packages.props                 # Quản lý tập trung phiên bản NuGet toàn solution
├── src/
│   ├── MebisoftOs.Domain/                   # Entities gốc (BaseEntity, AuditableEntity), Enums — 0 dependency ngoài
│   ├── MebisoftOs.SharedKernel/             # Xử lý tập trung: AppResponse<T>, PagedResult<T>, ValidationBehavior,
│   │                                        # GlobalExceptionHandler, CustomAuthorizationMiddlewareResultHandler,
│   │                                        # ICurrentUser, IDateTimeService, IAuditService, Localization
│   ├── Modules/                             # Mỗi Module là 1 Class Library độc lập (CQRS Commands / Queries / Validators)
│   │   ├── MebisoftOs.Modules.Identity/     # Auth, RefreshToken, Role, Permission, RolePermission, UserRole
│   │   ├── MebisoftOs.Modules.Projects/     # Quản trị Danh mục Dự án, Mốc nghiệm thu, Sức khoẻ Tài chính, Xuất Excel
│   │   ├── MebisoftOs.Modules.Dashboard/    # Tổng hợp chỉ số điều hành BOD theo Tháng / Quý / Năm
│   │   ├── MebisoftOs.Modules.Products/     # Danh mục Sản phẩm SaaS & ARR
│   │   ├── MebisoftOs.Modules.AiAgents/     # Điều phối & Telemetry AI Agent
│   │   ├── MebisoftOs.Modules.Partners/     # Hệ sinh thái Đối tác
│   │   └── MebisoftOs.Modules.Notifications/# Thông báo điều hành + SignalR / Realtime
│   ├── MebisoftOs.Infrastructure/           # Composition Root: ApplicationDbContext (EF Core + Npgsql snake_case),
│   │                                        # cài đặt toàn bộ I<Module>DbContext, JwtTokenService, AuditService, DateTimeService
│   └── MebisoftOs.Api/                      # Thin Controllers, Dynamic Policy Authorization, RateLimiter, CORS, Scalar OpenAPI
└── tests/
    └── MebisoftOs.Tests/                    # Integration & Handler Tests (EF Core InMemory / Testcontainers)
```

**3 Luật ranh giới Module bắt buộc:**

1. **Cô lập phụ thuộc ngang**: Các project trong `Modules/*` chỉ được tham chiếu `Domain` và `SharedKernel` — **tuyệt đối không tham chiếu chéo sang Module khác**, không tham chiếu `Infrastructure` hay `Api`.
2. **DbContext Interface Segregation**: Có duy nhất **1 `ApplicationDbContext`** và **1 lịch sử Migration** ở `Infrastructure`, nhưng mỗi Module chỉ nhìn thấy interface riêng của mình (VD: `IProjectsDbContext`, `IIdentityDbContext`). Giao tiếp liên module bắt buộc đi qua Facade Interface trong `SharedKernel/Contracts` hoặc sự kiện `INotification` của `Mediator`.
3. **Thin Controller**: Controller tuyệt đối không chứa logic nghiệp vụ và **không viết `try/catch` thủ công**; chỉ nhận DTO/Query, gọi `await mediator.Send(..., ct)` và trả `.ToActionResult()`.

---

### 1.2. Sáu Cơ chế Xử lý Tập trung (Centralized Cross-Cutting Pipelines)

| Cơ chế tập trung                    | Thành phần đảm nhiệm (BE)                                                                     | Quy tắc chuẩn hóa đồng bộ với FE (`bod-dashboard`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :---------------------------------- | :-------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. Envelope Thành công**          | `AppResponse<T>` + `.ToActionResult()`                                                        | Mọi JSON thành công (`200`, `201`) luôn bọc `{ result: true, statusCode, message, traceId, data }`. Danh sách phân trang bọc `PagedResult<T>` (`items`, `total`, `page`, `pageSize`, `totalPages`). Ngoại lệ duy nhất: endpoint tải file `.xlsx` trả binary stream trực tiếp.                                                                                                                                                                                                                                       |
| **2. Validate Tự động**             | `ValidationBehavior<TMessage, TResponse>` + `FluentValidation`                                | Chạy tự động trước mọi Command/Query Handler. Mọi lỗi field gom lại ném `ValidationException` — Handler chỉ tập trung vào logic nghiệp vụ sạch.                                                                                                                                                                                                                                                                                                                                                                     |
| **3. Bắt lỗi Toàn cục (RFC 7807)**  | `GlobalExceptionHandler` (`IExceptionHandler`) + `CustomAuthorizationMiddlewareResultHandler` | Tự động ánh xạ sang `application/problem+json` kèm `traceId`:<br>• `ValidationException` → **`400`** (`ValidationProblemDetails` chứa `errors: Record<string, string[]>`)<br>• Chưa đăng nhập / Token hết hạn → **`401`**<br>• `UnauthorizedAccessException` / Thiếu Policy → **`403`**<br>• `KeyNotFoundException` → **`404`**<br>• `InvalidOperationException` / `DbUpdateConcurrencyException` → **`409`** (trùng mã dự án, xung đột sửa đồng thời)<br>• Lỗi khác → **`500`** (ẩn chi tiết nội bộ ở Production). |
| **4. Phân quyền Động RBAC**         | `[HasPermission("...")]` + `PermissionPolicyProvider` + `PermissionAuthorizationHandler`      | Không phải khai báo cứng từng Policy trong `Program.cs`. Mọi mã quyền trong `POLICY_CATALOG` của FE (`Menu.Project`, `Project.ReadAll`, `Project.Create`...) tự động được cấp Policy động và kiểm tra qua `user.IsSuperAdmin() \|\| user.HasClaim("permission", code)`.                                                                                                                                                                                                                                             |
| **5. Chuẩn hóa Ngày giờ & Múi giờ** | `IDateTimeService` + `ApplicationDbContext.SaveChangesAsync`                                  | • Ngày thuần (`startDate`, `endDate`, `from`, `to`): dùng `DateOnly` định dạng **`yyyy-MM-dd`**.<br>• Mốc thời gian có giờ (`createdAt`, `updatedAt`): DB lưu `timestamptz` (**UTC**), API luôn trả ISO 8601 UTC (`2026-06-30T08:15:00Z`), FE tự cộng `+7` khi hiển thị. Không bao giờ truyền `DateTimeKind.Unspecified` vào query Npgsql.                                                                                                                                                                          |
| **6. Đa ngôn ngữ & Audit Log**      | `AcceptLanguageCultureProvider` + `IAuditService`                                             | • FE gửi header `Accept-Language: vi` hoặc `en` (từ cookie `NEXT_LOCALE`) để BE trả `message` / `detail` đúng ngôn ngữ.<br>• Mọi hành động nhạy cảm (Đăng nhập, Đổi quyền, Tạo/Sửa/Đổi trạng thái/Xoá Dự án) bắt buộc ghi `AuditLog` kèm `ActorUserId`, `IpAddress`, `OldValues`, `NewValues`.                                                                                                                                                                                                                      |

> **Tương thích hai chiều ở tầng FE:** Tầng `src/shared/api/handle-api.ts` và `src/shared/api/errors.ts` của `bod-dashboard` hỗ trợ đọc tự động **cả hai chuẩn lỗi** (`AppResponse` có `errors: [{ field, message }]` lẫn `.NET ValidationProblemDetails` có `errors: { "Code": ["..."] }` + `detail`), tự động chuyển `PascalCase → camelCase` và cuộn tới ô lỗi đầu tiên trên React Hook Form.

---

## Phần 2. Contract Xác thực & Phân quyền (`Auth & Session`)

### 2.1. Mô hình kết nối BFF `HttpOnly Cookie` ↔ Backend API

Để chống đánh cắp token qua XSS mà vẫn tận dụng chuẩn JWT Bearer của .NET API:

1. Trình duyệt chỉ giao tiếp với **Next.js BFF Route Handlers** (`/api/auth/*`) hoặc gửi kèm `HttpOnly Cookie` (`mebi_access_token`, `mebi_refresh_token`). JavaScript trên trình duyệt **không bao giờ giữ `accessToken` hay `refreshToken` trong `localStorage`**.
2. Khi gọi sang `.NET API`, BFF đính kèm header `Authorization: Bearer <mebi_access_token>` (hoặc nếu cùng miền con `api.mebisoft.vn`, `.NET API` có thể đọc trực tiếp từ `JwtBearerEvents.OnMessageReceived` lấy cookie `mebi_access_token`).
3. Khi `accessToken` hết hạn trả `401`, `httpClient` phía FE (`src/shared/api/http-client.ts`) tự động xếp hàng **Single-Flight** gọi `POST /api/auth/refresh` đúng 1 lần duy nhất để xoay vòng token mới rồi tự động chạy lại các request đang chờ.

### 2.2. Danh mục Endpoint Xác thực cần có ở BE

| Method | Endpoint BE         | Quyền / Rate Limit                                | Mục đích                                                                                                                                                  |
| :----- | :------------------ | :------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST` | `/api/auth/login`   | `[AllowAnonymous]` + RateLimit IP (`10 req/phút`) | Xác thực `email` + `password` (hoặc trao đổi SSO Entra ID qua `/api/auth/entra-exchange`), phát hành `accessToken`, `refreshToken` và hồ sơ quyền `user`. |
| `POST` | `/api/auth/refresh` | `[AllowAnonymous]` + RateLimit IP                 | Xoay vòng cặp `accessToken` + `refreshToken` mới (**Refresh Token Rotation**); phát hiện dùng lại token cũ để khoá chuỗi phiên (`familyId`).              |
| `POST` | `/api/auth/logout`  | `[Authorize]` (hoặc nhận `refreshToken`)          | Thu hồi `refreshToken` trong DB (`revoked_at = now()`), xoá cache quyền phiên hiện tại.                                                                   |
| `GET`  | `/api/auth/me`      | `[Authorize]`                                     | Lấy thông tin người dùng hiện tại + danh sách `allowedPolicyCodes` hợp nhất mới nhất từ DB (dùng khi SSR/F5 và sau khi đổi quyền).                        |

---

### 2.3. Chi tiết Payload từng Endpoint Auth

#### 1) `POST /api/auth/login`

- **Request Body (`LoginRequest`):**

```json
{
  "email": "thinh.truong@mebisoft.vn",
  "password": "••••••••••••",
  "rememberMe": true
}
```

- **Validate tập trung (`400 ValidationProblemDetails`):**
  - `email`: Bắt buộc, đúng định dạng email công việc, chuẩn hóa `Trim().ToLowerInvariant()`.
  - `password`: Bắt buộc, tối thiểu `8` ký tự trên môi trường thực tế.
- **Lỗi xác thực (`401 Unauthorized` / `423 Locked`):**
  - Sai email hoặc mật khẩu → `401` (`detail`: `"Email hoặc mật khẩu không chính xác."` — không tiết lộ riêng lẻ email có tồn tại hay không).
  - Nhập sai liên tiếp quá 5 lần trong 15 phút → tạm khoá `15 phút` (`429` / `423`).
- **Success Response (`200 OK` — `AppResponse<LoginResultDto>`):**

```json
{
  "result": true,
  "statusCode": 200,
  "message": "Đăng nhập thành công!",
  "traceId": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01",
  "data": {
    "accessToken": "eyJhbGciOiJSUzI1NiIs...",
    "expiresIn": 3600,
    "refreshToken": "rt_9f8c7b6a5d4e3f2a1b0c...",
    "refreshExpiresIn": 604800,
    "user": {
      "id": "0196ed40-8a12-7c90-b410-3a8e12f90001",
      "fullName": "Trương Ngọc Thịnh",
      "initials": "TT",
      "email": "thinh.truong@mebisoft.vn",
      "roleKey": "bod",
      "roleName": "Ban điều hành",
      "isSuperAdmin": true,
      "allowedPolicyCodes": [
        "Menu.Dashboard",
        "Menu.Project",
        "Menu.Product",
        "Menu.AiAgent",
        "Menu.Partner",
        "Dashboard.ExecutiveRead",
        "Project.ReadAll",
        "Project.Read",
        "Project.Create",
        "Project.Update",
        "Project.Delete",
        "Project.Export",
        "Product.ReadAll",
        "Product.Read",
        "Product.Update",
        "AiAgent.ReadAll",
        "AiAgent.Read",
        "AiAgent.Update",
        "Partner.ReadAll",
        "Partner.Read",
        "Partner.Create",
        "Partner.Update"
      ]
    }
  }
}
```

> **Lưu ý tại tầng Next.js BFF (`/api/auth/login`):** BFF nhận `accessToken` + `refreshToken` từ BE, ghi vào 2 cookie `mebi_access_token` (`HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`) và `mebi_refresh_token` (`HttpOnly; Secure; SameSite=Lax; Path=/api/auth; Max-Age=604800`), sau đó chỉ trả `data: user` về cho Client.

#### 2) Cấu trúc Claims bắt buộc trong JWT `accessToken`

```json
{
  "sub": "0196ed40-8a12-7c90-b410-3a8e12f90001",
  "email": "thinh.truong@mebisoft.vn",
  "name": "Trương Ngọc Thịnh",
  "role_key": "bod",
  "is_super_admin": "true",
  "jti": "c4f19b82-...",
  "iat": 1763431200,
  "exp": 1763434800
}
```

> **Nguyên tắc giữ nhỏ kích thước JWT (giống `RoleClaimsTransformation` của `recruitment-system/api`):** Không nhồi hàng trăm chuỗi `permission` vào trong JWT Cookie (tránh vượt giới hạn `4KB` của Cookie trình duyệt). Thay vào đó, `RoleClaimsTransformation` trên BE nạp danh sách `permission` của `sub` từ `IMemoryCache` / Redis (TTL 5 phút, tự xoá cache qua `IUserPermissionCacheInvalidator` khi Admin cập nhật quyền), còn FE đọc danh sách quyền đầy đủ qua `GET /api/auth/me`.

#### 3) `POST /api/auth/refresh`

- **Request Body (`RefreshTokenRequest`):** `{ "refreshToken": "rt_9f8c7b6a..." }`
- **Success Response (`200 OK`):** Trả cặp `{ accessToken, expiresIn, refreshToken, refreshExpiresIn }` mới.
- **Fail Response (`401 Unauthorized`):** Nếu `refreshToken` hết hạn hoặc đã bị thu hồi → BFF xoá toàn bộ cookie phiên và FE tự chuyển hướng về `/login`.

#### 4) `POST /api/auth/logout`

- **Request Body:** `{ "refreshToken": "rt_9f8c7b6a..." }`
- **Success Response (`200 OK`):** `{ "result": true, "statusCode": 200, "message": "Đã đăng xuất khỏi hệ thống.", "data": null }`

#### 5) `GET /api/auth/me`

- **Headers:** `Authorization: Bearer <accessToken>`
- **Success Response (`200 OK`):** `AppResponse<AuthUserDto>` (cùng cấu trúc trường `user` ở mục Login).

---

## Phần 3. Contract Module Quản lý Dự án (`Projects`)

### 3.1. Quy chuẩn Thiết kế Bộ Endpoint `Projects`

Tuân thủ nghiêm ngặt quy tắc REST của `recruitment-system/api/README.md` (_ID luôn nằm trong URL path; tách riêng Sub-resource `PATCH .../{noun}` cho thao tác đổi nhanh trên Kanban; tách riêng route xuất Excel và Metadata_):

|  #  | Method   | Route                            | Policy bắt buộc                         | Phục vụ Màn hình / Thao tác trên FE                                                              |
| :-: | :------- | :------------------------------- | :-------------------------------------- | :----------------------------------------------------------------------------------------------- |
|  1  | `GET`    | `/api/projects`                  | `Project.ReadAll` (hoặc `Project.Read`) | Danh sách dự án (Bảng phân trang + Kanban + Tìm kiếm + `FilterDrawer`)                           |
|  2  | `GET`    | `/api/projects/{id:guid}`        | `Project.Read`                          | Chi tiết dự án 3 tab (`Thông tin chung`, `Tài chính`, `Mốc nghiệm thu`)                          |
|  3  | `POST`   | `/api/projects`                  | `Project.Create`                        | Màn hình Khởi tạo Dự án mới (`/projects/create`)                                                 |
|  4  | `PUT`    | `/api/projects/{id:guid}`        | `Project.Update`                        | Cập nhật toàn bộ hồ sơ dự án tại màn Chi tiết (`/projects/[id]`)                                 |
|  5  | `PATCH`  | `/api/projects/{id:guid}/status` | `Project.Update`                        | **Sub-resource**: Chuyển nhanh trạng thái thẻ trên bảng **Kanban** mà không cần gửi toàn bộ form |
|  6  | `DELETE` | `/api/projects/{id:guid}`        | `Project.Delete`                        | Xoá mềm dự án (`IsDeleted = true`) từ menu thao tác dòng                                         |
|  7  | `GET`    | `/api/projects/export-excel`     | `Project.Export`                        | Nút **Xuất báo cáo** trên Header `/projects` (trả file `.xlsx` theo bộ lọc hiện hành)            |
|  8  | `GET`    | `/api/projects/lookups`          | `Project.Read`                          | Tải động danh mục Đơn vị (`BU`), Lĩnh vực (`Domain`), Kiến trúc, danh sách PM cho Dropdown       |

---

### 3.2. Chi tiết Đặc tả từng Endpoint Dự án

#### 1) `GET /api/projects` — Danh sách & Bộ lọc

- **Query Parameters (`GetProjectsQuery`):**

| Tham số    | Kiểu        | Mặc định      | Mô tả & Quy tắc xử lý tại BE                                                                                     |
| :--------- | :---------- | :------------ | :--------------------------------------------------------------------------------------------------------------- |
| `q`        | `string?`   | `null`        | Tìm kiếm không phân biệt hoa/thường (`ILIKE`) trên `code`, `name`, `pmName`.                                     |
| `status`   | `string?`   | `null`        | `on_track` \| `watching` \| `almost_done` \| `completed` (hỗ trợ truyền lặp `?status=on_track&status=watching`). |
| `domain`   | `string?`   | `null`        | Lọc theo Lĩnh vực triển khai.                                                                                    |
| `minValue` | `decimal?`  | `null`        | Lọc dự án có `contract_value >= minValue` (đơn vị: tỷ VNĐ).                                                      |
| `from`     | `DateOnly?` | `null`        | Định dạng `yyyy-MM-dd` — lọc `start_date >= from`.                                                               |
| `to`       | `DateOnly?` | `null`        | Định dạng `yyyy-MM-dd` — lọc `start_date <= to`.                                                                 |
| `sortBy`   | `string?`   | `"updatedAt"` | Cho phép: `updatedAt` \| `contractValue` \| `progress` \| `startDate` \| `endDate` \| `code`.                    |
| `sortDir`  | `string?`   | `"desc"`      | `asc` \| `desc`. Luôn kèm `.ThenByDescending(p => p.Id)` để phân trang ổn định tuyệt đối.                        |
| `page`     | `int`       | `1`           | Trang hiện tại (`>= 1`).                                                                                         |
| `pageSize` | `int`       | `10`          | Số bản ghi mỗi trang (`1..200`, chuẩn hóa qua `PageRequest.From(page, pageSize)`).                               |

- **Success Response (`200 OK` — `AppResponse<ProjectListResultDto>`):**

```json
{
  "result": true,
  "statusCode": 200,
  "message": "OK",
  "traceId": "00-...",
  "data": {
    "items": [
      {
        "id": "0196ed52-3c10-7a11-9b20-1144aabb0001",
        "code": "DAT-SOLAR-ERP",
        "name": "Hệ thống Quản trị Năng lượng DAT Solar ERP",
        "domain": "Năng lượng & Công nghiệp",
        "pmName": "Lê Hoàng Nam",
        "architecture": "modular_monolith",
        "techStack": "Next.js, .NET 10, PostgreSQL, Redis",
        "objective": "Số hoá toàn trình chuỗi cung ứng thiết bị điện mặt trời và bảo hành công trình.",
        "usage": "Điều phối kho vận, hợp đồng đại lý và giám sát hiệu suất trạm phát.",
        "headcount": 14,
        "manMonths": 84.0,
        "contractValue": 8.4,
        "costBudget": 5.2,
        "actualCost": 4.1,
        "progress": 82,
        "status": "on_track",
        "startDate": "2026-01-15",
        "endDate": "2026-09-30",
        "updatedAt": "2026-06-28T09:30:00Z"
      }
    ],
    "total": 24,
    "page": 1,
    "pageSize": 10,
    "totalPages": 3,
    "statusTotals": [
      { "status": "on_track", "total": 15 },
      { "status": "watching", "total": 3 },
      { "status": "almost_done", "total": 4 },
      { "status": "completed", "total": 2 }
    ]
  }
}
```

---

#### 2) `GET /api/projects/{id:guid}` — Chi tiết Dự án

- **Success Response (`200 OK` — `AppResponse<ProjectDetailDto>`):**
  - Trả đầy đủ toàn bộ các trường của `ProjectListItemDto` bên trên, kèm mảng `milestones` thực tế cho tab **Mốc nghiệm thu** và thông tin kiểm toán `createdAt`, `createdByName`, `updatedByName`, `concurrencyStamp`:

```json
{
  "result": true,
  "statusCode": 200,
  "message": "OK",
  "traceId": "00-...",
  "data": {
    "id": "0196ed52-3c10-7a11-9b20-1144aabb0001",
    "code": "DAT-SOLAR-ERP",
    "name": "Hệ thống Quản trị Năng lượng DAT Solar ERP",
    "domain": "Năng lượng & Công nghiệp",
    "pmName": "Lê Hoàng Nam",
    "architecture": "modular_monolith",
    "techStack": "Next.js, .NET 10, PostgreSQL, Redis",
    "objective": "Số hoá toàn trình chuỗi cung ứng thiết bị điện mặt trời và bảo hành công trình.",
    "usage": "Điều phối kho vận, hợp đồng đại lý và giám sát hiệu suất trạm phát.",
    "headcount": 14,
    "manMonths": 84.0,
    "contractValue": 8.4,
    "costBudget": 5.2,
    "actualCost": 4.1,
    "progress": 82,
    "status": "on_track",
    "startDate": "2026-01-15",
    "endDate": "2026-09-30",
    "milestones": [
      {
        "id": "ms-1",
        "title": "Khởi động & Chốt kiến trúc giải pháp",
        "dueDate": "2026-02-15",
        "isCompleted": true,
        "sortOrder": 1
      },
      {
        "id": "ms-2",
        "title": "Hoàn thành Core Modules & Tích hợp API",
        "dueDate": "2026-06-15",
        "isCompleted": true,
        "sortOrder": 2
      },
      {
        "id": "ms-3",
        "title": "Kiểm thử tải UAT & Nghiệm thu bàn giao",
        "dueDate": "2026-09-30",
        "isCompleted": false,
        "sortOrder": 3
      }
    ],
    "createdAt": "2026-01-10T03:00:00Z",
    "updatedAt": "2026-06-28T09:30:00Z"
  }
}
```

- **Không tìm thấy hoặc đã xoá mềm (`404 Not Found`):** `KeyNotFoundException` → `ProblemDetails` status `404`.

---

#### 3) `POST /api/projects` — Tạo mới Dự án & Quy tắc Validate Tập trung

- **Request Body (`CreateProjectRequest`):**

```json
{
  "code": "MEBI-CRM-40",
  "name": "Nền tảng MebiCRM Đa Ngành 4.0",
  "domain": "Đa ngành B2B",
  "pmName": "Trần Quốc Bảo",
  "architecture": "multi_tenant_saas",
  "techStack": "Next.js, .NET 10, PostgreSQL, Kafka, MebiOS",
  "objective": "Hợp nhất quản trị hành trình khách hàng đa kênh và trợ lý AI bán hàng tự động.",
  "usage": "Phục vụ 500+ doanh nghiệp vừa và lớn thuê bao theo mô hình SaaS.",
  "headcount": 12,
  "manMonths": 72.0,
  "contractValue": 9.6,
  "costBudget": 5.8,
  "actualCost": 0,
  "progress": 0,
  "status": "on_track",
  "startDate": "2026-07-01",
  "endDate": "2027-01-15"
}
```

- **Bảng Luật FluentValidation bắt buộc tại BE (`CreateProjectCommandValidator` & `UpdateProjectCommandValidator`):**

| Trường                     | Quy tắc Validate đồng bộ 1:1 với `projectSchema` trên FE                                                                                                         |
| :------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`                     | Bắt buộc (chỉ ở `Create`), `Trim().ToUpperInvariant()`, độ dài `3..50`, khớp Regex `^[A-Z0-9_-]+$`, **duy nhất trên toàn bộ dự án chưa xoá mềm (`!IsDeleted`)**. |
| `name`                     | Bắt buộc, `Trim()`, độ dài `3..200` ký tự.                                                                                                                       |
| `domain`                   | Bắt buộc, thuộc danh mục lĩnh vực triển khai hợp lệ trong DB.                                                                                                    |
| `pmName`                   | Bắt buộc, `Trim()`, độ dài `3..120` ký tự (hoặc liên kết `pmEmployeeId` khi đồng bộ bảng `Employees`).                                                           |
| `architecture`             | Bắt buộc, thuộc enum: `modular_monolith` \| `microservices` \| `multi_tenant_saas` \| `event_driven` \| `data_platform` \| `ai_agent_platform`.                  |
| `techStack`                | Bắt buộc, độ dài `3..500` ký tự.                                                                                                                                 |
| `objective`, `usage`       | Bắt buộc, tối thiểu `10` ký tự, tối đa `2000` ký tự.                                                                                                             |
| `headcount`                | Số nguyên `>= 1` và `<= 1000`.                                                                                                                                   |
| `manMonths`                | Số thực `decimal(10,2)` `>= 0.5`.                                                                                                                                |
| `contractValue`            | Số thực `decimal(14,2)` `>= 0.1` (tỷ VNĐ).                                                                                                                       |
| `costBudget`, `actualCost` | Số thực `decimal(14,2)` `>= 0` (tỷ VNĐ).                                                                                                                         |
| `progress`                 | Số nguyên `0..100`.                                                                                                                                              |
| `status`                   | Thuộc enum: `on_track` \| `watching` \| `almost_done` \| `completed`.                                                                                            |
| `startDate`, `endDate`     | `DateOnly` hợp lệ (`yyyy-MM-dd`) và bắt buộc **`endDate >= startDate`**.                                                                                         |

- **Ví dụ Response lỗi trùng Mã dự án hoặc sai Ngày (`400 ValidationProblemDetails`):**

```json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "detail": "Mã dự án \"MEBI-CRM-40\" đã tồn tại trên hệ thống.",
  "errors": {
    "code": ["Mã dự án \"MEBI-CRM-40\" đã tồn tại trên hệ thống."],
    "endDate": ["Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động."]
  },
  "traceId": "00-..."
}
```

- **Success Response (`201 Created`):** `AppResponse<ProjectDetailDto>` với `statusCode: 201`.

---

#### 4) `PUT /api/projects/{id:guid}` — Cập nhật Hồ sơ Dự án

- **Request Body (`UpdateProjectRequest`):** Cùng cấu trúc `CreateProjectRequest` (**lưu ý:** `code` là định danh bất biến sau khi khởi tạo — BE giữ nguyên `entity.Code` gốc hoặc trả `409 Conflict` nếu client cố tình đổi sang mã khác).
- **Success Response (`200 OK`):** `AppResponse<ProjectDetailDto>`.

---

#### 5) `PATCH /api/projects/{id:guid}/status` — Đổi nhanh Trạng thái trên Bảng Kanban

- **Lý do tách riêng (theo chuẩn mục 3b `recruitment-system/api/README.md`):** Khi kéo/bấm chuyển cột nhanh trên Kanban, client chỉ đổi trạng thái tiến độ mà không nên gửi đè toàn bộ 20 trường tài chính/hồ sơ.
- **Request Body (`UpdateProjectStatusRequest`):**

```json
{
  "status": "almost_done",
  "progress": 90
}
```

_(Nếu `status == "completed"` và không truyền `progress`, BE tự động cập nhật `progress = 100`)._

- **Success Response (`200 OK`):** `AppResponse<ProjectDetailDto>`.

---

#### 6) `DELETE /api/projects/{id:guid}` — Xoá mềm Dự án

- **Xử lý BE:** Thực hiện **Soft Delete** (`entity.IsDeleted = true`, `entity.DeletedAt = UtcNow`, `entity.DeletedBy = currentUser.UserId`) + ghi `AuditLog`. Tuyệt đối không `DELETE` vật lý khỏi bảng `projects` để bảo toàn lịch sử đối soát tài chính.
- **Success Response (`200 OK`):**

```json
{
  "result": true,
  "statusCode": 200,
  "message": "Đã xoá dự án khỏi danh mục.",
  "traceId": "00-...",
  "data": { "id": "0196ed52-3c10-7a11-9b20-1144aabb0001" }
}
```

---

#### 7) `GET /api/projects/export-excel` — Xuất Báo cáo Excel Danh mục Dự án

- **Query Parameters:** Nhận **y hệt bộ lọc** của `GET /api/projects` (`q`, `status`, `domain`, `minValue`, `from`, `to`, `sortBy`, `sortDir`); bỏ qua `page` và `pageSize` để xuất toàn bộ tập kết quả khớp điều kiện lọc (chỉ lấy `!IsDeleted`).
- **Response:**
  - Trả trực tiếp luồng file nhị phân `.xlsx` (**không bọc `AppResponse`**), `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.
  - Header `Content-Disposition: attachment; filename="DanhMucDuAn_Mebisoft.xlsx"` (đã mở `WithExposedHeaders("Content-Disposition")` trong cấu hình CORS như `recruitment-system/api`).
  - Các cột chuẩn trên Sheet: `STT`, `Mã dự án`, `Tên dự án`, `Lĩnh vực`, `Giám đốc dự án (PM)`, `Kiến trúc`, `Nhân sự`, `Man-Months`, `Giá trị HĐ (tỷ VNĐ)`, `Dự toán chi phí (tỷ VNĐ)`, `Chi phí thực tế (tỷ VNĐ)`, `P&L Kế hoạch (tỷ VNĐ)`, `Tiến độ (%)`, `Trạng thái`, `Ngày khởi động`, `Ngày nghiệm thu`.

---

#### 8) `GET /api/projects/lookups` — Danh mục Động cho Bộ lọc & Biểu mẫu

- **Success Response (`200 OK` — `AppResponse<ProjectLookupsDto>`):**

```json
{
  "result": true,
  "statusCode": 200,
  "message": "OK",
  "traceId": "00-...",
  "data": {
    "domains": [
      { "code": "ENERGY_IND", "name": "Năng lượng & Công nghiệp" },
      { "code": "B2B_MULTI", "name": "Đa ngành B2B" }
    ],
    "architectures": [
      { "value": "modular_monolith", "label": "Modular Monolith" },
      { "value": "multi_tenant_saas", "label": "Multi-tenant SaaS" }
    ]
  }
}
```

---

## Phần 4. Thiết kế Lược đồ Bảng Database (`PostgreSQL snake_case`)

Để lưu trữ chính xác không sai số làm tròn tiền tệ và truy vấn nhanh trên PostgreSQL:

- **Bảng `projects`:**
  - `id` (`uuid`, PK — ưu tiên UUIDv7 `Guid.CreateVersion7()` trên .NET 10 để index B-Tree tuần tự).
  - `code` (`varchar(50)`, NOT NULL) — gắn **Partial Unique Index**: `CREATE UNIQUE INDEX ux_projects_code_active ON projects (UPPER(code)) WHERE is_deleted = false;` (cho phép tạo lại mã cũ nếu dự án cũ đã bị xoá mềm!).
  - `name` (`varchar(200)`, NOT NULL), `domain` (`varchar(120)`), `pm_name` (`varchar(120)`), `pm_employee_id` (`uuid`, nullable FK).
  - `architecture` (`varchar(50)`), `tech_stack` (`varchar(500)`), `objective` (`text`), `usage` (`text`).
  - `headcount` (`int`, NOT NULL), `man_months` (`numeric(10,2)`, NOT NULL).
  - `contract_value` (`numeric(14,2)`), `cost_budget` (`numeric(14,2)`), `actual_cost` (`numeric(14,2)`) — **bắt buộc dùng `numeric`/`decimal`, tuyệt đối không dùng `float`/`double` cho số liệu tiền tệ**.
  - `progress` (`smallint`, `CHECK (progress BETWEEN 0 AND 100)`), `status` (`varchar(30)`, index).
  - `start_date` (`date`), `end_date` (`date`, `CHECK (end_date >= start_date)`).
  - Cột chuẩn `BaseEntity`: `is_deleted` (`boolean` default `false`), `created_at` (`timestamptz` UTC), `created_by` (`uuid`), `updated_at` (`timestamptz` UTC), `updated_by` (`uuid`), `deleted_at` (`timestamptz` nullable), `deleted_by` (`uuid` nullable).
- **Bảng phụ `project_milestones`:** `id` (`uuid`), `project_id` (`uuid` FK), `title` (`varchar(200)`), `due_date` (`date`), `is_completed` (`boolean`), `completed_at` (`timestamptz`), `sort_order` (`smallint`).

## Danh xưng tài khoản — contract BE

Nguồn: [`FE_USER_SALUTATION_CONTRACT.md`](./FE_USER_SALUTATION_CONTRACT.md).

Dùng trường `salutation: "Anh" | "Chi" | "Ong" | "Ba" | null` trên API tài khoản và hồ sơ đăng nhập, thay cho đề xuất `gender` trước đây. Khai báo đầy đủ bốn giá trị; form hiện tại chỉ cung cấp **Anh / Chị**. Các giá trị còn lại do BE trả về được bảo toàn khi sửa tài khoản.

POST bỏ qua/null tạo tài khoản chưa chọn danh xưng. PATCH bỏ qua/null **giữ nguyên** danh xưng; không dùng null để xoá. Sau ghi thành công (200, body rỗng), FE tải lại dữ liệu để lấy giá trị đã lưu. Không thay đổi phân trang hay quyền của API danh sách.

Tên hiển thị thêm nhãn tiếng Việt theo contract trước fullName; fullName trong dữ liệu/form vẫn giữ nguyên. Avatar có ảnh tải lên được ưu tiên; khi thiếu ảnh hoặc ảnh lỗi, Anh/Ông dùng chân dung nam, Chị/Bà dùng chân dung nữ; null dùng avatar chung. Không suy đoán theo tên. Contract này chưa cung cấp danh xưng người phụ trách CRM nên FE giữ avatar chung khi CRM không có ảnh.

### Chênh lệch BE dev Mebisoft khi đối chiếu ngày 31/12/2026

Ứng dụng local đang cấu hình upstream `https://dev-bod-api.mebisoft.vn`. Khi kiểm tra response gốc `GET /users/{id}`, BE trả `gender: "Unknown"` và **không có thuộc tính `salutation`**. BFF chuẩn hoá trường thiếu thành `salutation: null`, vì vậy form không thể chọn lại radio đã lưu dựa trên dữ liệu đọc về.

Đây là chênh lệch với contract BE được cung cấp. Cần kiểm tra/deploy bản BE có nhận/lưu `salutation` trong PATCH và trả lại trường này ở GET chi tiết, danh sách, `/auth/me`. Chỉ response hiện tại chưa đủ kết luận giá trị có được ghi vào DB hay không. Không dùng `gender: "Unknown"` để suy đoán Anh/Chị và không giữ lựa chọn giả bằng localStorage. Chưa đối chiếu upstream của repo Mebieco trong lần kiểm tra này.
