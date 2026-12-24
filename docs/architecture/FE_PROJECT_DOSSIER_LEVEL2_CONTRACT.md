# Hướng dẫn Frontend map luồng Project mức 2

Đối chiếu backend ngày **03/12/2026**, trên nền `develop` tại `f414bd3` và thay đổi Project mức 2 trong workspace. Dành cho FE đang triển khai theo [FE_PROJECT_BASE_CONTRACT.md](FE_PROJECT_BASE_CONTRACT.md): giữ các màn Project hiện có, bổ sung PL/SoW/BBNT và đổi cách ghi tài chính, ký hợp đồng, nghiệm thu.

Dùng hướng dẫn này cho các phần thay đổi ở mức 2. Tài liệu Base vẫn dùng để tham khảo form thông tin chung, danh sách, lookup, liên kết sản phẩm/đối tác. Các ví dụ dùng ID và revision minh họa; thay bằng dữ liệu API tại từng lần thao tác.

## 1. Bảng chuyển đổi từ UI hiện tại

| Cách map theo Base                                              | Map cho mức 2                                                                                                          |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `PUT /contract` với `status=SIGNED`                             | PUT chỉ lưu `DRAFT`; ghi nhận ký qua `POST /contract/sign`. HĐ đã ký chỉ đọc; sửa lỗi qua `/contract/corrections`.     |
| Form Phase Finance chứa phân bổ, nghiệm thu và số liệu nhập tay | Tách **Phân bổ giai đoạn**, **Nhập số liệu tài chính**, **Hồ sơ nghiệm thu**; mỗi phần có API/quyền riêng.             |
| `POST /phases/{phaseId}/finances` trả snapshot                  | Route ghi này đã bỏ. Dùng `POST /phases/{phaseId}/finance-updates`; nhận kết quả thao tác rồi GET snapshot để map lại. |
| Tự nhập `acceptedAmountCumulative`                              | Chỉ đọc, server tính từ BBNT đã ký còn được công nhận.                                                                 |
| Sửa `allocatedValue` trong form một Phase                       | Gửi bảng đầy đủ qua `PUT /phase-allocations`.                                                                          |
| PATCH Phase thành `ACCEPTED`, tự nhập ngày nghiệm thu           | Chọn BBNT hoàn tất rồi `POST /phases/{phaseId}/accept`; ngày nghiệm thu và BBNT hoàn tất do server ghi.                |
| Ghi chỉ với field nghiệp vụ                                     | Thêm `expectedProjectRevision` cho thao tác ghi vào Project hiện có; DELETE truyền revision qua query.                 |
| Upload hồ sơ qua `/files` và dùng URL công khai                 | Upload qua `/document-files` của Project, gắn vào đúng hồ sơ, tải qua route có xác thực.                               |
| Dùng HĐ làm doanh thu, ngân sách làm chi phí thực tế            | Map riêng HĐ, nghiệm thu, doanh thu ghi nhận, chi phí và tiền thu/chi. Giữ `null` khi chưa có số liệu.                 |
| Mọi snapshot là một lần người dùng nhập tay                     | Snapshot còn sinh từ HĐ/PL, phân bổ, BBNT. Hiển thị `updateOrigin` và thời điểm nhập tay cuối.                         |

Không cần cơ chế chuyển dữ liệu legacy trên FE. Không gửi đồng thời request ghi theo route cũ và mới.

## 2. Luồng màn hình

```mermaid
flowchart TD
    A[Tạo Project và chọn khách hàng] --> B[Lưu HĐ nháp rồi ghi nhận ký]
    B --> C[Tạo các giai đoạn]
    C --> D[Phân bổ giá trị HĐ cho giai đoạn]
    C --> E[Tạo SoW và xác nhận phiên bản]
    D --> F[Triển khai và nhập số liệu bằng tay]
    E --> F
    F --> G[Tạo BBNT theo từng dòng giai đoạn]
    G --> H[Ký BBNT từng phần hoặc hoàn tất]
    H --> I[Chọn BBNT hoàn tất để nghiệm thu giai đoạn]
    I --> J[Nghiệm thu Project khi đủ điều kiện]
    B --> K[PL khi thay đổi giá trị hoặc điều khoản]
    K --> D
    K --> E
```

Đây là thứ tự gợi ý cho UI. Backend cho lưu nhiều loại nháp khi chưa đủ điều kiện ký. **Lưu nháp**, **ký/xác nhận** và **nghiệm thu hoàn tất** là ba thao tác riêng. Trình ký là tùy chọn: có thể ký/xác nhận trực tiếp từ nháp khi đủ dữ liệu và quyền.

Từ đây, các route viết ngắn đều có tiền tố **`/api/projects/{id}`**, trừ khi ghi đầy đủ path khác.

| Tab/vùng trên trang Project | API nạp dữ liệu                          | Nội dung                                                                        |
| --------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- |
| Header và thông tin chung   | `GET /api/projects/{id}`                 | Khách hàng, trạng thái, lịch trình, mốc ngày, `projectRevision`, thống kê Phase |
| Tổng quan quản trị          | `GET /overview`                          | HĐ hiện hành, tài chính, nghiệm thu, dự báo và cảnh báo                         |
| Hợp đồng và phụ lục         | `GET /contract`, `GET /contract/addenda` | HĐ, PL và lịch sử thay thế                                                      |
| Giai đoạn                   | `GET /phases`                            | Tiến độ, người phụ trách, vướng mắc, việc tiếp theo và finance gần nhất         |
| Phân bổ                     | `GET /phase-allocations`                 | Phân bổ từng Phase, đã nghiệm thu, phần chưa phân bổ                            |
| Phạm vi SoW                 | `GET /sows`                              | Hồ sơ SoW, phiên bản hiện hành, nháp và lịch sử                                 |
| Nghiệm thu BBNT             | `GET /acceptances`                       | Nghiệm thu nhiều Phase, giá trị đợt này và hồ sơ được công nhận                 |
| Tài chính/lịch sử           | `GET /finances/latest`, `GET /finances`  | Tổng từ Phase và lịch sử snapshot                                               |
| Dossier một Phase           | `GET /phases/{phaseId}/dossier`          | `phase`, `addenda`, `sows`, `acceptances` liên quan                             |

Nạp từng tab khi mở; tổng quan không nhúng toàn bộ danh sách hồ sơ.

## 3. Quy ước response, revision, lookup và quyền

### 3.1. Response và các ID

Gửi bearer token và JSON camelCase. Response có dữ liệu thường dùng `AppResponse<T>`, đọc tài nguyên tại `response.data`. Một số API Project cũ trả HTTP 200 body rỗng; download trả nhị phân.

Các API ghi hồ sơ mới thường trả `data` như sau:

```json
{
  "id": 81,
  "projectRevision": 15,
  "status": "DRAFT",
  "details": null
}
```

`id` là tài nguyên vừa thao tác, không mặc định là Project ID. Không dùng object kết quả thao tác thay cho DTO chi tiết; GET lại đúng tài nguyên.

| ID dùng trên UI/route | Nguồn                                                                     |
| --------------------- | ------------------------------------------------------------------------- |
| `projectId`           | `data.id` khi tạo Project hoặc URL trang chi tiết                         |
| `phaseId`             | `data[].id` từ `/phases`; ở bảng phân bổ là `items[].phaseId`             |
| `addendumId`          | PL `id`                                                                   |
| `sowId`               | SoW gốc `id`; lúc tạo có `data.details.sowId`                             |
| `versionId`           | `versions[].id` hoặc `data.details.versionId`, không phải `versionNumber` |
| `acceptanceId`        | BBNT `id`                                                                 |
| `fileId` trên route   | `files[].fileAttachmentId`, không phải field `fileId` trên response       |

### 3.2. Revision và form đang mở

Lấy `projectRevision` từ chi tiết Project hoặc hồ sơ vừa tải. Chụp revision cùng lúc nạp form và gửi dưới tên **`expectedProjectRevision`**. DELETE dùng `?expectedProjectRevision=15`.

- Mỗi lần ghi thành công làm revision Project thay đổi. Hai form cùng dự án có thể xung đột dù đang sửa hai tài nguyên khác nhau.
- Upload, gắn từng file, tạo nháp, submit, ký, nhập finance là các lần ghi riêng. Thực hiện tuần tự và dùng revision mới cho bước kế tiếp.
- Không lấy revision trong snapshot finance làm revision hiện tại: đó là revision lúc snapshot được ghi.
- Với API cũ không trả revision mới, tải lại chi tiết Project sau ghi. Khi mở form mới, nạp lại tài nguyên và revision cùng lúc.
- Với 409, giữ draft người dùng, tải dữ liệu mới để đối chiếu. Không tự đổi revision rồi gửi lại nguyên payload cũ.
- Preview không tăng revision. Nếu ghi dữ liệu/file sau preview, chạy lại preview bằng revision mới trước khi ký.

