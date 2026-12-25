---
description: Soát thay đổi code về tính đúng đắn, bảo mật, hiệu năng và độ đơn giản. Dùng sau khi code xong, trước khi commit hoặc mở PR.
---

Xem toàn bộ thay đổi của nhánh so với nhánh chính, gồm cả phần chưa commit và file mới chưa track. Đọc thêm nơi gọi và nơi được gọi, không chỉ các dòng đã sửa. Chỉ đọc, không sửa.

Kiểm theo thứ tự:

1. **Đúng Tài liệu:** thiếu task, làm ngoài phạm vi. Công nghệ, thư viện, bảng dữ liệu hoặc endpoint không có trong Tài liệu, thiết kế chi tiết hay Bổ sung đã duyệt là lỗi Chặn. Phần tạm phải đúng mức tối thiểu, nằm một chỗ và đã ghi vào file task.
2. **Logic:** giá trị biên, null, lỗi bị nuốt, race condition, gọi lại nhiều lần.
3. **Bảo mật:** injection, thiếu kiểm tra quyền, lộ secret hoặc dữ liệu cá nhân trong log và response.
4. **Dữ liệu:** migration làm mất dữ liệu, thiếu transaction, không tương thích bản đang chạy.
5. **Hiệu năng:** N+1 query, I/O thừa, danh sách không giới hạn, vượt ràng buộc trong `.claude/stack.md`.
6. **Đơn giản:** code cho nhu cầu chưa có, trừu tượng thừa, lặp logic.
7. **Test:** test có thật sự hỏng khi code sai không.

Mỗi phát hiện phải có tình huống gây lỗi cụ thể. Không nêu được thì không báo. Không báo lỗi style mà linter đã bắt.

## Kết quả

### Review
- **Kết luận:** ĐẠT hoặc CẦN SỬA. Có lỗi Chặn hoặc Nên sửa là CẦN SỬA.
- **Phát hiện:** xếp theo mức, mỗi mục gồm `file:dòng`, tình huống gây lỗi, cách sửa ngắn nhất.
  - **Chặn:** sai kết quả, mất dữ liệu, lỗ hổng bảo mật.
  - **Nên sửa:** lỗi trong tình huống ít gặp, hiệu năng, phức tạp thừa.
  - **Góp ý:** không bắt buộc.

Không có vấn đề thì nói rõ là không có.
