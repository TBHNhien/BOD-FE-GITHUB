# Text chưa đa ngôn ngữ — đã làm

Cập nhật 29/12/2026. Nhóm G–J (thương hiệu, chuỗi nội bộ, điền nhanh, mock) đã bỏ theo yêu cầu. Đã dịch ngày 29/12/2026.

| Nhóm | Nội dung                                        | Trạng thái                |
| ---- | ----------------------------------------------- | ------------------------- |
| A–D  | Lỗi form, thông báo, chữ giao diện, "Đang tải…" | Đã dịch                   |
| F    | Tiêu đề tab, nhãn biểu đồ do BFF trả về         | Đã dịch                   |
| E    | Tiền tệ, số, nhãn tháng/quý                     | **Đã chốt B / M, đã làm** |

## E. Tiền tệ, số, nhãn tháng/quý — đã làm

| Hiện tại (mọi ngôn ngữ)             | VI            | EN                | 中               |
| ----------------------------------- | ------------- | ----------------- | ---------------- |
| `2,67 tỷ`                           | 2,67 tỷ       | 2.67B             | 2.67 十亿        |
| `2,45 triệu`                        | 2,45 triệu    | 2.45M             | 2.45 百万        |
| `500.000 đ`                         | 500.000 đ     | 500,000 ₫         | 500,000 ₫        |
| `20,35 tỷ đồng` (gợi ý dưới ô nhập) | 20,35 tỷ đồng | VND 20.35 billion | 20.35 十亿越南盾 |
| `T1`                                | T1            | Jan               | 1月              |
| `Q1`                                | Q1            | Q1                | Q1               |

- **Dấu phân cách:** EN và 中 dùng dấu chấm cho phần thập phân, dấu phẩy cho hàng nghìn. Hiện `4,713 tỷ` dễ bị người đọc tiếng Anh/Trung hiểu là hơn bốn nghìn tỷ. Áp dụng cho cả số đếm và phần trăm.
- **Giá trị không quy đổi:** cùng một con số ở cả ba ngôn ngữ, chỉ đổi đơn vị và dấu. Không đổi sang 亿 hay USD.
- **Ô nhập số:** giữ kiểu Việt Nam (`1.234.567,89`) ở mọi ngôn ngữ để không nhập nhầm; chỉ đổi phần hiển thị.
- **Quy tắc:** VI giữ nguyên quy tắc tỷ / tối đa 3 số lẻ trong `AGENTS.md`; cần bổ sung một đoạn cho EN và 中.
- **Phạm vi code:** các hàm chung trong `shared/utils/format.utils.ts`, `features/projects/utils/project.money.ts`, `features/documents/components/genui/genui-format.ts`, các ô tiền `unit="đ"` và các biểu đồ tự ghép `T{n}`.

## A. Lỗi kiểm tra dữ liệu trên form — Nên dịch