### 3.3. Số tiền, ngày, bỏ key và null

| Trường hợp             | Quy tắc map                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tiền trên response     | Hỗ trợ chuỗi thập phân lẫn JSON number. DTO HĐ/finance/PL có nhiều field ghi chuỗi; `terms`, preview, một số tổng/dòng BBNT có thể là number.                      |
| Tiền gửi lên           | JSON number, tối đa hai chữ số thập phân. Số nhập tài chính không âm; chênh lệch PL có thể âm. Giới hạn tiền thông thường: 17 chữ số nguyên và 2 chữ số thập phân. |
| Chưa có số liệu        | Hiển thị: `null` → `0` (BOD 23/12/2026). Dữ liệu và form: giữ `null`, không gửi `0` thay cho ô trống.                                                              |
| Ngày nghiệp vụ         | `YYYY-MM-DD`; giữ ngày chọn, không chuyển date-only qua UTC rồi làm lệch ngày.                                                                                     |
| Timestamp              | ISO 8601 UTC, chuyển sang giờ hiển thị. Kiểm tra ngày ký/xác nhận theo hôm nay ở Việt Nam.                                                                         |
| PATCH metadata/finance | Bỏ key để giữ; `null` để xóa field tùy chọn; `0` là giá trị thực. Không gửi nguyên response có field server quản lý.                                               |
| Collection trong PATCH | Bỏ key để giữ; gửi mảng nghĩa là đồng bộ bằng danh sách đầy đủ. Không chỉ gửi dòng mới thêm. `[]` xóa khi hợp lệ; không gửi `null`/phần tử `null`.                 |
| PUT Project/HĐ nháp    | Gửi form đầy đủ như Base, thêm revision; không áp quy tắc PATCH cho mọi field của PUT.                                                                             |

### 3.4. Lookup và quyền

Tiếp tục dùng `GET /api/projects/lookups`: `customers`, `managers`, `industries`, `projectStatuses`, `scheduleStatuses`, `projectPhaseStatuses`, `projectContractStatuses`. `managers` gồm `id`, `name`, có thể tái sử dụng cho `ownerUserId`. Endpoint lookup yêu cầu `Project.ReadAll`; nếu người dùng chỉ có `Project.Read`, không làm toàn trang thất bại khi không nạp được lookup, dùng cache danh mục được phép hoặc hiển thị ID chưa tra được nhãn.

Lookup hiện **chưa trả enum PL/SoW/BBNT/fileRole**; map nhãn từ mục 14. Đọc `data.userAllowedPolicyCodes` của `GET /auth/me` để bật nút; server vẫn quyết định quyền cuối cùng.

| Chức năng                                                               | Policy                                                                                       |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Đọc hồ sơ trong một Project, tải file                                   | `Project.Read`                                                                               |
| Danh sách Project và lookup                                             | `Project.ReadAll`                                                                            |
| Tạo Project                                                             | `Project.Create`                                                                             |
| Lưu nháp, sửa Phase, phân bổ, upload/gắn/gỡ file nháp                   | `Project.Update`                                                                             |
| Ký HĐ/PL/BBNT, xác nhận SoW, nghiệm thu Phase                           | `Project.DocumentConfirm`                                                                    |
| Sửa lỗi HĐ, tạo bản thay thế, thu hồi xác nhận, mở lại nghiệm thu Phase | `Project.DocumentCorrect`                                                                    |
| Nhập số liệu tài chính bằng tay                                         | `Project.FinanceUpdate`                                                                      |
| Đổi trạng thái Project, gồm nghiệm thu Project                          | `Project.Update`; đổi trạng thái Project đã đóng cần thêm `Project.DocumentCorrect` và lý do |

Ký bản thay thế PL/BBNT cần cả quyền xác nhận và điều chỉnh. Ký/xác nhận kèm mở lại Project/Phase cần thêm `Project.Update` và `Project.DocumentCorrect`. Có quyền sửa Project không đồng nghĩa có quyền nhập finance hoặc xác nhận hồ sơ.

## 4. Header, danh sách và tổng quan Project

Form tạo/sửa thông tin chung giữ theo Base; tạo chưa cần revision của Project chưa tồn tại, sửa cần `expectedProjectRevision`. Bộ lọc/sort `contractValue` ở danh sách nay dùng HĐ hiện hành đã cộng PL có hiệu lực; `contractRevenue` vẫn là giá trị tại snapshot.

`GET /overview` trả các field trực tiếp trong `data`, không có object `overview` bên trong:

| Thành phần UI             | Field đọc                                                                                                 | Ý nghĩa                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Header                    | `projectId`, `code`, `name`, `status`, `progressPercent`, `projectRevision`                               | Khách hàng, lịch trình, quản lý và mốc ngày vẫn lấy chi tiết Project        |
| HĐ hiện hành chưa thuế    | `terms.contractValue`, `terms.currency`                                                                   | Không thay bằng giá trị snapshot                                            |
| Thuế và điều khoản        | `terms.taxAmount`, `terms.expiryDate`, `terms.paymentTerms`, `terms.asOfDate`, `terms.appliedAddendumIds` | `terms` có thể `null`                                                       |
| Nghiệm thu được công nhận | `acceptedAmount`                                                                                          | Từ BBNT đã ký còn được công nhận, không phải doanh thu                      |
| Doanh thu ghi nhận        | `latestFinance.recognizedRevenueCumulative`                                                               | Nhập tay từ Phase                                                           |
| Chi phí thực tế           | `latestFinance.actualCostCumulative`                                                                      | Đã phát sinh, độc lập tiền đã chi                                           |
| Chi phí còn lại dự kiến   | `latestFinance.estimatedRemainingCost`                                                                    | Số nhập tay                                                                 |
| Tiền đã thu/đã chi        | `latestFinance.receivedAmountCumulative`, `latestFinance.paidCostCumulative`                              | Chỉ tiêu dòng tiền                                                          |
| Lãi/lỗ dự kiến hiện hành  | `currentForecastPnL`                                                                                      | HĐ hiện hành trừ chi phí thực tế và chi phí còn lại                         |
| Ngân sách                 | `latestFinance.budgetCost`                                                                                | Không gọi là chi phí thực tế                                                |
| Phân bổ                   | `knownAllocatedValue`, `allocationComplete`                                                               | Đủ dòng nhập không đồng nghĩa khớp HĐ; xem `/phase-allocations`             |
| Hồ sơ                     | `addendumCount`, `sowCount`, `acceptanceCount`, `pendingSignatureCount`                                   | Chờ ký chỉ đếm PL/BBNT, không gồm SoW chờ xác nhận                          |
| Cảnh báo                  | `warnings: string[]`                                                                                      | Chuỗi server trả, chưa có warning code/phaseId đính kèm để map link tự động |
| Thời điểm số liệu         | `latestFinance.recordedAt`, `latestFinance.termsAsOfDate`                                                 | Cả `latestFinance` có thể `null`                                            |

Không suy ra công nợ pháp lý chỉ từ nghiệm thu trừ tiền thu; mức 2 hiển thị các số quản trị riêng. Khi cần xem sâu, gọi tab hoặc dossier Phase tương ứng.

## 5. Tab Hợp đồng

### 5.1. Form nháp

`GET /contract` trả `data: null` nếu chưa có HĐ. Thêm/sửa nháp gọi `PUT /contract`, luôn gửi `status: "DRAFT"`.

| Field form                                  | Yêu cầu                                                                       |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| `contractNumber`, `name`                    | Bắt buộc, tối đa 100 và 200 ký tự                                             |
| `contractValue`                             | Bắt buộc, giá trị gốc chưa thuế, không âm                                     |
| `taxAmount`                                 | Chưa biết gửi `null`, đã xác định bằng không gửi `0`                          |
| `currency`                                  | Mã 3 chữ cái; gửi mã hiện có; khóa khi có lịch sử finance theo quy tắc server |
| `ownerUserId`                               | Người phụ trách HĐ hoặc `null`                                                |
| `description`, `paymentTerms`, `notes`      | Tùy chọn, tối đa 2.000 ký tự mỗi field                                        |
| `signedDate`, `effectiveDate`, `expiryDate` | Ngày hoặc `null`; ghi nhận ký ở bước riêng                                    |
| `expectedProjectRevision`                   | Revision lúc mở form                                                          |

