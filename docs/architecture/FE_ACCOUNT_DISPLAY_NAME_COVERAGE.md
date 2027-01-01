# Phạm vi hiển thị danh xưng tài khoản

Mọi tên tài khoản đi qua `formatUserDisplayName` dùng đúng mã `Anh`, `Chi`, `Ong`, `Ba`; thiếu/null/không hợp lệ thì giữ tên gốc. Không đổi fullName trong dữ liệu hay form; không gắn danh xưng vào email, username đăng nhập, ID, tên khách hàng, đối tác hoặc người liên hệ chưa được xác định là tài khoản hệ thống.

## Các luồng đã nối theo contract tài khoản

- Danh sách/chi tiết tài khoản, tiêu đề, breadcrumb, xác nhận thao tác, menu tài khoản và tên nhận diện người dùng trong AI.
- BFF `/api/users/options` lấy `/users`, giữ nguyên fullName và truyền thêm salutation đã chuẩn hoá. CRM dùng nó cho dropdown người phụ trách, bộ lọc và chọn quản lý dự án khi chuyển Won; Sản phẩm dùng cho các luồng chọn chủ sở hữu dựa trên options.
- Ảnh mặc định nhận cùng salutation với tên tài khoản; ảnh tải lên vẫn ưu tiên.

## Những endpoint liên quan cần BE bổ sung danh xưng

Các trường dưới đây là **đề xuất bổ sung cho API liên quan**, chưa nằm trong `FE_USER_SALUTATION_CONTRACT.md`. FE khai báo optional và đã dùng khi có dữ liệu. Thiếu trường không thay bằng danh xưng tự suy đoán, không gọi thêm `/users` trên các màn khác chỉ để tra tên, không mở rộng quyền `User.ReadAll`.

| API/nhóm dữ liệu                                      | Trường danh xưng cần bổ sung            | Nơi FE đã chuẩn bị                                                             |
| ----------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------ |
| Products lookups `owners[]`                           | `salutation` cạnh `fullName`            | Form, bộ lọc chủ sở hữu, danh sách thẻ/bảng cũ                                 |
| Products analytics `items[]`                          | `ownerSalutation` cạnh `ownerName`      | Thẻ phân tích sản phẩm                                                         |
| CRM lead, opportunity, customer list/detail/portfolio | `ownerSalutation` cạnh `ownerName`      | Chân thẻ + avatar, KPI, hồ sơ chi tiết, danh sách khách hàng                   |
| Projects list và project-base featured project        | `managerSalutation` cạnh `managerName`  | Danh sách dự án, Kanban, chuyển đổi dữ liệu portfolio                          |
| Projects lookups `managers[]`, `salesAccounts[]`      | `salutation` cạnh `name`                | Bộ lọc quản lý, chọn tài khoản kinh doanh và bộ lọc portfolio                  |
| Project 360 `salesAccounts[]`                         | `salutation` cạnh `name`                | Tài khoản kinh doanh trong hồ sơ dự án                                         |
| Audit list/detail                                     | `creatorSalutation` cạnh `creatorName`  | Cột người thao tác và chi tiết audit; tên ẩn vẫn ẩn, không tìm ngược tài khoản |
| Kết quả AI tool current-user                          | `salutation` cạnh `fullName`/`nickName` | Dòng nhận diện người dùng trong Tương Tác AI                                   |

## Phạm vi không tự thay thế

- Org chart và Quy trình duyệt có tên/chức danh hoặc chuỗi nhập tay; chưa có liên kết tài khoản + salutation để dùng an toàn.
- Thông báo chứa câu hoàn chỉnh từ BE, không có trường account-name riêng; FE không phân tích chuỗi để thêm danh xưng.
- `createdByName`, `updatedByName`, `uploadedBy` và các ID theo dõi chưa có nơi hiển thị tên trong UI hiện hành không phát sinh dòng hiển thị mới.
- Không thay đổi bố cục, số thẻ, trường hay loading state. Các skeleton hiện có không cần đổi trong lần bổ sung tiền tố tên này.