| Mã   | Text                                                                  | Vị trí                                                                       |
| ---- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| A1   | Vui lòng chọn danh mục.                                               | features/accounting-documents/schemas/accounting-document.schema.ts:42       |
| A2   | Năm phải từ 2000 đến 2100.                                            | features/accounting-documents/schemas/accounting-document.schema.ts:47       |
| A3   | Vui lòng nhập tên hồ sơ.                                              | features/accounting-documents/schemas/accounting-document.schema.ts:52       |
| A4   | Tên hồ sơ tối đa 250 ký tự.                                           | features/accounting-documents/schemas/accounting-document.schema.ts:53       |
| A5   | Nhãn kỳ tối đa 100 ký tự.                                             | features/accounting-documents/schemas/accounting-document.schema.ts:54       |
| A6   | Vui lòng chọn file hồ sơ.                                             | features/accounting-documents/schemas/accounting-document.schema.ts:62       |
| A7   | Chỉ nhận file .pdf, .doc, .docx, .xls, .xlsx, .png, .jpg, .jpeg.      | features/accounting-documents/schemas/accounting-document.schema.ts:69       |
| A8   | Dung lượng file phải lớn hơn 0 và không vượt quá 20 MB.               | features/accounting-documents/schemas/accounting-document.schema.ts:75 (+1)  |
| A9   | Vui lòng nhập tên danh mục.                                           | features/accounting-documents/schemas/accounting-document.schema.ts:140      |
| A10  | Tên danh mục tối đa 200 ký tự.                                        | features/accounting-documents/schemas/accounting-document.schema.ts:141      |
| A11  | Thứ tự phải là số nguyên từ 0.                                        | features/accounting-documents/schemas/accounting-document.schema.ts:145 (+2) |
| A12  | Vui lòng nhập ngân sách tháng.                                        | features/ai-usage/schemas/ai-budget.schema.ts:10                             |
| A13  | Ngân sách tháng phải lớn hơn 0.                                       | features/ai-usage/schemas/ai-budget.schema.ts:11                             |
| A14  | Ngân sách tháng tối đa 1.000.000 USD.                                 | features/ai-usage/schemas/ai-budget.schema.ts:12                             |
| A15  | Vui lòng chọn hành động khi vượt ngân sách.                           | features/ai-usage/schemas/ai-budget.schema.ts:14                             |
| A16  | Số tiền phải là số nguyên từ 0 đến 1.000 tỷ đồng.                     | features/aop/schemas/aop.schema.ts:11                                        |
| A17  | Kế hoạch phải có đủ 12 tháng khác nhau.                               | features/aop/schemas/aop.schema.ts:35                                        |
| A18  | {…} tối đa {…} ký tự.                                                 | features/approval-workflows/schemas/workflow.schema.ts:8                     |
| A19  | Tên khách hàng                                                        | features/approval-workflows/schemas/workflow.schema.ts:11                    |
| A20  | Vui lòng nhập tên khách hàng.                                         | features/approval-workflows/schemas/workflow.schema.ts:11 (+1)               |
| A21  | Tên đề xuất                                                           | features/approval-workflows/schemas/workflow.schema.ts:12                    |
| A22  | Vui lòng nhập tên đề xuất.                                            | features/approval-workflows/schemas/workflow.schema.ts:12                    |
| A23  | Vui lòng chọn ngày tiếp nhận.                                         | features/approval-workflows/schemas/workflow.schema.ts:17                    |
| A24  | Người liên hệ                                                         | features/approval-workflows/schemas/workflow.schema.ts:18                    |
| A25  | Nội dung đề xuất                                                      | features/approval-workflows/schemas/workflow.schema.ts:19                    |
| A26  | Người phụ trách                                                       | features/approval-workflows/schemas/workflow.schema.ts:20                    |
| A27  | Tên tài liệu                                                          | features/approval-workflows/schemas/workflow.schema.ts:27                    |
| A28  | Nhập tên tài liệu.                                                    | features/approval-workflows/schemas/workflow.schema.ts:27                    |
| A29  | Tên hạng mục                                                          | features/approval-workflows/schemas/workflow.schema.ts:37                    |
| A30  | Nhập tên hạng mục.                                                    | features/approval-workflows/schemas/workflow.schema.ts:37                    |
| A31  | Nhập số tiền.                                                         | features/approval-workflows/schemas/workflow.schema.ts:45 (+2)               |
| A32  | Số tiền không được âm.                                                | features/approval-workflows/schemas/workflow.schema.ts:45 (+2)               |
| A33  | Nhập số ngày.                                                         | features/approval-workflows/schemas/workflow.schema.ts:50                    |
| A34  | Phải là số nguyên.                                                    | features/approval-workflows/schemas/workflow.schema.ts:51                    |
| A35  | Tối thiểu 1 ngày.                                                     | features/approval-workflows/schemas/workflow.schema.ts:52                    |
| A36  | Số hợp đồng                                                           | features/approval-workflows/schemas/workflow.schema.ts:58                    |
| A37  | Người duyệt                                                           | features/approval-workflows/schemas/workflow.schema.ts:61                    |
| A38  | Tên dự án                                                             | features/approval-workflows/schemas/workflow.schema.ts:67                    |
| A39  | Quản lý dự án                                                         | features/approval-workflows/schemas/workflow.schema.ts:68                    |
| A40  | Ngày kết thúc không được trước ngày bắt đầu.                          | features/approval-workflows/schemas/workflow.schema.ts:74 (+1)               |
| A41  | Vui lòng nhập email công việc.                                        | features/auth/schemas/login.schema.ts:7                                      |
| A42  | Email tối đa 256 ký tự.                                               | features/auth/schemas/login.schema.ts:8 (+1)                                 |
| A43  | Định dạng email chưa hợp lệ.                                          | features/auth/schemas/login.schema.ts:9                                      |
| A44  | Vui lòng nhập mật khẩu.                                               | features/auth/schemas/login.schema.ts:13                                     |
| A45  | Mật khẩu tối đa 32 ký tự.                                             | features/auth/schemas/login.schema.ts:13 (+4)                                |
| A46  | Vui lòng nhập mật khẩu hiện tại.                                      | features/auth/schemas/login.schema.ts:23                                     |
| A47  | Vui lòng nhập mật khẩu mới.                                           | features/auth/schemas/login.schema.ts:27                                     |
| A48  | Vui lòng nhập lại mật khẩu mới.                                       | features/auth/schemas/login.schema.ts:31                                     |
| A49  | Mật khẩu mới phải khác mật khẩu hiện tại.                             | features/auth/schemas/login.schema.ts:39                                     |
| A50  | Mật khẩu nhập lại không khớp.                                         | features/auth/schemas/login.schema.ts:46                                     |
| A51  | Vui lòng nhập tên nhóm chi phí.                                       | features/company-expenses/schemas/company-expense-category.schema.ts:14      |
| A52  | Tên nhóm tối đa 200 ký tự.                                            | features/company-expenses/schemas/company-expense-category.schema.ts:15      |
| A53  | Tên chứa ký tự không hợp lệ.                                          | features/company-expenses/schemas/company-expense-category.schema.ts:16 (+6) |
| A54  | Thứ tự phải là số không âm.                                           | features/company-expenses/schemas/company-expense-category.schema.ts:20 (+1) |
| A55  | Thứ tự quá lớn.                                                       | features/company-expenses/schemas/company-expense-category.schema.ts:21 (+1) |
| A56  | Vui lòng chọn năm.                                                    | features/company-expenses/schemas/company-expense.schema.ts:14               |
| A57  | Vui lòng chọn nhóm chi phí.                                           | features/company-expenses/schemas/company-expense.schema.ts:16               |
| A58  | Số tiền không hợp lệ (từ 0 trở lên).                                  | features/company-expenses/schemas/company-expense.schema.ts:21               |
| A59  | Ghi chú tối đa 2.000 ký tự.                                           | features/company-expenses/schemas/company-expense.schema.ts:25 (+3)          |
| A60  | Ghi chú chứa ký tự không hợp lệ.                                      | features/company-expenses/schemas/company-expense.schema.ts:26               |
| A61  | Vui lòng chọn tháng.                                                  | features/company-expenses/schemas/company-expense.schema.ts:30               |
| A62  | Nhóm “Khác” có số tiền phải ghi chú nội dung.                         | features/company-expenses/schemas/company-expense.schema.ts:36               |
| A63  | Vui lòng nhập tên cơ hội.                                             | features/crm/components/CrossSellDrawer.tsx:27 (+2)                          |
| A64  | Giá trị dự kiến không hợp lệ.                                         | features/crm/components/CrossSellDrawer.tsx:32 (+1)                          |
| A65  | Xác suất phải từ 0 đến 100%.                                          | features/crm/components/CrossSellDrawer.tsx:34 (+8)                          |
| A66  | Xác suất phải là số nguyên.                                           | features/crm/components/CrossSellDrawer.tsx:35 (+2)                          |
| A67  | Tên người đại diện tối đa 200 ký tự.                                  | features/crm/components/CustomerFormDrawer.tsx:65 (+2)                       |
| A68  | Email tối đa 254 ký tự.                                               | features/crm/components/CustomerFormDrawer.tsx:80 (+2)                       |
| A69  | Email không hợp lệ.                                                   | features/crm/components/CustomerFormDrawer.tsx:82 (+3)                       |
| A70  | Vui lòng chọn tỉnh/thành phố.                                         | features/crm/components/CustomerFormDrawer.tsx:89                            |
| A71  | Vui lòng chọn sản phẩm MebiOS.                                        | features/crm/components/CustomerSaasSubscriptionsTab.tsx:64 (+1)             |
| A72  | Vui lòng chọn gói dịch vụ MebiOS.                                     | features/crm/components/CustomerSaasSubscriptionsTab.tsx:68                  |
| A73  | MRR không hợp lệ.                                                     | features/crm/components/CustomerSaasSubscriptionsTab.tsx:73                  |
| A74  | Hoa hồng không hợp lệ.                                                | features/crm/components/CustomerSaasSubscriptionsTab.tsx:79                  |
| A75  | Vui lòng chọn ngày bắt đầu.                                           | features/crm/components/CustomerSaasSubscriptionsTab.tsx:81 (+1)             |
| A76  | Vui lòng nhập giá trị dự kiến hợp lệ.                                 | features/crm/components/LeadConvertDrawer.tsx:37                             |
| A77  | Vui lòng chọn ngày tạo.                                               | features/crm/components/LeadDatesDrawer.tsx:20 (+1)                          |
| A78  | Ngày chuyển sang Cơ hội không được trước ngày tạo.                    | features/crm/components/LeadDatesDrawer.tsx:28                               |
| A79  | Tên tiềm năng tối đa 250 ký tự.                                       | features/crm/components/LeadFormDrawer.tsx:70                                |
| A80  | Vui lòng nhập tên công ty cho khách hàng mới.                         | features/crm/components/LeadFormDrawer.tsx:100                               |
| A81  | Vui lòng nhập tên tiềm năng.                                          | features/crm/components/LeadRenameDrawer.tsx:18                              |
| A82  | Vui lòng nhập giá trị chốt hợp lệ.                                    | features/crm/components/OpportunityCloseDrawer.tsx:65                        |
| A83  | Vui lòng chọn ngày chốt.                                              | features/crm/components/OpportunityCloseDrawer.tsx:66                        |
| A84  | Vui lòng nhập lý do thất bại.                                         | features/crm/components/OpportunityCloseDrawer.tsx:96                        |
| A85  | Vui lòng chọn ngày đóng.                                              | features/crm/components/OpportunityCloseDrawer.tsx:97                        |
| A86  | Ngày chốt không được trước ngày tạo.                                  | features/crm/components/OpportunityDatesDrawer.tsx:30                        |
| A87  | Vui lòng chọn khách hàng CRM.                                         | features/crm/components/OpportunityFormDrawer.tsx:61                         |
| A88  | Số tiền phải từ 0 trở lên.                                            | features/data-entry/schemas/data-entry.schema.ts:30                          |
| A89  | Số tiền không hợp lệ.                                                 | features/data-entry/schemas/data-entry.schema.ts:37 (+2)                     |
| A90  | Vui lòng ghi chú nguồn của Doanh thu khác.                            | features/data-entry/schemas/data-entry.schema.ts:65                          |
| A91  | Giá trị phải là số nguyên từ 0.                                       | features/data-entry/schemas/data-entry.schema.ts:220                         |
| A92  | Nhân viên chính thức vượt Nhân sự hiện hữu.                           | features/data-entry/schemas/data-entry.schema.ts:256                         |
| A93  | Ngày kết thúc không hợp lệ.                                           | features/data-entry/schemas/data-entry.schema.ts:346                         |
| A94  | Ngày gia hạn không hợp lệ.                                            | features/data-entry/schemas/data-entry.schema.ts:351                         |
| A95  | Vui lòng chọn khách hàng.                                             | features/data-entry/schemas/data-entry.schema.ts:359                         |
| A96  | Chọn gói MebiOS hoặc sản phẩm (thuê bao custom).                      | features/data-entry/schemas/data-entry.schema.ts:369 (+1)                    |
| A97  | Vui lòng nhập đường dẫn SharePoint.                                   | features/documents/components/SharePointConfigDrawer.tsx:35                  |
| A98  | Đường dẫn SharePoint không được vượt quá 2000 ký tự.                  | features/documents/components/SharePointConfigDrawer.tsx:36                  |
| A99  | Đường dẫn phải bắt đầu bằng https://                                  | features/documents/components/SharePointConfigDrawer.tsx:37                  |
| A100 | Vui lòng chọn thư mục.                                                | features/documents/schemas/document-library.schema.ts:43                     |
| A101 | Vui lòng nhập tên tài liệu.                                           | features/documents/schemas/document-library.schema.ts:47                     |
| A102 | Tên tài liệu tối đa 255 ký tự.                                        | features/documents/schemas/document-library.schema.ts:48                     |
| A103 | Mô tả tối đa 2000 ký tự.                                              | features/documents/schemas/document-library.schema.ts:49 (+3)                |
| A104 | Vui lòng chọn file tài liệu.                                          | features/documents/schemas/document-library.schema.ts:59                     |
| A105 | Chỉ nhận file {…}.                                                    | features/documents/schemas/document-library.schema.ts:67                     |
| A106 | Vui lòng nhập tên thư mục.                                            | features/documents/schemas/document-library.schema.ts:126                    |
| A107 | Tên thư mục tối đa 255 ký tự.                                         | features/documents/schemas/document-library.schema.ts:127                    |
| A108 | Vui lòng nhập tên lĩnh vực.                                           | features/industries/schemas/industry.schema.ts:11                            |
| A109 | Tên lĩnh vực tối đa 200 ký tự.                                        | features/industries/schemas/industry.schema.ts:12                            |
| A110 | Mô tả tối đa 2.000 ký tự.                                             | features/industries/schemas/industry.schema.ts:17                            |
| A111 | Mô tả chứa ký tự không hợp lệ.                                        | features/industries/schemas/industry.schema.ts:18 (+2)                       |
| A112 | Vui lòng nhập tên đơn vị.                                             | features/org-chart/schemas/org-unit.schema.ts:15                             |
| A113 | Tên đơn vị tối đa 200 ký tự.                                          | features/org-chart/schemas/org-unit.schema.ts:16                             |
| A114 | Tên tiếng Anh tối đa 200 ký tự.                                       | features/org-chart/schemas/org-unit.schema.ts:21                             |
| A115 | Tên tiếng Anh chứa ký tự không hợp lệ.                                | features/org-chart/schemas/org-unit.schema.ts:22                             |
| A116 | Vui lòng nhập họ và tên.                                              | features/partners/schemas/partner-contact.schema.ts:9 (+1)                   |
| A117 | Họ và tên tối đa 200 ký tự.                                           | features/partners/schemas/partner-contact.schema.ts:10 (+1)                  |
| A118 | Chức danh tối đa 100 ký tự.                                           | features/partners/schemas/partner-contact.schema.ts:11                       |
| A119 | Số điện thoại tối đa 32 ký tự.                                        | features/partners/schemas/partner-contact.schema.ts:12 (+1)                  |
| A120 | Ghi chú tối đa 500 ký tự.                                             | features/partners/schemas/partner-contact.schema.ts:18                       |
| A121 | Vui lòng chọn vai trò của đối tác.                                    | features/partners/schemas/partner-links.schema.ts:9                          |
| A122 | Vai trò tối đa 50 ký tự.                                              | features/partners/schemas/partner-links.schema.ts:10                         |
| A123 | Đối tác này đã được gắn với vai trò này.                              | features/partners/schemas/partner-links.schema.ts:25                         |
| A124 | Vui lòng nhập tên đối tác.                                            | features/partners/schemas/partner.schema.ts:10                               |
| A125 | Tên đối tác tối đa 200 ký tự.                                         | features/partners/schemas/partner.schema.ts:11                               |
| A126 | Vui lòng chọn loại đối tác.                                           | features/partners/schemas/partner.schema.ts:15                               |
| A127 | Loại đối tác tối đa 50 ký tự.                                         | features/partners/schemas/partner.schema.ts:16                               |
| A128 | Vui lòng chọn trạng thái.                                             | features/partners/schemas/partner.schema.ts:20                               |
| A129 | Trạng thái tối đa 50 ký tự.                                           | features/partners/schemas/partner.schema.ts:21 (+1)                          |
| A130 | Email chưa đúng định dạng.                                            | features/partners/schemas/partner.schema.ts:27                               |
| A131 | Địa chỉ tối đa 500 ký tự.                                             | features/partners/schemas/partner.schema.ts:29                               |
| A132 | Vui lòng nhập tên sản phẩm.                                           | features/products/schemas/product.schema.ts:29                               |
| A133 | Tên sản phẩm tối đa 200 ký tự.                                        | features/products/schemas/product.schema.ts:30                               |
| A134 | Vui lòng chọn trạng thái sản phẩm.                                    | features/products/schemas/product.schema.ts:34                               |
| A135 | Mô hình định giá tối đa 100 ký tự.                                    | features/products/schemas/product.schema.ts:36                               |
| A136 | ID người phụ trách phải là số nguyên dương.                           | features/products/schemas/product.schema.ts:40                               |
| A137 | Đường dẫn Demo tối đa 2.048 ký tự.                                    | features/products/schemas/product.schema.ts:44                               |
| A138 | Đường dẫn Demo phải là URL hợp lệ bắt đầu bằng http:// hoặc https://. | features/products/schemas/product.schema.ts:47                               |
| A139 | Mô tả sản phẩm tối đa 2.000 ký tự.                                    | features/products/schemas/product.schema.ts:49                               |
| A140 | Lĩnh vực bị chọn trùng.                                               | features/products/schemas/product.schema.ts:52                               |
| A141 | Đối tác bị chọn trùng.                                                | features/products/schemas/product.schema.ts:55                               |
| A142 | Tên tài liệu tối đa 200 ký tự.                                        | features/projects/components/ProjectDocumentsTab.tsx:50                      |
| A143 | Ghi chú tối đa 2000 ký tự.                                            | features/projects/components/ProjectDocumentsTab.tsx:53 (+2)                 |
| A144 | Vui lòng nhập lý do điều chỉnh trạng thái.                            | features/projects/components/ProjectStatusReasonDrawer.tsx:16                |
| A145 | Không được âm.                                                        | features/projects/schemas/project.schema.ts:38 (+1)                          |
| A146 | Tối đa 17 chữ số phần nguyên và 2 chữ số thập phân.                   | features/projects/schemas/project.schema.ts:39                               |
| A147 | Nhập số lượng.                                                        | features/projects/schemas/project.schema.ts:47                               |
| A148 | Số nhân sự phải là số nguyên.                                         | features/projects/schemas/project.schema.ts:48 (+1)                          |
| A149 | Số nhân sự không được âm.                                             | features/projects/schemas/project.schema.ts:49 (+1)                          |
| A150 | Tên dự án tối thiểu 3 ký tự.                                          | features/projects/schemas/project.schema.ts:83                               |
| A151 | Tên dự án tối đa 200 ký tự.                                           | features/projects/schemas/project.schema.ts:84                               |
| A152 | Danh sách người liên hệ không được trùng lặp.                         | features/projects/schemas/project.schema.ts:94                               |
| A153 | Kiến trúc tối đa 100 ký tự.                                           | features/projects/schemas/project.schema.ts:99                               |
| A154 | Công nghệ tối đa 1000 ký tự.                                          | features/projects/schemas/project.schema.ts:100                              |
| A155 | Mục tiêu tối đa 2000 ký tự.                                           | features/projects/schemas/project.schema.ts:101                              |
| A156 | Giá trị mang lại tối đa 2000 ký tự.                                   | features/projects/schemas/project.schema.ts:102                              |
| A157 | Man-month không được âm.                                              | features/projects/schemas/project.schema.ts:104                              |
| A158 | Vui lòng chọn phương thức tiến độ.                                    | features/projects/schemas/project.schema.ts:122                              |
| A159 | Phương thức tiến độ tối đa 50 ký tự.                                  | features/projects/schemas/project.schema.ts:123                              |
| A160 | Số ngày cảnh báo phải là số nguyên.                                   | features/projects/schemas/project.schema.ts:126                              |
| A161 | Vui lòng chọn trạng thái dự án.                                       | features/projects/schemas/project.schema.ts:129                              |
| A162 | Lý do tối đa 2000 ký tự.                                              | features/projects/schemas/project.schema.ts:131                              |
| A163 | Vui lòng chọn khách hàng cho dự án trước khi gắn người liên hệ.       | features/projects/schemas/project.schema.ts:134                              |
| A164 | Ngày kết thúc dự kiến phải lớn hơn hoặc bằng ngày khởi động.          | features/projects/schemas/project.schema.ts:140                              |
| A165 | Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động.        | features/projects/schemas/project.schema.ts:150                              |
| A166 | Nhập ngày khởi động để hệ thống ghi hoa hồng vào đúng tháng.          | features/projects/schemas/project.schema.ts:155                              |
| A167 | Vui lòng nhập số tiền.                                                | features/projects/schemas/project.schema.ts:400                              |
| A168 | Vui lòng nhập số hợp đồng.                                            | features/projects/schemas/project.schema.ts:421                              |
| A169 | Số hợp đồng tối đa 100 ký tự.                                         | features/projects/schemas/project.schema.ts:422                              |
| A170 | Vui lòng nhập tên hợp đồng.                                           | features/projects/schemas/project.schema.ts:426                              |
| A171 | Tên hợp đồng tối đa 200 ký tự.                                        | features/projects/schemas/project.schema.ts:427                              |
| A172 | Mã tiền tệ gồm 3 chữ cái.                                             | features/projects/schemas/project.schema.ts:435 (+1)                         |
| A173 | Vui lòng chọn trạng thái hợp đồng.                                    | features/projects/schemas/project.schema.ts:437                              |
| A174 | Điều khoản thanh toán tối đa 2000 ký tự.                              | features/projects/schemas/project.schema.ts:441                              |
| A175 | Ngày ký bắt buộc với trạng thái này.                                  | features/projects/schemas/project.schema.ts:456                              |
| A176 | Ngày hiệu lực bắt buộc khi hợp đồng đang hiệu lực.                    | features/projects/schemas/project.schema.ts:463                              |
| A177 | Ngày hiệu lực phải từ ngày ký trở đi.                                 | features/projects/schemas/project.schema.ts:470                              |
| A178 | Ngày hết hạn phải từ ngày hiệu lực hoặc ngày ký trở đi.               | features/projects/schemas/project.schema.ts:478                              |
| A179 | Vui lòng nhập tên giai đoạn.                                          | features/projects/schemas/project.schema.ts:561                              |
| A180 | Tên giai đoạn tối đa 200 ký tự.                                       | features/projects/schemas/project.schema.ts:562                              |
| A181 | Vui lòng chọn trạng thái giai đoạn.                                   | features/projects/schemas/project.schema.ts:563                              |
| A182 | Ngày nghiệm thu không được sau hôm nay.                               | features/projects/schemas/project.schema.ts:587                              |
| A183 | Ngày nhận tiền không được sau hôm nay.                                | features/projects/schemas/project.schema.ts:594                              |
| A184 | Ngày kết thúc phải từ ngày bắt đầu trở đi.                            | features/projects/schemas/project.schema.ts:606                              |
| A185 | Tối thiểu 0%.                                                         | features/projects/schemas/project.schema.ts:734                              |
| A186 | Tối đa 100%.                                                          | features/projects/schemas/project.schema.ts:735                              |
| A187 | Tối đa 2 chữ số thập phân.                                            | features/projects/schemas/project.schema.ts:737                              |
| A188 | Nhập từ 0 đến 100, tối đa 2 chữ số thập phân.                         | features/projects/schemas/project.schema.ts:741                              |
| A189 | Vui lòng chọn trạng thái tiến độ.                                     | features/projects/schemas/project.schema.ts:743                              |
| A190 | Tóm tắt tối đa 4000 ký tự.                                            | features/projects/schemas/project.schema.ts:744                              |
| A191 | Vướng mắc tối đa 4000 ký tự.                                          | features/projects/schemas/project.schema.ts:745                              |
| A192 | Vui lòng nhập tên vai trò.                                            | features/resource-roles/schemas/resource-role.schema.ts:13                   |
| A193 | Tên vai trò tối đa 200 ký tự.                                         | features/resource-roles/schemas/resource-role.schema.ts:14                   |
| A194 | Vui lòng nhập chi phí mặc định.                                       | features/resource-roles/schemas/resource-role.schema.ts:19                   |
| A195 | Chi phí không được âm.                                                | features/resource-roles/schemas/resource-role.schema.ts:20                   |
| A196 | Chi phí vượt giới hạn cho phép.                                       | features/resource-roles/schemas/resource-role.schema.ts:21                   |
| A197 | Mô tả tối đa 500 ký tự.                                               | features/resource-roles/schemas/resource-role.schema.ts:23 (+1)              |
| A198 | Thứ tự phải là số nguyên.                                             | features/resource-roles/schemas/resource-role.schema.ts:25 (+1)              |
| A199 | Thứ tự không được âm.                                                 | features/resource-roles/schemas/resource-role.schema.ts:27                   |
| A200 | Vui lòng nhập tên tiếng Việt.                                         | features/roles/schemas/role.schema.ts:11                                     |
| A201 | Tên tiếng Việt tối đa 64 ký tự.                                       | features/roles/schemas/role.schema.ts:12                                     |
| A202 | Vui lòng nhập tên tiếng Anh.                                          | features/roles/schemas/role.schema.ts:17                                     |
| A203 | Tên tiếng Anh tối đa 64 ký tự.                                        | features/roles/schemas/role.schema.ts:18                                     |
| A204 | Mô tả tối đa 255 ký tự.                                               | features/roles/schemas/role.schema.ts:23                                     |
| A205 | Vui lòng nhập tên gói.                                                | features/saas-categories/schemas/saas-category.schema.ts:26                  |
| A206 | Tên gói tối đa 200 ký tự.                                             | features/saas-categories/schemas/saas-category.schema.ts:27                  |
| A207 | Giá phải từ 0 trở lên.                                                | features/saas-categories/schemas/saas-category.schema.ts:37                  |
| A208 | Số điện thoại phải là di động Việt Nam hợp lệ.                        | features/users/schemas/user.schema.ts:14                                     |
| A209 | Vui lòng nhập tên.                                                    | features/users/schemas/user.schema.ts:21                                     |
| A210 | Tên tối đa 64 ký tự.                                                  | features/users/schemas/user.schema.ts:22                                     |
| A211 | Họ tối đa 64 ký tự.                                                   | features/users/schemas/user.schema.ts:27                                     |
| A212 | Họ chứa ký tự không hợp lệ.                                           | features/users/schemas/user.schema.ts:28                                     |
| A213 | Vui lòng chọn đúng một vai trò.                                       | features/users/schemas/user.schema.ts:30                                     |
| A214 | Vui lòng nhập email.                                                  | features/users/schemas/user.schema.ts:39                                     |
| A215 | Mật khẩu tối thiểu 8 ký tự.                                           | features/users/schemas/user.schema.ts:44                                     |
| A216 | Cần chữ hoa, chữ thường, số, ký tự đặc biệt; không chứa khoảng trắng. | features/users/schemas/user.schema.ts:48                                     |
| A217 | Vui lòng xác nhận mật khẩu.                                           | features/users/schemas/user.schema.ts:50                                     |
| A218 | Mật khẩu xác nhận không khớp.                                         | features/users/schemas/user.schema.ts:54                                     |

