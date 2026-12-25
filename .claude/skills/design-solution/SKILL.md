---
description: Thiết kế giải pháp, so sánh phương án và chia task, chờ duyệt trước khi code. Dùng cho refactor nhiều file, sửa lỗi phức tạp, đổi schema hoặc API, thêm thư viện.
---

## 1. Tìm hiểu

- Đọc `.claude/stack.md`, code liên quan, mục Giao diện và `docs/design.md` nếu có UI. Không đoán cấu trúc dự án.
- Stack chưa chọn: đề xuất một stack, ưu tiên bộ có sẵn trong `stacks/`, và hỏi người dùng.
- Dùng API bên ngoài: tra tài liệu hiện hành, không dựa vào trí nhớ.
- Sửa lỗi: xác định nguyên nhân gốc trước khi đề xuất cách sửa.

## 2. Hỏi lại

Không đoán và không tự chọn thay người dùng. Còn điểm nào làm thay đổi giải pháp, chi phí, dữ liệu hoặc rủi ro, kể cả yêu cầu mâu thuẫn hay không khả thi, thì **chỉ** đưa ra mục sau rồi dừng:

### Câu hỏi của Tech Lead
Đánh số. Mỗi câu nêu vì sao cần biết, các lựa chọn và đề xuất.

Chỉ hỏi điều không tự tìm được. Câu trả lời còn mơ hồ hoặc mâu thuẫn thì hỏi tiếp.

## 3. Xác nhận và trình kết quả

Khi đã rõ, đưa ra cả hai mục rồi dừng chờ duyệt. Chưa được duyệt thì chưa sửa file.

### Xác nhận cách hiểu của Tech Lead
Diễn đạt lại bài toán cần giải. Với từng câu đã hỏi: hiểu câu trả lời thế nào và dẫn tới quyết định gì.

### Thiết kế
- **Giải pháp:** cách đơn giản nhất đáp ứng yêu cầu. Có từ hai cách hợp lý thì nêu ưu nhược điểm và chọn một.
- **File sẽ sửa:** đường dẫn và thay đổi chính.
- **Hợp đồng API** (khi có cả FE và BE): endpoint, request, response mẫu, mã lỗi. Lấy từ mục "Dữ liệu cần" của Giao diện. FE làm dữ liệu giả đúng theo response mẫu này.
- **Thay đổi schema, API, thư viện, dịch vụ:** liệt kê riêng, ghi "không" nếu không có.
- **Rủi ro:** bảo mật, hiệu năng, tương thích ngược, mất dữ liệu, và cách quay lui.
- **Kiểm thêm:** `security`, `performance`, cả hai hoặc không, kèm lý do.
  - `security` khi chạm đăng nhập, quyền, input từ ngoài, upload, API hoặc thư viện mới.
  - `performance` khi chạm query, schema, danh sách, endpoint hoặc trang tải nhiều. Chưa có cách seed dữ liệu lớn thì thêm task tạo seed.
- **Task:** đánh số theo thứ tự làm. Mỗi task ghi AC nó đáp ứng (nếu có) và cách kiểm chứng. Có giao diện thì gắn nhãn `FE` hoặc `BE`, task FE đứng trước, và có một task ghép bỏ dữ liệu giả.

## Tự kiểm trước khi trình

- Mọi AC đều có task đáp ứng. Task không phục vụ AC hay mục tiêu nào thì bỏ.
- Mỗi task làm và kiểm chứng được độc lập, không để hệ thống hỏng giữa chừng.
- Không thêm lớp trừu tượng, cấu hình hay thư viện cho nhu cầu chưa có.
