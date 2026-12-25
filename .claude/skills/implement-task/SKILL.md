---
description: Code và viết test theo tài liệu đã được duyệt, rồi ghi chú bàn giao. Dùng khi tài liệu đã duyệt và có thiết kế chi tiết, hoặc khi sửa lỗi do reviewer và QC báo.
---

1. **Kiểm tra đầu vào:** Tài liệu và Giao diện (nếu có) phải được duyệt. Đọc Tài liệu, thiết kế chi tiết và code quanh chỗ sẽ sửa, theo đúng quy ước đang có. File task đã có mục Thực hiện thì làm tiếp từ task còn dở, không làm lại từ đầu.
   - Task `FE`: có bản nháp thì làm theo `docs/design/<ten-ngan>/` và chỉ dùng biến trong `docs/design/tokens.css`. Giao diện ghi `y hệt` thì bản đang chạy là chuẩn: giữ nguyên bố cục, chữ, màu, khoảng cách, trạng thái và cả cách phản hồi khi bấm. Thấy chỗ chưa đẹp hoặc chưa hợp lý cũng không sửa, ghi vào Ý để sau. Dữ liệu giả đúng theo hợp đồng API và đặt ở một chỗ để dễ thay.
   - Task ghép: gỡ hết dữ liệu giả, tìm lại trong code để chắc không còn sót.
2. **Làm từng task theo thứ tự.** Với mỗi task:
   - Viết test cho AC khi test được. Sửa lỗi thì viết test tái hiện lỗi trước.
   - Viết code nhỏ nhất làm test đạt.
   - Chạy test liên quan trước khi sang task tiếp theo.
3. **Kiểm tra cuối:** chạy mọi lệnh kiểm tra trong mục "Lệnh" của `.claude/stack.md`. Lệnh còn ghi TODO thì nêu là vướng, không đoán.
4. **Tự soát diff:** bỏ code debug, code thừa và thay đổi ngoài phạm vi.

## Phát sinh

Tự quyết được: tên biến, cách chia file, cách viết code. Còn lại:

- **Không có vẫn đạt mọi AC:** không làm. Ghi vào Ý để sau.
- **Không làm thì một AC đã duyệt không đạt được:** làm phần tối thiểu, gom vào một chỗ, đánh dấu trong code bằng `TAM(<ten-ngan>)`, ghi vào Phần tạm ngay lúc làm. Phần còn lại vẫn theo Tài liệu.
- **Phải dừng, không tự làm kể cả phần tối thiểu:** phát sinh chi phí hoặc dịch vụ trả phí; xoá dữ liệu thật hoặc đổi cấu trúc dữ liệu đang có; đổi kiến trúc, database, API hoặc thêm thư viện so với Tài liệu; nới lỏng bảo mật hoặc phân quyền. Trả về câu hỏi và làm tiếp phần không liên quan.

## Không được làm

- Làm khác Tài liệu, Giao diện hoặc thiết kế chi tiết rồi mới báo.
- Sửa, bỏ qua hoặc nới lỏng test chỉ để cho qua.
- Commit, push, mở PR hay deploy. Đó là việc của người điều phối.

## Kết quả

### Thực hiện
- **Đã làm:** từng task, file đã sửa.
- **Kiểm tra:** lệnh đã chạy và kết quả thật, kể cả lệnh lỗi.
- **Cho QC:** cách chạy, URL các trang bị ảnh hưởng và dữ liệu cần để kiểm từng AC.

### Phần tạm
Ghi "không" nếu không có. Mỗi mục: làm gì, AC nào bắt buộc phải có, file nào, giới hạn, nếu sai hoặc để nguyên thì mất gì.

### Ý để sau
Ghi "không" nếu không có. Mỗi ý một dòng.