## B. Thông báo toast / thông báo lỗi từ BFF và client — Nên dịch

| Mã   | Text                                                                                                   | Vị trí                                                      |
| ---- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| B1   | Đã thêm danh mục hồ sơ kế toán.                                                                        | app/api/accounting-document-categories/route.ts:33          |
| B2   | Đã cập nhật danh mục hồ sơ kế toán.                                                                    | app/api/accounting-document-categories/[id]/route.ts:17     |
| B3   | Đã xoá danh mục hồ sơ kế toán.                                                                         | app/api/accounting-document-categories/[id]/route.ts:27     |
| B4   | Đã thêm hồ sơ kế toán.                                                                                 | app/api/accounting-documents/route.ts:43                    |
| B5   | Đã cập nhật hồ sơ kế toán.                                                                             | app/api/accounting-documents/[id]/route.ts:18               |
| B6   | Đã xoá hồ sơ kế toán.                                                                                  | app/api/accounting-documents/[id]/route.ts:28               |
| B7   | Vui lòng nhập email.                                                                                   | app/api/auth/change-password/route.ts:42                    |
| B8   | Vui lòng nhập mật khẩu hiện tại.                                                                       | app/api/auth/change-password/route.ts:48                    |
| B9   | Vui lòng nhập mật khẩu mới.                                                                            | app/api/auth/change-password/route.ts:56                    |
| B10  | Mật khẩu nhập lại không khớp.                                                                          | app/api/auth/change-password/route.ts:64                    |
| B11  | Mật khẩu mới phải khác mật khẩu hiện tại.                                                              | app/api/auth/change-password/route.ts:72                    |
| B12  | Vui lòng kiểm tra lại thông tin.                                                                       | app/api/auth/change-password/route.ts:82                    |
| B13  | Đổi mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.                                         | app/api/auth/change-password/route.ts:114                   |
| B14  | Email hoặc mật khẩu chưa chính xác. Vui lòng kiểm tra lại.                                             | app/api/auth/_backend-auth.ts:222                           |
| B15  | Phiên đăng nhập không hợp lệ hoặc đã hết hạn.                                                          | app/api/auth/_backend-auth.ts:225                           |
| B16  | Tài khoản của bạn bị từ chối truy cập hoặc chưa được cấp quyền.                                        | app/api/auth/_backend-auth.ts:228                           |
| B17  | Bạn đã đăng nhập quá số lượt cho phép (tối đa 5 lượt/phút). Vui lòng thử lại sau ít phút.              | app/api/auth/_backend-auth.ts:231                           |
| B18  | Không thể kết nối đến máy chủ xác thực BOD. Vui lòng thử lại sau.                                      | app/api/auth/_backend-auth.ts:233                           |
| B19  | Nhóm chi phí này đã tồn tại.                                                                           | app/api/company-expense-categories/route.ts:33              |
| B20  | Đã thêm nhóm chi phí.                                                                                  | app/api/company-expense-categories/route.ts:34              |
| B21  | Đã cập nhật nhóm chi phí.                                                                              | app/api/company-expense-categories/[id]/route.ts:25         |
| B22  | Đã xoá nhóm chi phí.                                                                                   | app/api/company-expense-categories/[id]/route.ts:35         |
| B23  | Nhóm chi phí này đã có trong kỳ đã chọn.                                                               | app/api/company-expenses/route.ts:63 (+1)                   |
| B24  | Đã thêm khoản chi phí.                                                                                 | app/api/company-expenses/route.ts:64                        |
| B25  | Đã cập nhật khoản chi phí.                                                                             | app/api/company-expenses/[id]/route.ts:28                   |
| B26  | Đã xoá khoản chi phí.                                                                                  | app/api/company-expenses/[id]/route.ts:38                   |
| B27  | Đã cập nhật logo khách hàng.                                                                           | app/api/crm/customers/[id]/logo/route.ts:25                 |
| B28  | Đã xoá logo khách hàng.                                                                                | app/api/crm/customers/[id]/logo/route.ts:35                 |
| B29  | Đã thêm thư mục.                                                                                       | app/api/document-folders/route.ts:13                        |
| B30  | Đã cập nhật thư mục.                                                                                   | app/api/document-folders/[id]/route.ts:17                   |
| B31  | Đã xoá thư mục.                                                                                        | app/api/document-folders/[id]/route.ts:28                   |
| B32  | Đã thêm tài liệu.                                                                                      | app/api/documents/route.ts:44                               |
| B33  | Đã cập nhật tài liệu.                                                                                  | app/api/documents/[id]/route.ts:17                          |
| B34  | Đã xoá tài liệu.                                                                                       | app/api/documents/[id]/route.ts:28                          |
| B35  | Lĩnh vực này đã tồn tại (kể cả lĩnh vực đã xoá).                                                       | app/api/industries/route.ts:23 (+1)                         |
| B36  | Đã thêm lĩnh vực.                                                                                      | app/api/industries/route.ts:24                              |
| B37  | Đã cập nhật lĩnh vực.                                                                                  | app/api/industries/[id]/route.ts:29                         |
| B38  | Đã xoá lĩnh vực khỏi danh mục.                                                                         | app/api/industries/[id]/route.ts:39                         |
| B39  | Không tìm thấy sản phẩm.                                                                               | app/api/mock/ai-usage/budgets/[productId]/route.ts:39 (+1)  |
| B40  | Ngân sách tháng phải lớn hơn 0 và tối đa 1.000.000 USD.                                                | app/api/mock/ai-usage/budgets/[productId]/route.ts:47       |
| B41  | Hành động khi vượt ngân sách không hợp lệ.                                                             | app/api/mock/ai-usage/budgets/[productId]/route.ts:52       |
| B42  | Thiếu họ tên hoặc chức danh.                                                                           | app/api/mock/settings/org-chart/bod/route.ts:10             |
| B43  | Thành viên không còn tồn tại.                                                                          | app/api/mock/settings/org-chart/bod/[id]/route.ts:12        |
| B44  | Thiếu khách hàng hoặc tên đề xuất.                                                                     | app/api/mock/settings/workflows/route.ts:16                 |
| B45  | Quy trình không còn tồn tại.                                                                           | app/api/mock/settings/workflows/[id]/route.ts:12            |
| B46  | Tháng phải từ 1 đến 12.                                                                                | app/api/monthly-metrics/revenue-cost-totals/route.ts:50     |
| B47  | Đã lưu số tổng.                                                                                        | app/api/monthly-metrics/revenue-cost-totals/route.ts:78     |
| B48  | Dữ liệu chưa hợp lệ. Vui lòng kiểm tra lại.                                                            | app/api/monthly-metrics/_helpers.ts:18                      |
| B49  | Không tìm thấy bản ghi.                                                                                | app/api/monthly-metrics/_helpers.ts:25                      |
| B50  | Định dạng tháng phải là YYYY-MM.                                                                       | app/api/monthly-metrics/_helpers.ts:29                      |
| B51  | Giá trị phải là số lớn hơn hoặc bằng 0.                                                                | app/api/monthly-metrics/_helpers.ts:38                      |
| B52  | Giá trị phải nằm trong khoảng {…} đến {…}.                                                             | app/api/monthly-metrics/_helpers.ts:53                      |
| B53  | Mã đơn vị đã tồn tại.                                                                                  | app/api/org-chart/units/route.ts:33                         |
| B54  | Đã tạo đơn vị tổ chức.                                                                                 | app/api/org-chart/units/route.ts:34                         |
| B55  | Đã cập nhật đơn vị tổ chức.                                                                            | app/api/org-chart/units/[id]/route.ts:27                    |
| B56  | Không thể xoá đơn vị còn đơn vị con. Hãy chuyển hoặc xoá đơn vị con trước.                             | app/api/org-chart/units/[id]/route.ts:37                    |
| B57  | Đã xoá đơn vị tổ chức.                                                                                 | app/api/org-chart/units/[id]/route.ts:38                    |
| B58  | Khởi tạo đối tác thành công!                                                                           | app/api/partners/route.ts:87                                |
| B59  | Cập nhật đối tác thành công!                                                                           | app/api/partners/[id]/route.ts:47                           |
| B60  | Đã xoá đối tác khỏi danh mục.                                                                          | app/api/partners/[id]/route.ts:57                           |
| B61  | Khởi tạo sản phẩm thành công!                                                                          | app/api/products/route.ts:64                                |
| B62  | Đã cập nhật logo sản phẩm.                                                                             | app/api/products/[id]/logo/route.ts:26                      |
| B63  | Đã xoá logo sản phẩm.                                                                                  | app/api/products/[id]/logo/route.ts:36                      |
| B64  | Đã cập nhật đối tác liên kết.                                                                          | app/api/products/[id]/partners/route.ts:27 (+1)             |
| B65  | Cập nhật sản phẩm thành công!                                                                          | app/api/products/[id]/route.ts:34                           |
| B66  | Đã xoá sản phẩm khỏi danh mục.                                                                         | app/api/products/[id]/route.ts:44                           |
| B67  | Khởi tạo dự án thành công!                                                                             | app/api/projects/route.ts:25                                |
| B68  | Đã lưu hợp đồng dự án.                                                                                 | app/api/projects/[id]/contract/route.ts:27                  |
| B69  | Đã cập nhật logo dự án.                                                                                | app/api/projects/[id]/logo/route.ts:25                      |
| B70  | Đã xoá logo dự án.                                                                                     | app/api/projects/[id]/logo/route.ts:35                      |
| B71  | Đã thêm giai đoạn dự án.                                                                               | app/api/projects/[id]/phases/route.ts:28                    |
| B72  | Đã ghi nhận bản chụp tài chính giai đoạn.                                                              | app/api/projects/[id]/phases/[phaseId]/finances/route.ts:30 |
| B73  | Đã cập nhật giai đoạn dự án.                                                                           | app/api/projects/[id]/phases/[phaseId]/route.ts:28          |
| B74  | Đã xoá giai đoạn dự án.                                                                                | app/api/projects/[id]/phases/[phaseId]/route.ts:38          |
| B75  | Đã ghi nhận báo cáo tiến độ.                                                                           | app/api/projects/[id]/progress-reports/route.ts:33          |
| B76  | Cập nhật thông tin dự án thành công!                                                                   | app/api/projects/[id]/route.ts:28                           |
| B77  | Đã xoá dự án khỏi danh mục.                                                                            | app/api/projects/[id]/route.ts:38                           |
| B78  | Cập nhật trạng thái dự án thành công!                                                                  | app/api/projects/[id]/status/route.ts:17                    |
| B79  | Vai trò này đã tồn tại (kể cả vai trò đã xoá).                                                         | app/api/resource-roles/route.ts:32 (+1)                     |
| B80  | Đã thêm vai trò nhân sự.                                                                               | app/api/resource-roles/route.ts:33                          |
| B81  | Đã cập nhật vai trò nhân sự.                                                                           | app/api/resource-roles/[id]/route.ts:29                     |
| B82  | Vai trò đang được gán cho dự án nên không thể xoá. Hãy chọn “Ngừng sử dụng” để ẩn khỏi dự án mới.      | app/api/resource-roles/[id]/route.ts:41                     |
| B83  | Đã xoá vai trò nhân sự.                                                                                | app/api/resource-roles/[id]/route.ts:42                     |
| B84  | Đã tạo vai trò.                                                                                        | app/api/roles/route.ts:47                                   |
| B85  | Đã cập nhật vai trò.                                                                                   | app/api/roles/[id]/route.ts:27                              |
| B86  | Đã xoá vai trò.                                                                                        | app/api/roles/[id]/route.ts:37                              |
| B87  | Đã thêm danh mục thẻ MebiOS.                                                                           | app/api/saas-categories/route.ts:34                         |
| B88  | Đã cập nhật danh mục thẻ MebiOS.                                                                       | app/api/saas-categories/[id]/route.ts:27                    |
| B89  | Đã xoá danh mục thẻ MebiOS.                                                                            | app/api/saas-categories/[id]/route.ts:37                    |
| B90  | Đã tạo tài khoản.                                                                                      | app/api/users/route.ts:94                                   |
| B91  | Đã cập nhật ảnh đại diện.                                                                              | app/api/users/[id]/avatar/route.ts:22                       |
| B92  | Đã xoá ảnh đại diện.                                                                                   | app/api/users/[id]/avatar/route.ts:32                       |
| B93  | Đã cập nhật tài khoản.                                                                                 | app/api/users/[id]/route.ts:88                              |
| B94  | Đã xoá tài khoản.                                                                                      | app/api/users/[id]/route.ts:98                              |
| B95  | Không thể kết nối máy chủ xác thực. Vui lòng thử lại.                                                  | app/_components/AuthSyncWatcher.tsx:62 (+1)                 |
| B96  | Đã chốt thắng nhưng chưa nhận được mã dự án/khách hàng. Vui lòng kiểm tra dự án trước khi gắn liên hệ. | features/crm/utils/close-won-contacts.ts:36                 |
| B97  | Không thể lưu người liên hệ.                                                                           | features/crm/utils/contact-draft-save.ts:9                  |
| B98  | Khách hàng của dự án đã thay đổi. Vui lòng kiểm tra lại trong dự án.                                   | features/projects/services/project-contacts.service.ts:13   |
| B99  | Thao tác không áp dụng cho loại chứng từ này.                                                          | features/projects/services/project-dossier.service.ts:226   |
| B100 | Bạn không có quyền thực hiện thao tác này.                                                             | shared/api/handle-api.ts:75                                 |
| B101 | Lỗi máy chủ ({…})                                                                                      | shared/api/handle-api.ts:83 (+2)                            |
| B102 | Thành công                                                                                             | shared/api/handle-api.ts:104                                |
| B103 | Vui lòng kiểm tra lại thông tin trên biểu mẫu.                                                         | shared/api/handle-api.ts:213                                |
| B104 | Đã xảy ra lỗi khi gửi biểu mẫu.                                                                        | shared/hooks/use-form-action.ts:68                          |
| B105 | Vui lòng kiểm tra lại các trường thông tin chưa hợp lệ.                                                | shared/hooks/use-form-action.ts:84                          |
| B106 | Hoa hồng không được vượt 100% giá trị hợp đồng.                                                        | shared/utils/commission.utils.ts:12                         |