```json
{
  "expectedProjectRevision": 0,
  "contractNumber": "HD-048",
  "name": "Triển khai ABC",
  "contractValue": 100000000,
  "taxAmount": 10000000,
  "currency": "VND",
  "status": "DRAFT",
  "ownerUserId": 7,
  "description": null,
  "paymentTerms": "Thanh toán theo các đợt bàn giao",
  "notes": null
}
```

### 5.2. Ghi nhận ký

Lưu nháp, gắn scan theo mục 12 hoặc chuẩn bị lý do thiếu. Gọi `POST /contract/sign`:

```json
{
  "expectedProjectRevision": 1,
  "signedDate": "2026-12-02",
  "effectiveDate": "2026-12-03",
  "status": "SIGNED",
  "ourSignerName": "Người đại diện Mebisoft",
  "ourSignerTitle": "Giám đốc",
  "customerSignerName": "Người đại diện khách hàng",
  "customerSignerTitle": "Giám đốc",
  "missingSignedCopyReason": "Đang chờ bổ sung scan bản ký"
}
```

Ngày ký bắt buộc, không ở tương lai. `EFFECTIVE` cần ngày hiệu lực đã đến. Hiệu lực không trước ký; hết hạn không trước hiệu lực hoặc ngày ký nếu chưa có hiệu lực. Tên/chức danh người ký tùy chọn, tối đa 200 mỗi field; không mặc định người ký là người đang đăng nhập.

### 5.3. Hiển thị sau ký và sửa lỗi

| Vùng UI                             | Field từ `/contract`                                                |
| ----------------------------------- | ------------------------------------------------------------------- |
| HĐ gốc chưa thuế                    | `baselineContractValue`                                             |
| Tổng điều chỉnh PL hiện có hiệu lực | `addendumValueDelta`                                                |
| HĐ hiện hành chưa thuế              | `contractValue`                                                     |
| Thuế/tổng có thuế                   | `taxAmount`, `totalValue`; tổng có thể `null`                       |
| Điều khoản áp dụng                  | `paymentTerms`, `expiryDate`, `termsAsOfDate`, `appliedAddendumIds` |
| File và badge thiếu                 | `files`, `missingSignedCopy`, `missingSignedCopyReason`             |
| Người phụ trách/ký                  | `ownerUserId`, bốn field tên/chức danh hai bên                      |

Khóa PUT khi HĐ không còn `DRAFT`. Thay đổi kinh doanh sau ký dùng PL. Sửa lỗi nhập liệu dùng `POST /contract/corrections`, gửi chỉ field cần sửa, revision và `reason`. Nếu gửi `contractValue`, đó là giá trị HĐ gốc; không gửi tổng đã cộng PL vào đây.

Corrections hỗ trợ `contractNumber`, `name`, `contractValue`, `taxAmount`, `signedDate`, `effectiveDate`, `expiryDate`, `paymentTerms`, bốn field người ký, `missingSignedCopyReason`. Không gửi `description`, `notes`, `ownerUserId`, `currency`, `files` từ response vào API corrections; chúng không phải field sửa lỗi của request hiện tại.

Đổi trạng thái HĐ đã ký: `POST /contract/status` với `status`, `reason`, revision; không đưa HĐ về nháp qua PUT. Xem điều khoản tại ngày khác: `GET /contract/terms?asOfDate=2026-12-20`, đọc `data.terms`, `data.baselineContractValue`, `data.baselineTaxAmount`. PL ký nhưng chưa đến hiệu lực chưa làm tăng HĐ hiện hành hôm nay.

## 6. Giai đoạn và bảng phân bổ

### 6.1. Form giai đoạn hiện có

Giữ `GET/POST /phases`, `GET/PATCH/DELETE /phases/{phaseId}`. Thêm revision khi ghi, DELETE truyền query. Tạo với `name`, `status: "PLANNED"`, `progressPercent: 0`; backend tự sinh `code` (`PH-01`, `PH-02`...) và tự gán `sequence` tiếp theo nếu không gửi (vẫn có thể truyền `sequence` lúc tạo hoặc sửa qua `PATCH`).

| Bổ sung trên UI        | Field                                            | Map                            |
| ---------------------- | ------------------------------------------------ | ------------------------------ |
| Người phụ trách        | `ownerUserId`                                    | ID user hoặc `null`            |
| Vướng mắc              | `blockerSummary`                                 | Tùy chọn, tối đa 2.000 ký tự   |
| Việc tiếp theo         | `nextAction`                                     | Tùy chọn, tối đa 2.000 ký tự   |
| Hạn xử lý              | `nextActionDueDate`                              | Ngày hoặc `null`               |
| Lần cập nhật tình hình | `situationUpdatedAt`, `situationUpdatedByUserId` | Chỉ đọc                        |
| BBNT hoàn tất          | `finalAcceptanceId`                              | Chỉ đọc, mở được chi tiết BBNT |
| Ngày nghiệm thu        | `acceptedDate`                                   | Chỉ đọc theo BBNT ở mức 2      |

Luồng thông thường: `PLANNED` → `IN_PROGRESS` → `PENDING_ACCEPTANCE` → `ACCEPTED`. Từ `IN_PROGRESS` cần ngày bắt đầu thực tế; chờ nghiệm thu cần tiến độ 100%. Ngày thực tế không ở tương lai. Nhánh `ON_HOLD`/`CANCELLED` giữ quy tắc Base; không đổi tiến độ khi chuyển sang hai trạng thái này.

Không PATCH `ACCEPTED` như lưu form bình thường. Nút nghiệm thu mở dialog chọn BBNT theo mục 10. Không xóa Phase đã liên kết hồ sơ hoặc có lịch sử finance; nếu bị chặn, hiển thị lỗi và cho xem hồ sơ liên quan.

### 6.2. Phân bổ giá trị HĐ

Nạp `GET /phase-allocations`:

| Field trong `data`    | UI                                                                      |
| --------------------- | ----------------------------------------------------------------------- |
| `contractValue`       | HĐ hiện hành chưa thuế                                                  |
| `items[]`             | `phaseId`, `code`, `name`, `status`, `allocatedValue`, `acceptedAmount` |
| `knownAllocatedValue` | Tổng phần đã nhập                                                       |
| `unallocatedValue`    | Phần HĐ còn chưa phân bổ                                                |
| `isComplete`          | Mỗi dòng có phân bổ, không mặc định là khớp HĐ                          |
| `projectRevision`     | Revision lưu bảng                                                       |

Lấy tiền tệ từ HĐ vì response phân bổ chưa có `currency`. Hiển thị “Khớp hợp đồng” khi `isComplete=true` và `unallocatedValue=0`.

Gửi `PUT /phase-allocations` với đầy đủ `items` server trả, kể cả Phase hủy còn lịch sử. Chỉ gửi ID và số phân bổ, không gửi các cột chỉ đọc:

```json
{
  "expectedProjectRevision": 5,
  "reason": "Phân bổ kế hoạch ban đầu",
  "items": [
    { "phaseId": 101, "allocatedValue": 60000000 },
    { "phaseId": 102, "allocatedValue": 40000000 }
  ]
}
```

Mỗi Phase một lần. Từng phân bổ không thấp hơn nghiệm thu được công nhận, tổng không vượt HĐ. Trước hoàn tất Project có thể chưa phân bổ hết; khi nghiệm thu phải đầy đủ và khớp HĐ. Đổi phân bổ đã có giá trị cần lý do. `null` là chưa xác định, không phải bằng không.

## 7. Tab Phụ lục hợp đồng

### 7.1. Danh sách và form

`GET /contract/addenda` → `data.items`. Cột chính: `number`, `name`, `displayStatus`, `effectiveDate`, `valueDelta`, phạm vi ảnh hưởng, `missingSignedCopy`. Đọc chi tiết bằng `GET /contract/addenda/{addendumId}`.

Tạo `POST /contract/addenda`; sửa nháp `PATCH /contract/addenda/{addendumId}`. Metadata chung PL/SoW/BBNT gồm:

