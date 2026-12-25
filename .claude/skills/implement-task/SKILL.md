---
description: Code và viết test theo thiết kế đã được duyệt, rồi ghi chú bàn giao. Dùng khi thiết kế đã duyệt, hoặc khi sửa lỗi do reviewer và QC báo.
---

1. **Kiểm tra đầu vào:** thiết kế phải được duyệt. Đọc thiết kế và code quanh chỗ sẽ sửa, theo đúng quy ước đang có. File task đã có mục Thực hiện thì làm tiếp từ task còn dở, không làm lại từ đầu.
   - Task `FE`: làm theo bản mẫu trong `docs/design/<ten-ngan>/`, chỉ dùng biến trong `docs/design/tokens.css`. Dữ liệu giả đúng theo hợp đồng API và đặt ở một chỗ để dễ thay.
   - Task ghép: gỡ hết dữ liệu giả, tìm lại trong code để chắc không còn sót.
2. **Làm từng task theo thứ tự.** Với mỗi task:
   - Viết test cho AC khi test được. Sửa lỗi thì viết test tái hiện lỗi trước.
   - Viết code nhỏ nhất làm test đạt.
   - Chạy test liên quan trước khi sang task tiếp theo.
3. **Kiểm tra cuối:** chạy mọi lệnh kiểm tra trong mục "Lệnh" của `.claude/stack.md`. Lệnh còn ghi TODO thì nêu là vướng, không đoán.
4. **Tự soát diff:** bỏ code debug, code thừa và thay đổi ngoài phạm vi.

## Không được làm

- Mở rộng phạm vi, thêm thư viện hoặc đổi API ngoài thiết kế.
- Sửa, bỏ qua hoặc nới lỏng test chỉ để cho qua.
- Commit, push, mở PR hay deploy. Đó là việc của người điều phối.

## Kết quả

### Thực hiện
- **Đã làm:** từng task, file đã sửa.
- **Kiểm tra:** lệnh đã chạy và kết quả thật, kể cả lệnh lỗi.
- **Khác thiết kế:** ghi "không" nếu không có.
- **Cho QC:** cách chạy, URL các trang bị ảnh hưởng và dữ liệu cần để kiểm từng AC.