## C. Chữ hiển thị trên giao diện (nhãn, placeholder, trang 404…) — Nên dịch

| Mã  | Text                                                                                    | Vị trí                                                                        |
| --- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| C1  | Không tìm thấy trang yêu cầu                                                            | app/not-found.tsx:10                                                          |
| C2  | Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển trong hệ thống Mebisoft OS. | app/not-found.tsx:12                                                          |
| C3  | Về trang Tổng quan                                                                      | app/not-found.tsx:15                                                          |
| C4  | Open menu                                                                               | app/_components/MobileTopbar.tsx:28                                           |
| C5  | Account menu                                                                            | app/_components/UserMenu.tsx:74                                               |
| C6  | Báo cáo kiểm toán                                                                       | features/accounting-documents/components/AccountingCategoryFormDrawer.tsx:28  |
| C7  | Hồ sơ ngân hàng                                                                         | features/accounting-documents/components/AccountingCategoryFormDrawer.tsx:28  |
| C8  | Hoá đơn đầu vào                                                                         | features/accounting-documents/components/AccountingCategoryFormDrawer.tsx:28  |
| C9  | Báo cáo quý 1/{…}                                                                       | features/accounting-documents/components/AccountingDocumentFormDrawer.tsx:136 |
| C10 | Báo cáo tài chính Quý 4/{…}                                                             | features/accounting-documents/components/AccountingDocumentFormDrawer.tsx:137 |
| C11 | VD: Nền tảng MebiCRM Đa Ngành                                                           | features/projects/components/form/ProjectGeneralSection.tsx:186               |
| C12 | Chưa có hồ sơ                                                                           | features/projects/components/ProjectRecordDocuments.tsx:40                    |
| C13 | Chưa có tài liệu thuộc nhóm này.                                                        | features/projects/components/ProjectRecordDocuments.tsx:40                    |
| C14 | /tháng                                                                                  | features/saas-categories/components/SaasCategoryCardList.tsx:87               |
| C15 | Gói {…} dành cho khách hàng MebiOS.                                                     | features/saas-categories/components/SaasCategoryFormDrawer.tsx:218            |
| C16 | Tất cả                                                                                  | shared/components/data-display/FilterSelect.tsx:34                            |
| C17 | Chọn giá trị                                                                            | shared/components/form/SelectField.tsx:257                                    |
| C18 | Xoá {…}                                                                                 | shared/components/form/TagsField.tsx:84                                       |