| Field chung                                 | Yêu cầu                                                                                                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `number`                                    | Tối đa 100. PL/BBNT cho thiếu ở nháp nhưng phải nhập trước ký. SoW tự sinh số khi tạo hoặc khi xác nhận hồ sơ thiếu số; user không bắt buộc nhập, xem mục 8. |
| `name`                                      | Tên, tối đa 200; bắt buộc khi tạo hồ sơ và trước ký/xác nhận                                                                                                 |
| `summary`                                   | Tóm tắt tùy chọn, tối đa 2.000                                                                                                                               |
| `ownerUserId`                               | Người phụ trách hoặc `null`                                                                                                                                  |
| `ourSignerName`, `ourSignerTitle`           | Tên/chức danh bên mình, tối đa 200 mỗi field                                                                                                                 |
| `customerSignerName`, `customerSignerTitle` | Tên/chức danh khách hàng, tối đa 200 mỗi field                                                                                                               |
| `expectedProjectRevision`                   | Revision lần ghi                                                                                                                                             |

| Field riêng PL                                                                                         | Cách map và điều kiện ký                                                                                         |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `affectsScope`, `affectsValue`, `affectsTax`, `affectsSchedule`, `affectsPaymentTerms`, `affectsOther` | Checkbox nhóm thay đổi; chọn ít nhất một                                                                         |
| `changeSummary`                                                                                        | Nội dung thay đổi, tối đa 2.000, bắt buộc trước ký                                                               |
| `valueDelta`                                                                                           | Chênh lệch chưa thuế: tăng dương, giảm âm; không đổi giá trị gửi 0, không gửi tổng HĐ                            |
| `taxDelta`                                                                                             | Chênh lệch tiền thuế; chỉ có khi `affectsTax=true`; `null` là chưa xác định                                      |
| `effectiveDate`                                                                                        | Bắt buộc trước ký, có thể ở tương lai                                                                            |
| `newExpiryDate`                                                                                        | Bắt buộc khi `affectsSchedule=true`                                                                              |
| `newPaymentTerms`                                                                                      | Bắt buộc khi `affectsPaymentTerms=true`, tối đa 2.000                                                            |
| `affectedScope`                                                                                        | `WHOLE_PROJECT` hoặc `SELECTED_PHASES`                                                                           |
| `phases`                                                                                               | Toàn dự án gửi `[]`; chọn riêng gửi `[{ phaseId, notes }]`, ít nhất một, không trùng Phase; `notes` tối đa 2.000 |

```json
{
  "expectedProjectRevision": 10,
  "number": "PL-01",
  "name": "Bổ sung tích hợp",
  "affectsScope": true,
  "affectsValue": true,
  "changeSummary": "Bổ sung tích hợp ở giai đoạn triển khai",
  "valueDelta": 20000000,
  "effectiveDate": "2026-12-03",
  "affectedScope": "SELECTED_PHASES",
  "phases": [{ "phaseId": 102, "notes": "Bổ sung tích hợp" }]
}
```

### 7.2. Ký PL và cập nhật phân bổ

Lưu nháp → gắn scan hoặc chuẩn bị lý do thiếu → `POST /contract/addenda/{addendumId}/sign-preview` → xem tác động → `POST /contract/addenda/{addendumId}/sign`.

Preview/ký dùng các field `expectedProjectRevision`, `signedDate`, `missingSignedCopyReason`; thêm `reason`, `allocations`, `reopenPhaseIds`, `reopenProject` khi điều chỉnh. Không có file `SIGNED_COPY` thì cần lý do thiếu file.

Preview trả `data.canConfirm`, `blockers[]`, `warnings[]`, `before`, `after`. Với PL, before/after là điều khoản gồm `contractValue`, `taxAmount`, `currency`, `expiryDate`, `paymentTerms`, `asOfDate`, `appliedAddendumIds`. Map bảng trước/sau, không coi là dữ liệu đã lưu. Khi ký server kiểm tra lại quyền, trạng thái và ràng buộc; vẫn có thể từ chối dù preview đã qua.

Khi giảm HĐ khiến phân bổ cũ vượt mức mới, gửi bảng **`allocations` đầy đủ** ngay trong request ký để điều khoản và phân bổ cùng thay đổi:

```json
{
  "expectedProjectRevision": 11,
  "signedDate": "2026-12-03",
  "missingSignedCopyReason": "Chờ scan",
  "reason": "Giảm phạm vi và điều chỉnh phân bổ tương ứng",
  "allocations": [
    { "phaseId": 101, "allocatedValue": 50000000 },
    { "phaseId": 102, "allocatedValue": 30000000 }
  ]
}
```

Ví dụ này dành cho một PL giảm HĐ xuống 80 triệu, không phải PL tăng 20 triệu ở trên. Không ký giảm trước rồi gọi phân bổ sau. PL ảnh hưởng phạm vi Phase đã hoàn tất có thể cần mở lại theo mục 11. Sau ký tải lại HĐ, phân bổ, tổng quan và finance.

## 8. Tab SoW và phiên bản

### 8.1. Map dữ liệu hai cấp

`GET /sows` trả hồ sơ SoW gốc. Mỗi item có `id`, `number`, `currentVersionId`, `versions[]`, `projectRevision`; **không có `name` hay `status` ở cấp SoW gốc**, các field đó nằm ở version.

- Số hồ sơ dùng `sow.number`. Version hiện hành là `versions[].id == currentVersionId`, không mặc định `versions[0]`.
- Chưa có hiện hành: hiển thị “Chưa xác nhận” và nháp. Đã có hiện hành và một nháp mới: hiển thị được cả hai badge, không thay nháp thành bản hiện hành trên UI.
- Version cũ có `status=CONFIRMED`, `displayStatus=SUPERSEDED` vẫn là lịch sử; không xóa khỏi view.
- `GET /sows/{sowId}` trả hồ sơ cùng versions; `GET /sows/{sowId}/versions/{versionId}` trả một version.

### 8.2. Form version

Tạo lần đầu: `POST /sows`. Nháp phiên bản sau: `POST /sows/{sowId}/versions`. Sửa nháp: `PATCH /sows/{sowId}/versions/{versionId}`.

| Field                                                | Yêu cầu                                                                                                                                                                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `number`                                             | Số SoW gốc, tối đa 100; tùy chọn khi tạo. Backend tự sinh theo dự án (`SOW-01`, `SOW-02`...) nếu không gửi hoặc để trống. Có thể nhập/sửa số riêng trước khi có version xác nhận; không đổi sau khi có version xác nhận. |
| `name`, `summary`, `ownerUserId`, các field người ký | Metadata theo mục 7; `name` cần khi tạo SoW và trước xác nhận version                                                                                                                                                    |
| `scopeText`                                          | Phạm vi thực hiện, bắt buộc trước xác nhận                                                                                                                                                                               |
| `deliverablesText`                                   | Kết quả bàn giao, bắt buộc trước xác nhận                                                                                                                                                                                |
| `acceptanceCriteriaText`                             | Tiêu chí nghiệm thu, bắt buộc trước xác nhận                                                                                                                                                                             |
| `outOfScopeText`, `customerResponsibilitiesText`     | Ngoài phạm vi và trách nhiệm khách hàng, tùy chọn                                                                                                                                                                        |
| Năm field nội dung ở trên                            | Tối đa 10.000 ký tự mỗi field                                                                                                                                                                                            |
| `plannedStartDate`, `plannedEndDate`                 | Tùy chọn; kết thúc không trước bắt đầu                                                                                                                                                                                   |
| `basisAddendumId`                                    | Một PL cùng Project hoặc `null`; trước xác nhận cần PL căn cứ đã ký                                                                                                                                                      |
| `phases`                                             | `[{ phaseId, notes }]`, ít nhất một trước xác nhận; không chọn Phase đã hủy                                                                                                                                              |

```json
{
  "expectedProjectRevision": 6,
  "name": "Phạm vi triển khai ABC",
  "scopeText": "Phân tích và triển khai hệ thống",
  "deliverablesText": "Tài liệu thiết kế và hệ thống vận hành",
  "acceptanceCriteriaText": "Kiểm tra theo danh sách bàn giao",
  "basisAddendumId": null,
  "phases": [{ "phaseId": 101 }, { "phaseId": 102 }]
}
```

Ví dụ tạo trên không gửi `number` để dùng số tự sinh. FE không đánh dấu số SoW là bắt buộc; mặc định hiển thị “Tự sinh” trước khi lưu và đọc `number` từ GET hồ sơ sau khi tạo. Nếu cho nhập số riêng, chỉ gửi khi user chọn nhập. `versionNumber` do backend tự tăng, không gửi từ form. Số SoW dùng chung cho các phiên bản, không tạo số hồ sơ riêng cho mỗi version.

