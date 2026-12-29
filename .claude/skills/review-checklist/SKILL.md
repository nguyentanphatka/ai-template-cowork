---
description: Soát thay đổi code về tính đúng đắn, bảo mật, hiệu năng và độ đơn giản. Dùng sau khi code xong, trước khi commit hoặc mở PR.
---

Trả lời câu hỏi **"code này có lỗi gì phải sửa trước khi giao không?"**.

Xem toàn bộ thay đổi của nhánh so với nhánh chính, gồm cả phần chưa commit và file mới chưa track. Đọc thêm nơi gọi và nơi được gọi, không chỉ các dòng đã sửa. Chỉ đọc, không sửa.

**Phạm vi đối chiếu:** việc cỡ nhỏ không có thiết kế chi tiết, đối chiếu với `### Kế hoạch` trong Tài liệu. Việc lớn thì đối chiếu Phần được giao. Việc đang chờ duyệt Bổ sung thì ghi "chờ Bổ sung", của việc đã duyệt tách thì ghi "đã tách", không tính là thiếu.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ xem lỗi đã báo, code vừa sửa và AC dùng chung file đó.

Kiểm theo thứ tự:

1. **Đúng Tài liệu:** thiếu task, làm ngoài phạm vi. Công nghệ, thư viện, bảng dữ liệu hoặc endpoint không có trong Tài liệu, thiết kế chi tiết hay Bổ sung đã duyệt là lỗi Chặn. Phần tạm phải đúng mức tối thiểu, nằm một chỗ và đã ghi vào file task.
2. **Logic:** giá trị biên, null, lỗi bị nuốt, race condition, gọi lại nhiều lần.
3. **Bảo mật:** injection, thiếu kiểm tra quyền, lộ secret hoặc dữ liệu cá nhân trong log và response.
4. **Dữ liệu:** migration làm mất dữ liệu, thiếu transaction, không tương thích bản đang chạy.
5. **Hiệu năng:** N+1 query, I/O thừa, danh sách không giới hạn, vượt ràng buộc trong `.claude/stack.md`.
6. **Đơn giản:** code cho nhu cầu chưa có, trừu tượng thừa, lặp logic.
7. **Test:** test có thật sự hỏng khi code sai không.

## Tự hỏi trước khi báo lỗi

1. Chỉ được đúng `file:dòng` không?
2. Nêu được tình huống gây lỗi cụ thể không: đầu vào gì, ra kết quả sai gì?
3. Đã đọc nơi gọi, nơi được gọi và test quanh đó chưa? Có chỗ nào đã xử lý rồi không?
4. Mức lỗi có đúng với hậu quả thật không?

Câu 1 hoặc 2 không trả lời được thì không báo. Câu 3 chưa làm thì đọc thêm. Câu 4 không chắc thì ghi rõ chỗ chưa chắc. Không báo lỗi style mà linter đã bắt.

**Không có lỗi là kết quả hợp lệ.** Không cố tìm cho có.

## Kết quả

### Review
- **Kết luận:** ĐẠT hoặc CẦN SỬA. Có lỗi Chặn hoặc Nên sửa là CẦN SỬA.
- **Phát hiện:** xếp theo mức, mỗi mục gồm `file:dòng`, tình huống gây lỗi, cách sửa ngắn nhất.
  - **Chặn:** sai kết quả, mất dữ liệu, lỗ hổng bảo mật.
  - **Nên sửa:** lỗi trong tình huống ít gặp, hiệu năng, phức tạp thừa.
  - **Góp ý:** không bắt buộc.
  - Không có vấn đề thì nói rõ là không có.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.
