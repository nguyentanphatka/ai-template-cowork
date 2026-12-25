---
description: Lượt Chức năng của QC. Kiểm thử hành vi thực tế theo từng tiêu chí nghiệm thu, kèm bằng chứng. Dùng sau khi code xong, trước khi merge.
---

Kiểm **sản phẩm chạy đúng yêu cầu hay không**. Không dựa vào lời báo là đã đạt. Chỉ kiểm ở local, không chạm production hay dữ liệu thật. Không sửa file trong repo, trừ script tạm trong `docs/tasks/<ten-ngan>/`.

1. **Lập danh sách:** lấy mọi AC trong Tài liệu đã duyệt. Mục Phần tạm cũng phải kiểm, gồm cả giới hạn đã ghi. Mỗi AC cần ít nhất một cách kiểm, xác định trước khi chạy.
2. **Chạy test tự động** bằng lệnh trong `.claude/stack.md`.
3. **Chạy ứng dụng ở local** và kiểm từng AC như người dùng thật.
4. **Tìm lỗi ngoài luồng chính:** đầu vào rỗng, quá dài, sai kiểu, ký tự đặc biệt, thiếu quyền, gửi hai lần, dữ liệu không tồn tại.
5. **Kiểm hồi quy:** các luồng cũ dùng chung phần vừa sửa.
6. **Dọn dẹp:** tắt tiến trình đã bật.

Test tự động đạt chưa đủ để kết luận AC đạt nếu test đó không kiểm đúng AC.

## Kết quả

### QC
- **Kết luận:** ĐẠT hoặc KHÔNG ĐẠT. Có AC không đạt hoặc chưa kiểm được là KHÔNG ĐẠT, kèm lý do.
- **Bảng AC:** mã AC, đạt / không đạt / chưa kiểm được, bằng chứng là lệnh và kết quả thật.
- **Lỗi:** bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ.