Phần `data` khi tạo lần đầu:

```json
{
  "id": 21,
  "projectRevision": 7,
  "status": "DRAFT",
  "details": { "sowId": 21, "versionId": 31 }
}
```

Khi tạo version tiếp theo, `data.id` là ID version mới; tiếp tục ưu tiên `details.sowId` và `details.versionId`. Backend sao chép nội dung và liên kết Phase từ version hiện hành; bỏ field để kế thừa. Chỉ có một version `DRAFT`/`PENDING_CONFIRMATION` tại một thời điểm. Nháp mới chưa đổi `currentVersionId` và không tự kế thừa file chứng minh xác nhận.

### 8.3. Xác nhận version

`POST /sows/{sowId}/versions/{versionId}/confirm`:

Request xác nhận không cần gửi `number` hoặc `versionNumber`. Với hồ sơ đang thiếu số, backend tự cấp số SoW trước khi kiểm tra xác nhận. FE không chặn nút xác nhận chỉ vì `sow.number` đang trống và không yêu cầu user quay lại nhập số. Vẫn kiểm tra đủ nội dung, giai đoạn, thông tin xác nhận và bằng chứng/lý do thiếu file bên dưới. Sau thành công GET lại hồ sơ để cập nhật số và version hiện hành.

Hành vi tự sinh số SoW có từ commit `5f40acd`; nếu API xác nhận SoW vẫn trả “Cần nhập số hồ sơ trước khi xác nhận.”, kiểm tra đúng route `/sows/{sowId}/versions/{versionId}/confirm` và bản backend đang chạy đã chứa thay đổi này. PL/BBNT vẫn yêu cầu nhập số trước ký.

```json
{
  "expectedProjectRevision": 7,
  "confirmationMethod": "EMAIL",
  "confirmationDate": "2026-12-03",
  "confirmationDescription": "Khách hàng đồng ý qua email",
  "missingSignedCopyReason": "Sẽ bổ sung email xác nhận vào hồ sơ"
}
```

| Phương thức       | Field/file                                                                       |
| ----------------- | -------------------------------------------------------------------------------- |
| `SIGNED_DOCUMENT` | Có `signedDate`; file role `SIGNED_COPY` hoặc lý do thiếu                        |
| `EMAIL`           | File role `CONFIRMATION_EVIDENCE` hoặc lý do thiếu                               |
| `OTHER`           | Có `confirmationDescription`; file role `CONFIRMATION_EVIDENCE` hoặc lý do thiếu |

Mọi phương thức cần `confirmationDate` không ở tương lai. HĐ phải đã ký/đang hiệu lực. Thành công đổi `currentVersionId`, khóa nội dung version mới; BBNT trước vẫn trỏ version cũ. Nếu ảnh hưởng Phase đã nghiệm thu, xử lý mở lại theo mục 11.

## 9. Tab Biên bản nghiệm thu

### 9.1. Danh sách và form

`GET /acceptances` → `data.items`; `GET /acceptances/{acceptanceId}` đọc chi tiết. Cột nên có `number`, `name`, `acceptanceDate`, `displayStatus`, `acceptedValueThisTime`, `currency`, `missingSignedCopy`. `isCurrent=true` nghĩa là BBNT đang đóng góp vào tổng được công nhận; nhiều BBNT từng phần có thể cùng true.

Tạo `POST /acceptances`; sửa nháp `PATCH /acceptances/{acceptanceId}`. Không có field tổng tiền BBNT để FE gửi thay các dòng.

| Field đầu BBNT             | Yêu cầu                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Metadata                   | `number`, `name`, `summary`, `ownerUserId`, bốn field người ký như mục 7                            |
| `acceptanceDate`           | Cần trước ký, không ở tương lai và không sau ngày ký                                                |
| `resultSummary`            | Kết quả chung, cần trước ký, tối đa 2.000                                                           |
| `openIssues`               | Tồn đọng chung, tùy chọn, tối đa 2.000                                                              |
| `reportedCumulativeAmount` | Lũy kế trên chứng từ để đối chiếu, tùy chọn; không dùng làm phát sinh hoặc ghi đè nghiệm thu lũy kế |
| `basisAddendumIds`         | Mảng PL cùng Project; trước ký cần các PL căn cứ đã ký                                              |
| `phases`                   | Các dòng nghiệm thu, ít nhất một trước ký                                                           |

| Field dòng `phases[]`             | Map UI và điều kiện                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| `phaseId`                         | Chọn trong Project; mỗi Phase một dòng/BBNT                                                    |
| `acceptedContent`                 | Nội dung nghiệm thu, cần trước ký, tối đa 4.000                                                |
| `valueKind`                       | “Có giá trị” → `MONETARY`; “Chỉ kỹ thuật” → `TECHNICAL_ONLY`                                   |
| `acceptedValue`                   | Tiền đợt này của dòng; bắt buộc, không âm với MONETARY; TECHNICAL_ONLY gửi `null`, không gửi 0 |
| `completesPhaseScope`             | Checkbox hoàn tất phạm vi Phase; độc lập số tiền                                               |
| `remainingIssues`, `issueDueDate` | Tồn đọng/hạn xử lý; nội dung tối đa 2.000                                                      |
| `sowVersionIds`                   | ID version, ít nhất một trước ký; version phải CONFIRMED và liên kết đúng Phase                |

Dropdown SoW lấy `/sows`, lọc `version.status == CONFIRMED` và `version.phases` chứa Phase của dòng. Nhãn gồm số SoW + `versionNumber` + tên + badge hiện hành/lịch sử. Không gửi `sowId` hoặc `versionNumber` vào `sowVersionIds`; không loại mọi SUPERSEDED khỏi lựa chọn lịch sử.

```json
{
  "expectedProjectRevision": 12,
  "number": "BBNT-01",
  "name": "Nghiệm thu đợt 1",
  "acceptanceDate": "2026-12-03",
  "resultSummary": "Đã bàn giao các hạng mục trong đợt",
  "basisAddendumIds": [],
  "phases": [
    {
      "phaseId": 101,
      "acceptedContent": "Hoàn thành bộ tài liệu thiết kế",
      "valueKind": "MONETARY",
      "acceptedValue": 20000000,
      "completesPhaseScope": false,
      "sowVersionIds": [31]
    },
    {
      "phaseId": 102,
      "acceptedContent": "Xác nhận kiểm tra kỹ thuật ban đầu",
      "valueKind": "TECHNICAL_ONLY",
      "acceptedValue": null,
      "completesPhaseScope": false,
      "sowVersionIds": [31]
    }
  ]
}
```

### 9.2. Preview và ghi nhận ký

Lưu nháp/file trước, `POST /acceptances/{acceptanceId}/sign-preview`, rồi `POST /acceptances/{acceptanceId}/sign` với revision hiện tại, `signedDate`, lý do thiếu scan nếu chưa có bản ký; thêm field điều chỉnh theo mục 11 khi cần.

Preview BBNT trả `before[]`, `after[]`, mỗi dòng `{ phaseId, acceptedAmount }`: đây là lũy kế được công nhận của Phase trước/sau, không phải tiền từng dòng BBNT. Có thể hiển thị chênh lệch; vẫn GET lại sau ký.

Điều kiện ký cần phản ánh trên UI:

- HĐ đã ký/đang hiệu lực; Project và Phase đủ trạng thái nhận thêm nghiệm thu. BBNT thông thường không ký thêm vào Project/Phase đã đóng khi chưa mở lại.
- Từng Phase có ngày bắt đầu thực tế không sau ngày nghiệm thu.
- Hồ sơ có số, ngày, tên, kết quả và nội dung từng dòng, cùng version SoW hợp lệ.
- Dòng có giá trị cần phân bổ đã biết; lũy kế không vượt phân bổ Phase và các giới hạn HĐ do server kiểm tra.
- Có scan hoặc lý do thiếu; người dùng có quyền xác nhận.

Ví dụ trên có tổng đợt này 20 triệu, không phải 40 triệu; dòng kỹ thuật không cộng tiền. Ký chỉ cập nhật nghiệm thu/snapshot liên quan: không tự ghi doanh thu, tiền thu hoặc chuyển Phase sang ACCEPTED.

## 10. Hoàn tất giai đoạn và Project

### 10.1. Nghiệm thu giai đoạn

Nút “Nghiệm thu hoàn tất” gọi `POST /phases/{phaseId}/accept`:

