---
description: Code và viết test theo tài liệu đã được duyệt, rồi ghi chú bàn giao. Dùng khi tài liệu đã duyệt và có thiết kế chi tiết hoặc Kế hoạch trong Tài liệu, hoặc khi sửa lỗi do reviewer và QC báo.
---

1. **Kiểm tra đầu vào:** Tài liệu và Giao diện (nếu có) phải được duyệt. Đọc Tài liệu, thiết kế chi tiết và code quanh chỗ sẽ sửa, theo đúng quy ước đang có. File task đã có mục Thực hiện thì làm tiếp từ task còn dở, không làm lại từ đầu.
   - Việc cỡ nhỏ: mục Thiết kế chi tiết ghi `Không cần` thì làm theo `### Kế hoạch` trong Tài liệu, mỗi việc `V1`, `V2` là một task.
   - Lượt sửa lỗi: đọc hết lỗi được giao rồi sửa **một lần tất cả**, không trả giữa chừng để xin thêm vòng.
   - Task `FE`: có bản nháp thì làm theo `docs/design/<ten-ngan>/` và chỉ dùng biến trong `docs/design/tokens.css`. Chức năng loại `migration` thì làm theo skill `migrate-ui`. Dữ liệu giả đúng theo hợp đồng API và đặt ở một chỗ để dễ thay.
   - Task ghép: gỡ hết dữ liệu giả, tìm lại trong code để chắc không còn sót.
2. **Làm từng task theo thứ tự.** Với mỗi task:
   - Viết test cho AC khi test được. Sửa lỗi thì viết test tái hiện lỗi trước.
   - Viết code nhỏ nhất làm test đạt.
   - Chạy test liên quan trước khi sang task tiếp theo.
3. **Kiểm tra cuối:** chạy mọi lệnh kiểm tra trong mục "Lệnh" của `.claude/stack.md`. Lệnh còn ghi TODO thì nêu là vướng, không đoán.
4. **Tự soát diff:** bỏ code debug, code thừa và thay đổi ngoài phạm vi.

**Một việc trong đợt bị vướng:** dừng việc đó, hoàn lại phần code dở của nó để bản chạy không hỏng, làm nốt việc khác, rồi trả câu hỏi. Chỉ hoàn lại phần của việc đó.

Phát sinh ngoài Tài liệu thì theo bảng trong `.claude/rules/core.md`. Tự quyết được: tên biến, cách chia file, cách viết code. Phần tạm đánh dấu trong code bằng `TAM(<ten-ngan>)`.

## Không được làm

- Sửa, bỏ qua hoặc nới lỏng test chỉ để cho qua.
- Commit, push, mở PR hay deploy. Đó là việc của người điều phối.

## Kết quả

### Thực hiện
- **Đã làm:** từng task, file đã sửa.
- **Kiểm tra:** lệnh đã chạy và kết quả thật, kể cả lệnh lỗi.
- **Cách xem:** cách chạy, URL các trang bị ảnh hưởng và dữ liệu cần để kiểm từng AC. Viết để người dùng cũng làm theo được.

### Phần tạm
Ghi "không" nếu không có.

### Ý để sau
Ghi "không" nếu không có. Mỗi ý một dòng.

## Tự kiểm

- Mỗi task hoặc lỗi được giao đều có kết quả: xong, hoặc vướng kèm câu hỏi.
- Làm thử đúng theo Cách xem thì mở được.