## D. Nhãn "Đang tải…" của skeleton (chủ yếu cho trình đọc màn hình) — Nên dịch

| Mã  | Text                                  | Vị trí                                                                                   |
| --- | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| D1  | Đang tải hồ sơ kế toán...             | features/accounting-documents/components/skeletons/AccountingDocumentListSkeleton.tsx:13 |
| D2  | Đang tải danh mục hồ sơ...            | features/accounting-documents/components/skeletons/AccountingDocumentListSkeleton.tsx:39 |
| D3  | Đang tải nhật ký hệ thống...          | features/audit-logs/components/skeletons/AuditLogListSkeleton.tsx:48                     |
| D4  | Đang tải cơ cấu chi phí...            | features/company-expenses/components/skeletons/CompanyExpenseSkeleton.tsx:46             |
| D5  | Đang tải chi phí theo tháng...        | features/company-expenses/components/skeletons/CompanyExpenseSkeleton.tsx:53             |
| D6  | Đang tải lưới chi phí theo năm...     | features/company-expenses/components/skeletons/CompanyExpenseSkeleton.tsx:60             |
| D7  | Đang tải danh mục chi phí...          | features/company-expenses/components/skeletons/CompanyExpenseSkeleton.tsx:68             |
| D8  | Đang tải chi phí doanh nghiệp...      | features/company-expenses/components/skeletons/CompanyExpenseSkeleton.tsx:100            |
| D9  | Đang tải gói MebiOS của khách hàng... | features/crm/components/CustomerSaasSubscriptionsTab.tsx:513                             |
| D10 | Đang tải danh sách chốt thắng...      | features/crm/components/skeletons/CrmClosedWonListSkeleton.tsx:10                        |
| D11 | Đang tải hồ sơ khách hàng...          | features/crm/components/skeletons/CrmCustomer360Skeleton.tsx:12                          |
| D12 | Đang tải danh sách khách hàng...      | features/crm/components/skeletons/CrmCustomerListSkeleton.tsx:64 (+1)                    |
| D13 | Đang tải biểu đồ xu hướng...          | features/crm/components/skeletons/CrmFunnelSkeleton.tsx:91                               |
| D14 | Đang tải cơ cấu trạng thái...         | features/crm/components/skeletons/CrmFunnelSkeleton.tsx:98                               |
| D15 | Đang tải tiềm năng ưu tiên...         | features/crm/components/skeletons/CrmFunnelSkeleton.tsx:105                              |
| D16 | Đang tải tổng quan khách hàng...      | features/crm/components/skeletons/CrmFunnelSkeleton.tsx:112                              |
| D17 | Đang tải chi tiết tiềm năng...        | features/crm/components/skeletons/CrmLeadDetailSkeleton.tsx:20                           |
| D18 | Đang tải danh sách tiềm năng...       | features/crm/components/skeletons/CrmLeadListSkeleton.tsx:56 (+1)                        |
| D19 | Đang tải chi tiết cơ hội...           | features/crm/components/skeletons/CrmOpportunityDetailSkeleton.tsx:15                    |
| D20 | Đang tải bảng cơ hội...               | features/crm/components/skeletons/CrmPipelineSkeleton.tsx:58 (+1)                        |
| D21 | Đang tải danh sách cơ hội...          | features/crm/components/skeletons/CrmPipelineSkeleton.tsx:65                             |
| D22 | Đang tải tổng quan điều hành...       | features/dashboard/components/skeletons/ExecutiveDashboardSkeleton.tsx:15                |
| D23 | Đang tải tổng quan kinh doanh...      | features/dashboard/components/skeletons/GeneralDashboardSkeleton.tsx:14                  |
| D24 | Đang tải tổng quan nhân sự...         | features/dashboard/components/skeletons/HrDashboardSkeleton.tsx:32                       |
| D25 | Đang tải số liệu tài chính...         | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:67                        |
| D26 | Đang tải số liệu kế toán...           | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:74                        |
| D27 | Đang tải số liệu nhân sự...           | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:92                        |
| D28 | Đang tải kỳ phải thu và thực thu...   | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:112                       |
| D29 | Đang tải danh sách...                 | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:165                       |
| D30 | Đang tải tổng doanh thu...            | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:210                       |
| D31 | Đang tải màn nhập số liệu...          | features/data-entry/components/skeletons/DataEntrySkeleton.tsx:229                       |
| D32 | Đang tải cấu hình tỉnh hiển thị...    | features/digital-transform-revenue/components/skeletons/DxProvinceConfigSkeleton.tsx:14  |
| D33 | Đang tải lịch sử trò chuyện...        | features/documents/components/skeletons/AiChatSkeleton.tsx:35                            |
| D34 | Đang tải trò chuyện AI...             | features/documents/components/skeletons/AiChatSkeleton.tsx:43                            |
| D35 | Đang tải tài liệu...                  | features/documents/components/skeletons/DocumentManagementSkeleton.tsx:13                |
| D36 | Đang tải thư viện tài liệu...         | features/documents/components/skeletons/DocumentsOverviewSkeleton.tsx:44                 |
| D37 | Đang tải danh sách lĩnh vực...        | features/industries/components/skeletons/IndustryListSkeleton.tsx:11                     |
| D38 | Đang tải danh sách đơn vị...          | features/org-chart/components/skeletons/OrgChartSkeleton.tsx:35                          |
| D39 | Đang tải sơ đồ tổ chức...             | features/org-chart/components/skeletons/OrgChartSkeleton.tsx:42                          |
| D40 | Đang tải chi tiết đối tác...          | features/partners/components/skeletons/PartnerDetailSkeleton.tsx:29                      |
| D41 | Đang tải danh sách đối tác...         | features/partners/components/skeletons/PartnerListSkeleton.tsx:56 (+1)                   |
| D42 | Đang tải thông tin sản phẩm...        | features/products/components/skeletons/ProductFormSkeleton.tsx:30                        |
| D43 | Đang tải phân tích sản phẩm...        | features/products/components/skeletons/ProductListSkeleton.tsx:8                         |
| D44 | Đang tải chi tiết dự án...            | features/project-base/components/skeletons/ProjectDetailSkeleton.tsx:51                  |
| D45 | Đang tải tổng quan dự án...           | features/project-base/components/skeletons/ProjectPortfolioSkeleton.tsx:67               |
| D46 | Đang tải thông tin dự án...           | features/projects/components/skeletons/ProjectDetailSkeleton.tsx:100                     |
| D47 | Đang tải biểu mẫu dự án...            | features/projects/components/skeletons/ProjectDetailSkeleton.tsx:142                     |
| D48 | Đang tải danh sách dự án...           | features/projects/components/skeletons/ProjectListSkeleton.tsx:5                         |
| D49 | Đang tải bảng Kanban dự án...         | features/projects/components/skeletons/ProjectListSkeleton.tsx:66                        |
| D50 | Đang tải vai trò nhân sự...           | features/resource-roles/components/skeletons/ResourceRoleListSkeleton.tsx:11             |
| D51 | Đang tải thông tin vai trò...         | features/roles/components/skeletons/RoleFormSkeleton.tsx:26                              |
| D52 | Đang tải danh sách vai trò...         | features/roles/components/skeletons/RoleListSkeleton.tsx:11                              |
| D53 | Đang tải chi tiết sản phẩm MebiOS...  | features/saas/components/skeletons/SaasDetailSkeleton.tsx:41                             |
| D54 | Đang tải tổng quan MebiOS...          | features/saas/components/skeletons/SaasPortfolioSkeleton.tsx:37                          |
| D55 | Đang tải danh sách gói MebiOS...      | features/saas-categories/components/skeletons/SaasCategoryListSkeleton.tsx:6             |
| D56 | Đang tải hướng dẫn sử dụng...         | features/user-guide/components/skeletons/UserGuideSkeleton.tsx:26                        |
| D57 | Đang tải thông tin người dùng...      | features/users/components/skeletons/UserFormSkeleton.tsx:26                              |
| D58 | Đang tải danh sách người dùng...      | features/users/components/skeletons/UserListSkeleton.tsx:11                              |
| D59 | Đang tải dữ liệu báo cáo điều hành... | shared/components/feedback/DashboardSkeleton.tsx:7                                       |
| D60 | Đang tải dữ liệu...                   | shared/components/feedback/SkeletonBlocks.tsx:14                                         |
| D61 | Đang tải dữ liệu danh sách...         | shared/components/feedback/Skeletons.tsx:12                                              |
| D62 | Đang tải bảng Kanban...               | shared/components/feedback/Skeletons.tsx:69                                              |
| D63 | Đang tải danh sách thẻ...             | shared/components/feedback/Skeletons.tsx:122                                             |
| D64 | Đang tải thông tin chi tiết...        | shared/components/feedback/Skeletons.tsx:165                                             |
| D65 | Đang tải thông báo...                 | shared/components/feedback/Skeletons.tsx:217                                             |

