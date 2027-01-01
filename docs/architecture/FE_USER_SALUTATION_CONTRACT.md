# Contract FE hiển thị danh xưng người dùng

API trả `salutation` dưới dạng chuỗi hoặc `null`. FE gắn nhãn tiếng Việt trước `fullName` khi hiển thị. Hồ sơ chưa chọn danh xưng có `salutation: null`.

| Giá trị API | Nhãn hiển thị |
| ----------- | ------------- |
| `Anh`       | Anh           |
| `Chi`       | Chị           |
| `Ong`       | Ông           |
| `Ba`        | Bà            |

## Đọc danh xưng

| API                    | Vị trí trong response     |
| ---------------------- | ------------------------- |
| `GET /users`           | `data.items[].salutation` |
| `GET /users/datatable` | `data.data[].salutation`  |
| `GET /users/{id}`      | `data.salutation`         |
| `GET /auth/me`         | `data.salutation`         |

Hai API danh sách yêu cầu quyền `User.ReadAll`. FE tiếp tục dùng các tham số phân trang, tìm kiếm và sắp xếp hiện tại.

Ví dụ các trường dùng để hiển thị trong một dòng danh sách

```json
{
  "id": 42,
  "username": "lannt",
  "fullName": "Nguyễn Thị Lan",
  "salutation": "Chi"
}
```

## Hiển thị tên trên FE

```ts
const salutationLabels = {
  Anh: "Anh",
  Chi: "Chị",
  Ong: "Ông",
  Ba: "Bà",
} as const;

type Salutation = keyof typeof salutationLabels;

type UserNameFields = {
  username: string;
  fullName?: string | null;
  salutation?: Salutation | null;
};

function formatUserDisplayName(user: UserNameFields): string {
  const name = user.fullName?.trim() || user.username;
  const salutation = user.salutation ? salutationLabels[user.salutation] : undefined;

  return salutation && name ? `${salutation} ${name}` : name;
}
```

Dòng ví dụ hiển thị **Chị Nguyễn Thị Lan**. Khi danh xưng là `null` hoặc response cũ thiếu trường này, FE hiển thị **Nguyễn Thị Lan**.

## Gửi danh xưng từ form

Dùng bốn mã trong bảng làm giá trị của trường `salutation`. Ví dụ, khi chọn **Chị**, thêm `"salutation": "Chi"` vào JSON body hiện tại.

| API                 | Khi bỏ qua trường hoặc gửi `null`                                     |
| ------------------- | --------------------------------------------------------------------- |
| `POST /users`       | Tạo user với danh xưng `null`                                         |
| `PATCH /users/{id}` | Giữ danh xưng của user. Gửi `roleIds` theo hợp đồng sửa user hiện tại |
| `PATCH /users/me`   | Giữ danh xưng của tài khoản đang đăng nhập                            |

Các API ghi trả `200 OK` với body rỗng khi thành công. FE có thể tải lại danh sách hoặc chi tiết để nhận danh xưng đã lưu.
