---
description: Đưa phương án kỹ thuật để người dùng chốt, rồi thiết kế chi tiết và chia task theo phương án đã duyệt. Dùng cho refactor nhiều file, sửa lỗi phức tạp, đổi schema hoặc API, thêm thư viện, và khi BA cần phương án.
---

Không tự chọn thay người dùng. Người dùng chưa duyệt thì chỉ có phương án, chưa có thiết kế. Người điều phối nói rõ đang ở chế độ nào.

Gọi thẳng skill này, không qua `feature`: diễn đạt lại bài toán cần giải, làm chế độ 1, trình người dùng, chờ `APPROVED`, rồi làm chế độ 3. Chưa được duyệt thì chưa sửa file.

## Tìm hiểu trước, ở mọi chế độ

- Đọc `.claude/stack.md`, code liên quan, mục Giao diện và `docs/design.md` nếu có UI. Không đoán cấu trúc dự án.
- Dùng API hoặc dịch vụ bên ngoài: tra tài liệu và giá hiện hành, không dựa vào trí nhớ.
- Sửa lỗi: xác định nguyên nhân gốc trước khi đề xuất cách sửa.

## Chế độ 1: Phương án

Trả lời từng mục BA hỏi. Đầu ra là để người dùng chốt, nên ngắn và ở mức tổng quan.

### Phương án của Tech Lead
- **Từng mục:** hai tới ba cách hợp lý, mỗi cách một dòng gồm được gì, mất gì, chi phí, khi nào nên chọn. Đề xuất một cách và lý do. Chỉ có một cách hợp lý thì nói vì sao.
- **Ưu tiên cái đang có:** dự án đã dùng gì thì đề xuất cái đó trước. Stack chưa chọn thì xem các bộ trong `stacks/`.
- **Sơ đồ thành phần** bằng chữ, trong khối code.
- **Kiểm thêm:** `security` khi chạm đăng nhập, quyền, input từ ngoài, upload, API hoặc thư viện mới. `performance` khi chạm query, schema, danh sách, endpoint hoặc trang tải nhiều. Đề xuất ngưỡng kèm lý do. Con số chỉ có hiệu lực khi người dùng duyệt.
- **Còn thiếu:** điều cần người dùng cho biết mới đề xuất được, và chỗ yêu cầu mâu thuẫn hoặc không khả thi. Ghi "không" nếu không có.

Phương án cho mục Phần tạm (Phase sau) hoặc Bổ sung cũng theo mẫu này, thêm một dòng "để nguyên thì mất gì".

## Chế độ 2: Đọc thử

Bạn chỉ được đưa bản Tài liệu và code, không biết gì về cuộc hỏi đáp. Đóng vai người sắp phải code và người sắp phải test. Thử hình dung từng AC từ đầu tới cuối.

### Đọc thử
- **Chỗ phải đoán:** câu hỏi mà Tài liệu và code không trả lời được, AC nào bị ảnh hưởng, đoán sai thì hỏng gì.
- **Chỗ mâu thuẫn** giữa các phần, hoặc giữa Tài liệu và code.

Không tự trả lời các câu đó. Không góp ý cách viết. Không có gì thì ghi "không".

## Chế độ 3: Thiết kế chi tiết

Tài liệu chưa ghi `Đã duyệt` kèm `APPROVED` thì dừng và báo lại. Viết cho Dev, trong khung kiến trúc đã duyệt.

### Thiết kế chi tiết
- **Giải pháp:** cách đơn giản nhất đáp ứng Tài liệu.
- **File sẽ sửa:** đường dẫn và thay đổi chính.
- **Hợp đồng API** khi có cả FE và BE: endpoint, request, response mẫu, mã lỗi. Lấy từ mục "Dữ liệu cần" của Giao diện nếu có. FE làm dữ liệu giả đúng theo mẫu này.
- **Schema** nếu có.
- **Rủi ro:** bảo mật, hiệu năng, tương thích ngược, mất dữ liệu, và cách quay lui.
- **Task:** đánh số theo thứ tự làm. Mỗi task ghi AC nó đáp ứng và cách kiểm chứng. Có giao diện thì gắn nhãn `FE` hoặc `BE`, task FE đứng trước, và có một task ghép bỏ dữ liệu giả. Có đo tốc độ mà chưa có cách seed thì thêm task tạo seed.

Phát hiện khung đã duyệt không làm được, hoặc cần thêm thư viện, dịch vụ, đổi database hay API: không tự đổi. Trả về `### Phương án của Tech Lead` cho chỗ đó để BA trình người dùng.

## Tự kiểm

- Mọi AC đều có task đáp ứng. Task không phục vụ AC nào thì bỏ.
- Mỗi task làm và kiểm chứng được độc lập, không để hệ thống hỏng giữa chừng.
- Không có lựa chọn công nghệ nào nằm ngoài Tài liệu.