```json
{
  "expectedProjectRevision": 20,
  "acceptanceId": 81
}
```

Dialog đề xuất BBNT `status=SIGNED`, `isCurrent=true`, có dòng đúng Phase và `completesPhaseScope=true`. Phase phải PENDING_ACCEPTANCE, tiến độ 100%, có ngày bắt đầu thực tế; ngày BBNT không trước ngày hoàn thành thực tế hoặc ngày bắt đầu khi chưa có ngày hoàn thành. Dòng hoàn tất cần viện dẫn đủ SoW hiện hành liên quan Phase; server kiểm tra cuối.

Sau thành công GET Phase để map `status=ACCEPTED`, `acceptedDate`, `finalAcceptanceId`. Không suy ra trạng thái hoàn tất từ số tiền: hoàn tất phạm vi và giá trị được nghiệm thu là hai nội dung riêng.

### 10.2. Nghiệm thu Project

`PATCH /api/projects/{id}/status` với `status: "ACCEPTED"`, revision. Cần HĐ hợp lệ, ít nhất một Phase đã nghiệm thu, tất cả Phase chưa hủy đã ACCEPTED và bảng phân bổ đầy đủ, khớp HĐ. Server đặt tiến độ Project bằng 100 khi thành công. Ký BBNT không tự đóng Project.

Chuyển IN_PROGRESS vẫn cần khách hàng hợp lệ, HĐ hợp lệ và ít nhất một Phase chưa hủy. Đổi trạng thái Project đã ACCEPTED/CANCELLED cần quyền điều chỉnh và `reason`; không ghi báo cáo tiến độ khi đang đóng. Vẫn có thể nhập finance sau nghiệm thu bằng quyền riêng để cập nhật thu/chi thực tế.

## 11. Nháp, bản thay thế và mở lại nghiệm thu

### 11.1. Nút theo trạng thái

| Hồ sơ/trạng thái                   | Nút và route suffix                                                                                     |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| PL/BBNT DRAFT                      | PATCH sửa; POST `/submit`, `/sign`, `/cancel`; DELETE xóa nháp                                          |
| PL/BBNT PENDING_SIGNATURE          | POST `/sign`, `/return-to-draft`, `/cancel`; không PATCH nội dung                                       |
| PL/BBNT SIGNED đang được công nhận | `/replacement-drafts` tạo bản sửa hoặc `/void` thu hồi, theo quyền và phụ thuộc                         |
| SoW version DRAFT                  | PATCH sửa; POST `/submit`, `/confirm`, `/cancel`; DELETE version                                        |
| SoW version PENDING_CONFIRMATION   | POST `/confirm`, `/return-to-draft`, `/cancel`                                                          |
| SoW version CONFIRMED              | POST `/sows/{sowId}/versions` tạo version; `/void` chỉ cho hiện hành và không vướng BBNT được công nhận |
| SUPERSEDED/CANCELLED/VOIDED        | Xem lịch sử, không sửa nội dung như nháp                                                                |

Xóa cả hồ sơ SoW dùng `DELETE /sows/{sowId}?expectedProjectRevision=...`, chỉ khi hồ sơ chưa từng có version xác nhận. Xóa một version nháp dùng DELETE trên route version, không gọi nhầm ID version vào route SoW gốc.

Suffix PL gắn vào `/contract/addenda/{addendumId}`, BBNT vào `/acceptances/{acceptanceId}`, SoW version vào `/sows/{sowId}/versions/{versionId}`. Action POST luôn có JSON body chứa revision, kể cả submit/cancel/return-to-draft. DELETE dùng query revision. Xóa thành công trả `status=DELETED`: đó là kết quả thao tác, không phải enum để ghi hồ sơ.

### 11.2. Thay thế PL/BBNT

1. POST `/{document}/replacement-drafts` với revision, `reason`; nhận ID nháp mới ở `data.id`, HTTP 201.
2. GET bản mới, nhập số mới và PATCH nội dung. Giữ bản gốc chỉ đọc. Số hồ sơ đã hủy/xóa vẫn không được dùng lại theo cùng loại trong Project.
3. Gắn scan riêng cho bản mới. PL thay thế phải giữ ngày hiệu lực PL gốc.
4. Preview rồi ký với cả quyền xác nhận/điều chỉnh và `reason`. Trước ký bản cũ vẫn được công nhận.
5. Sau ký bản cũ hiển thị SUPERSEDED. Đọc tổng từ server, không cộng cả hai bản.

POST `/void` cần lý do. Thu hồi bản thay thế có thể khôi phục bản trước đã ký; không mặc định xóa cả chuỗi. Nếu có SoW/BBNT phụ thuộc, server có thể chặn và yêu cầu xử lý hồ sơ liên quan trước.

### 11.3. Mở lại nghiệm thu

Mở lại riêng Phase: `POST /phases/{phaseId}/reopen-acceptance`, body có revision và `reason`, không cần `acceptanceId`. Khi thay đổi chứng từ ảnh hưởng Phase hoàn tất, gửi xác nhận mở lại ngay trong request ký/xác nhận/thu hồi tương ứng:

```json
{
  "expectedProjectRevision": 25,
  "signedDate": "2026-12-03",
  "missingSignedCopyReason": "Chờ scan bản thay thế",
  "reason": "Điều chỉnh BBNT hoàn tất và kiểm tra lại phạm vi",
  "reopenPhaseIds": [101],
  "reopenProject": true
}
```

Chỉ gửi `reopenProject=true` khi Project đang đóng và cần mở lại; không bật mặc định. Chỉ chọn Phase bị ảnh hưởng. Thành công đưa Phase về PENDING_ACCEPTANCE, xóa ngày nghiệm thu/liên kết BBNT hoàn tất; Project cần mở lại về ON_HOLD, xóa ngày kết thúc. Chứng từ và thay đổi này cùng giao dịch.

Khi gọi mở lại riêng một Phase của Project đang ACCEPTED, backend cũng đưa Project về ON_HOLD. Luôn tải lại trạng thái Project sau thao tác, không chỉ sửa badge Phase trên giao diện.

UI cần dialog diễn giải Project/Phase bị ảnh hưởng và ô lý do. Không tự mở lại âm thầm hoặc gọi nhiều API để né ràng buộc. Nếu thiếu quyền hoặc vướng tham chiếu, giữ form và hiển thị thông báo server.

## 12. File hồ sơ riêng tư

### 12.1. Upload rồi gắn file

File nháp cũng dùng storage riêng của Project. Sau khi lưu hồ sơ/version nháp:

1. POST `/document-files`, multipart form có `ExpectedProjectRevision` và `Files` (lặp key cho nhiều file).
2. Đọc `data.projectRevision` và `data.files[].fileAttachmentId`. Upload thành công chưa đồng nghĩa đã gắn vào hồ sơ.
3. Với từng file, POST route gắn tương ứng, body `{ expectedProjectRevision, fileRole, caption }`.
4. Dùng revision mới sau từng lần gắn; GET lại hồ sơ rồi preview/ký bằng revision cuối.

| Nơi gắn     | Route POST/DELETE                                   |
| ----------- | --------------------------------------------------- |
| HĐ          | `/contract/files/{fileId}`                          |
| PL          | `/contract/addenda/{addendumId}/files/{fileId}`     |
| SoW version | `/sows/{sowId}/versions/{versionId}/files/{fileId}` |
| BBNT        | `/acceptances/{acceptanceId}/files/{fileId}`        |

Upload nhận 1–10 file/request, tối đa 20 MB/file. Đuôi được hỗ trợ: PDF, JPG/JPEG, PNG, GIF, WEBP, SVG, CSV, DOCX, XLSX. Nội dung vẫn phải qua kiểm tra server; Office không nhận macro. Không cho chọn DOC/XLS cũ chỉ vì nhãn là tài liệu Word/Excel.

| Nhãn role               | `fileRole`              |
| ----------------------- | ----------------------- |
| Bản làm việc            | `DRAFT`                 |
| Scan đã ký              | `SIGNED_COPY`           |
| Email/bằng chứng đồng ý | `CONFIRMATION_EVIDENCE` |
| Tài liệu khác           | `SUPPORTING`            |

`caption` tối đa 500 ký tự. Không dùng file đã upload cho Project khác. Sau xác nhận có thể bổ sung bản ký/bằng chứng/hỗ trợ, không thêm bản DRAFT. Chỉ gỡ khi hồ sơ/version còn nháp; DELETE cần query revision. Không bật gỡ file của hồ sơ đã ký/xác nhận.