## F. Tiêu đề tab trình duyệt, nhãn biểu đồ do BFF trả về — Nên dịch

| Mã  | Text                                                                                                                          | Vị trí                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| F1  | T{…}                                                                                                                          | app/api/_bff/hr-overview.ts:116 (+1)                |
| F2  | Dự án triển khai                                                                                                              | app/api/_mock-db/overview/entry-rollup.ts:1019 (+1) |
| F3  | MebiOS                                                                                                                        | app/api/_mock-db/overview/entry-rollup.ts:1025 (+1) |
| F4  | Dịch vụ khác                                                                                                                  | app/api/_mock-db/overview/entry-rollup.ts:1031 (+1) |
| F5  | Nhân sự                                                                                                                       | app/api/_mock-db/overview/executive.mock.ts:64      |
| F6  | Hạ tầng & Cloud                                                                                                               | app/api/_mock-db/overview/executive.mock.ts:65      |
| F7  | Thiết bị & IoT                                                                                                                | app/api/_mock-db/overview/executive.mock.ts:66      |
| F8  | Vận hành                                                                                                                      | app/api/_mock-db/overview/executive.mock.ts:67      |
| F9  | Khác                                                                                                                          | app/api/_mock-db/overview/executive.mock.ts:68      |
| F10 | Mebisoft - BOD                                                                                                                | shared/config/app-metadata.ts:2                     |
| F11 | Mebisoft - BOD: Hệ thống báo cáo điều hành dành cho Ban Giám đốc, tổng hợp kế hoạch, tài chính, nhân sự, kinh doanh và dự án. | shared/config/app-metadata.ts:4                     |