### 12.2. Hiển thị và tải

Map `files[]`: `fileAttachmentId`, `fileRole`, `caption`, `fileName`, `size` (byte), `contentType`, `attachedByUserId`, `attachedAt`, `downloadUrl`. URL là đường tương đối có xác thực:

`GET /api/projects/{id}/document-files/{fileId}/download`

Tải bằng HTTP client có bearer token rồi xử lý binary/blob theo cơ chế FE hiện có. Mở URL trực tiếp trên tab mới không tự gửi Authorization header nếu app chỉ dùng bearer token. Không đưa token vào query. Không lấy URL công khai qua `/files/{id}/url`, `/files/base64` hoặc proxy `/files` cho tài liệu này.

Dùng `missingSignedCopy` làm badge thiếu scan/bằng chứng; `missingSignedCopyReason` là lý do đã ghi. Khi bổ sung file phù hợp, GET lại hồ sơ để cập nhật badge; không tự đổi trạng thái ký.

## 13. Nhập tài chính và đọc lịch sử

### 13.1. Form số liệu một Phase

Mở bằng `GET /phases/{phaseId}/finances/latest`, đồng thời lấy revision hiện tại từ Project. Snapshot có thể `null`; để trống ô số, không khởi tạo tất cả bằng 0. `lastManualUpdatedAt` là lần nhập tay cuối, `recordedAt` là thời điểm snapshot.

Lưu `POST /phases/{phaseId}/finance-updates`, quyền `Project.FinanceUpdate`:

| Nhãn form                 | Field nhập                    | Diễn giải                                    |
| ------------------------- | ----------------------------- | -------------------------------------------- |
| Ngân sách chi phí         | `budgetCost`                  | Tổng ngân sách Phase                         |
| Chi phí thực tế lũy kế    | `actualCostCumulative`        | Đã phát sinh, không đồng nhất đã chi tiền    |
| Chi phí còn lại dự kiến   | `estimatedRemainingCost`      | Dự kiến cần thêm để hoàn thành               |
| Doanh thu ghi nhận lũy kế | `recognizedRevenueCumulative` | Nhập tay, không lấy từ HĐ/BBNT               |
| Tiền đã thu lũy kế        | `receivedAmountCumulative`    | Tổng đã thu đến hiện tại                     |
| Tiền đã chi lũy kế        | `paidCostCumulative`          | Tổng đã chi đến hiện tại                     |
| Ngày dự kiến thu tiếp     | `expectedPaymentDate`         | Một mốc dự kiến hiện tại                     |
| Tiền dự kiến thu tiếp     | `expectedPaymentAmount`       | Cùng có/cùng trống với ngày dự kiến          |
| Điều kiện thu             | `expectedPaymentCondition`    | Tùy chọn, tối đa 2.000                       |
| Ghi chú/diễn giải         | `notes`                       | Tối đa 2.000; cần khi giảm số lũy kế đã nhập |

Chỉ gửi field thực sự thay đổi và revision. Xóa mốc dự kiến phải gửi cả `expectedPaymentDate: null`, `expectedPaymentAmount: null`, có thể xóa thêm điều kiện. Cần ít nhất một field dữ liệu cập nhật; không gửi riêng `notes`.

```json
{
  "expectedProjectRevision": 16,
  "recognizedRevenueCumulative": 15000000,
  "actualCostCumulative": 8000000,
  "receivedAmountCumulative": 10000000,
  "paidCostCumulative": 6000000,
  "expectedPaymentDate": "2026-12-20",
  "expectedPaymentAmount": 10000000,
  "expectedPaymentCondition": "Khách hàng xác nhận đợt thanh toán",
  "notes": "Cập nhật sau bàn giao đợt 1"
}
```

Không gửi `id`, `phaseId`, `currency`, `recordedAt`, `createdByUserId`, `acceptedAmountCumulative`, `allocatedValue` hoặc các chỉ tiêu tính toán. API này từ chối field không khai báo trong request, không gửi nguyên object snapshot. Tiền lũy kế là tổng mới: đã thu 10 triệu, thu thêm 5 triệu thì gửi 15 triệu.

Response 201 trong `data` là `{ id, projectRevision, status: "RECORDED", details: { phaseId } }`, không phải snapshot DTO. GET lại snapshot và tổng quan sau lưu.

### 13.2. Chỉ tiêu chỉ đọc và lịch sử

| Nhãn                          | Nguồn                                                           |
| ----------------------------- | --------------------------------------------------------------- |
| Phân bổ/đã nghiệm thu         | `allocatedValue`, `acceptedAmountCumulative` trên Phase Finance |
| Lãi/lỗ kế hoạch Phase         | `plannedPnL` = phân bổ − ngân sách                              |
| Lãi/lỗ thực tế Phase          | `actualPnL` = doanh thu ghi nhận − chi phí thực tế              |
| Lãi/lỗ dự kiến Phase          | `forecastPnL` = phân bổ − chi phí thực tế − chi phí còn lại     |
| Dòng tiền ròng Phase          | `netCashFlow` = đã thu − đã chi                                 |
| Mức dùng ngân sách            | `budgetUsagePercent`, có thể `null`                             |
| Lịch sử Phase                 | `GET /phases/{phaseId}/finances?page=1&pageSize=20`             |
| Lịch sử/tổng gần nhất Project | `GET /finances`, `GET /finances/latest`                         |

Giữ `null` khi thiếu đầu vào. Tổng Project lấy snapshot gần nhất của từng Phase đang theo dõi, gồm Phase hủy có lịch sử theo quy tắc backend; không cộng các snapshot lịch sử với nhau. `latestFinance.isComplete` là độ đầy đủ số liệu, không phải trạng thái nghiệm thu.

Lịch sử cần map `recordedAt`, `createdByUserId`, `notes`, `updateOrigin`, `changeSetId`, `projectRevision`, `sourceAcceptanceId`, `sourceAddendumId`. Phase Finance thêm `lastManualUpdatedAt`, `lastManualUpdatedByUserId`; Project Finance thêm `termsAsOfDate`. Dùng ID nguồn để mở hồ sơ gây ra thay đổi. PL hoặc ngày PL tới hiệu lực có thể làm HĐ hiện hành khác `contractRevenue` trong snapshot cũ: hiển thị ngày số liệu, không ghi đè lịch sử bằng tổng hiện tại.

**Mốc thu Phase Finance và module PaymentMilestone mới trên dev là hai nguồn riêng.** `expectedPaymentDate/Amount/Condition` chỉ ghi một mốc dự kiến hiện tại của Phase. Backend chưa tự tạo/đồng bộ PaymentMilestone từ các field này hoặc BBNT. Không tự gọi hai module cùng lúc hoặc cộng trùng các khoản vào tổng quan Project. MonthlyMetric cũng không tự thay số liệu Phase Finance.

## 14. Enum, bộ lọc và refresh

### 14.1. Nhãn enum

| Nhóm           | Mã → nhãn gợi ý                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| PL/BBNT        | `DRAFT` → Nháp; `PENDING_SIGNATURE` → Chờ ký; `SIGNED` → Đã ký; `CANCELLED` → Hủy nháp; `VOIDED` → Thu hồi công nhận                  |
| SoW version    | `DRAFT` → Nháp; `PENDING_CONFIRMATION` → Chờ xác nhận; `CONFIRMED` → Đã xác nhận; `CANCELLED` → Hủy nháp; `VOIDED` → Thu hồi xác nhận |
| Hiển thị       | `SUPERSEDED` → Đã được thay thế; vẫn giữ `status` server trả                                                                          |
| Phạm vi PL     | `WHOLE_PROJECT` → Toàn dự án; `SELECTED_PHASES` → Giai đoạn được chọn                                                                 |
| Xác nhận SoW   | `SIGNED_DOCUMENT` → Văn bản ký; `EMAIL` → Email; `OTHER` → Khác                                                                       |
| Dòng BBNT      | `MONETARY` → Có giá trị; `TECHNICAL_ONLY` → Nghiệm thu kỹ thuật                                                                       |
| `updateOrigin` | `MANUAL` → Nhập tay; `ALLOCATION` → Phân bổ; `ACCEPTANCE` → Nghiệm thu; `CONTRACT` → HĐ/PL; `CORRECTION` → Điều chỉnh                 |