## Riêng Mebieco

Ngoài các chuỗi trùng với Mebisoft, Mebieco có thêm 18 chuỗi (không tính dữ liệu mẫu):

| Text                                                                                                                         | Vị trí                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Đã thêm danh mục thẻ Cho Thuê.                                                                                               | app/api/saas-categories/route.ts:34                                          |
| Đã cập nhật danh mục thẻ Cho Thuê.                                                                                           | app/api/saas-categories/[id]/route.ts:27                                     |
| Đã xoá danh mục thẻ Cho Thuê.                                                                                                | app/api/saas-categories/[id]/route.ts:37                                     |
| Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển trong hệ thống Mebieco OS.                                       | app/not-found.tsx:12                                                         |
| Mebieco                                                                                                                      | app/_components/SidebarBrandFooter.tsx:60                                    |
| Vui lòng chọn sản phẩm Cho Thuê.                                                                                             | features/crm/components/CustomerSaasSubscriptionsTab.tsx:64                  |
| Vui lòng chọn gói dịch vụ Cho Thuê.                                                                                          | features/crm/components/CustomerSaasSubscriptionsTab.tsx:68                  |
| Đang tải gói Cho Thuê của khách hàng...                                                                                      | features/crm/components/CustomerSaasSubscriptionsTab.tsx:513                 |
| Chọn gói Cho Thuê hoặc sản phẩm (thuê bao custom).                                                                           | features/data-entry/schemas/data-entry.schema.ts:369                         |
| Chọn gói Cho Thuê hoặc sản phẩm (thuê bao custom).                                                                           | features/data-entry/schemas/data-entry.schema.ts:374                         |
| Đang tải chi tiết sản phẩm Cho Thuê...                                                                                       | features/saas/components/skeletons/SaasDetailSkeleton.tsx:41                 |
| Đang tải tổng quan Cho Thuê...                                                                                               | features/saas/components/skeletons/SaasPortfolioSkeleton.tsx:37              |
| Gói {…} dành cho khách hàng Cho Thuê.                                                                                        | features/saas-categories/components/SaasCategoryFormDrawer.tsx:219           |
| Đang tải danh sách gói Cho Thuê...                                                                                           | features/saas-categories/components/skeletons/SaasCategoryListSkeleton.tsx:6 |
| Vui lòng chọn sản phẩm Cho Thuê.                                                                                             | features/saas-categories/schemas/saas-category.schema.ts:21                  |
| Mebieco                                                                                                                      | shared/components/layout/BrandMark.tsx:24                                    |
| Mebieco - BOD                                                                                                                | shared/config/app-metadata.ts:2                                              |
| Mebieco - BOD: Hệ thống báo cáo điều hành dành cho Ban Giám đốc, tổng hợp kế hoạch, tài chính, nhân sự, kinh doanh và dự án. | shared/config/app-metadata.ts:4                                              |