`status`, `displayStatus`, `isCurrent`, timestamp xác nhận/thu hồi, ID bản được thay thế là field đọc; không PATCH để tự chuyển trạng thái. HĐ/Project/Phase dùng enum lookup riêng, không dùng enum PL thay thế.

### 14.2. Bộ lọc danh sách hồ sơ

PL/SoW/BBNT nhận `q`, `status`, `phaseId`, `fromDate`, `toDate`, `missingSignedCopy`, `page`, `pageSize`; mặc định 1/10, tối đa 100/trang. Response có `items`, `page`, `size`, `total`, `totalPages` trong `data`.

`status` lọc theo **displayStatus**, gửi mã hoa, có thể chọn SUPERSEDED. Ngày lọc PL là `effectiveDate`, SoW là `confirmationDate`, BBNT là `acceptanceDate`. SoW chỉ cần một version khớp lọc là hồ sơ được trả; `versions` vẫn chứa lịch sử hồ sơ, không chỉ các version khớp.

PL WHOLE_PROJECT không có danh sách Phase chọn riêng, nên bộ lọc `phaseId` trên danh sách PL không tự bao gồm PL toàn dự án. `/phases/{phaseId}/dossier` đã lấy cả PL toàn dự án khi xem hồ sơ liên quan Phase.

### 14.3. Tải lại dữ liệu sau ghi

Sau mỗi lần ghi, cập nhật revision/header và `/overview`. Các form cũ giữ draft để xử lý xung đột.

| Thao tác                 | Tải lại thêm                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| HĐ/PL                    | `/contract`, PL đang xem, `/phase-allocations`, `/finances/latest`, lịch sử finance đang mở, danh sách Project có cột giá trị HĐ |
| SoW/version              | Danh sách/chi tiết SoW, Phase bị mở lại, nguồn chọn version trên form BBNT                                                       |
| Ký/thay thế/thu hồi BBNT | Danh sách/chi tiết BBNT, Phase/dossier liên quan, finance Phase/Project gần nhất và lịch sử đang xem                             |
| Phân bổ                  | Bảng phân bổ, `/phases`, finance Phase/Project gần nhất và lịch sử đang xem                                                      |
| Nhập tay                 | Finance Phase/Project, bảng Phase, dashboard đang hiển thị số liệu                                                               |
| Nghiệm thu/mở lại Phase  | `/phases`, chi tiết/dossier Phase, chi tiết Project                                                                              |
| Gắn/gỡ file              | Hồ sơ/version chứa file và badge thiếu scan                                                                                      |

Project/Executive dashboard giữ số liệu chưa biết, không fallback về HĐ/ngân sách. Tổng nhiều loại tiền có `currency: "MULTI"`, tiền tổng `null`; map `byCurrency` ở Project financial overview hoặc Executive portfolio khi có. `currency` lọc một loại tiền. Executive giữ `compareMode` mới từ dev, độc lập `currency`. Đồ thị tài chính là lũy kế cuối tháng, không gắn nhãn doanh thu phát sinh tháng.

## 15. Xử lý lỗi

Không chỉ đọc `response.message`: middleware còn trả `application/problem+json` với `status`, `detail`, `errors`. Ưu tiên HTTP status; có `errors` thì gắn field, lỗi nghiệp vụ có thể chỉ có `detail`. 401/403 có thể không có JSON body.

| Trường hợp                                            | Hành vi FE                                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 400 có `errors`                                       | Map field/path mảng như `Phases[0].AcceptedValue`; key lỗi có thể PascalCase, chuyển sang camelCase của form |
| 400 chỉ có `detail` hoặc lỗi AppResponse có `message` | Hiện thông báo tại form/dialog; không ép mọi lỗi vào một ô                                                   |
| 401                                                   | Luồng đăng nhập/refresh token hiện có                                                                        |
| 403                                                   | Báo thiếu quyền, cập nhật khả năng thao tác, không retry tự động                                             |
| 404                                                   | Không tìm thấy Project/hồ sơ/ID/file trong route hiện tại; không coi là dữ liệu rỗng hợp lệ                  |
| 409 revision                                          | Giữ draft, tải lại và đối chiếu; không tự resubmit                                                           |
| 409 nghiệp vụ                                         | Có thể do hồ sơ khóa, số trùng, trạng thái, phân bổ, phụ thuộc; không mặc định mọi 409 là revision           |
| 200 `data: null`                                      | HĐ hoặc snapshot chưa có; hiển thị “Chưa nhập”, không báo lỗi hệ thống                                       |

Chặn nhấn lặp khi request đang chạy. Nếu timeout và chưa biết đã lưu chưa, nạp lại tài nguyên/revision để xác định trước khi gửi lại; API tạo hồ sơ không có idempotency key.

## 16. Checklist nghiệm thu map FE

- [ ] Tạo Project giữ đúng ID; lấy revision trước lần ghi tiếp theo.
- [ ] HĐ lưu nháp và ký là hai thao tác; sau ký không PUT sửa toàn bộ.
- [ ] PL hiển thị chênh lệch và ngày hiệu lực; tách nhãn HĐ gốc/hiện hành.
- [ ] Phân bổ gửi đủ dòng, không ghi qua finance-updates.
- [ ] SoW phân biệt sowId/versionId và hiện hành/nháp mới.
- [ ] Tạo SoW không gửi số vẫn thành công; không validate số bắt buộc khi xác nhận. GET lại để hiển thị số tự sinh và version hiện hành; PL/BBNT vẫn kiểm tra số trước ký.
- [ ] BBNT nhiều Phase cộng từng dòng một lần; dòng kỹ thuật gửi null.
- [ ] Ký BBNT không tự ghi doanh thu/thu tiền hoặc đóng Phase.
- [ ] Hoàn tất Phase chọn BBNT, ngày nghiệm thu do server ghi.
- [ ] Thay thế/thu hồi/mở lại có lý do, quyền và lịch sử bản trước.
- [ ] Finance chỉ gửi field đổi; phân biệt bỏ key/null/0 và tổng lũy kế/số tăng thêm.
- [ ] Upload → gắn file → preview/ký tuần tự với revision mới; tải file có token.
- [ ] Map badge thiếu scan, nguồn snapshot và lần nhập tay cuối.
- [ ] 409 giữ form; 400 xử lý được cả errors, detail và message.
- [ ] Không cộng trùng mốc dự kiến thu với PaymentMilestone/MonthlyMetric.
- [ ] Tổng quan giữ null, tiền tệ và ngày số liệu đúng nguồn.

## 17. Nguồn đối chiếu và điều kiện backend

| Nội dung                                 | Nguồn                                                                                                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Route hồ sơ/file và quyền                | [ProjectEndpoint.Dossier.cs](WebApi/Endpoints/ProjectEndpoint.Dossier.cs)                                                                                           |
| Route HĐ/Phase hiện có                   | [ProjectEndpoint.ProjectBase.cs](WebApi/Endpoints/ProjectEndpoint.ProjectBase.cs)                                                                                   |
| Field ghi/đọc hồ sơ                      | [Requests](Application/Handlers/Projects/DTOs/ProjectDossierRequests.cs), [Responses](Application/Handlers/Projects/DTOs/ProjectDossierResponses.cs)                |
| Validation form                          | [ProjectDossierValidators.cs](Application/Handlers/Projects/DTOs/ProjectDossierValidators.cs)                                                                       |
| Shape overview, phân bổ, dossier, bộ lọc | [ProjectDossierReader.cs](Application/Handlers/Projects/Services/ProjectDossierReader.cs)                                                                           |
| Điều kiện nghiệp vụ                      | [Services Project](Application/Handlers/Projects/Services)                                                                                                          |
| Field/chỉ tiêu finance                   | [Phase Finance](Application/Handlers/Projects/DTOs/ProjectPhaseFinanceResponse.cs), [Project Finance](Application/Handlers/Projects/DTOs/ProjectFinanceResponse.cs) |
| Lỗi HTTP                                 | [GlobalExceptionHandler.cs](WebApi/Middlewares/GlobalExceptionHandler.cs)                                                                                           |

Backend cần migration `20261203040924_AddProjectDossierLevelTwo`, sau `20261203034318_Sync_Merged_Model_Snapshot`, và cấp ba policy mới `Project.DocumentConfirm`, `Project.DocumentCorrect`, `Project.FinanceUpdate` cho role phù hợp. Đây là chuẩn bị môi trường backend, không phải request UI gọi. Tài liệu này hướng dẫn tích hợp, không yêu cầu FE thay đổi schema hoặc chạy migration.
