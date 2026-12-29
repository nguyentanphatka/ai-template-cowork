---
description: Lượt Chức năng của QC. Kiểm thử hành vi thực tế theo từng tiêu chí nghiệm thu, kèm bằng chứng. Dùng sau khi code xong, trước khi merge.
---

Trả lời câu hỏi **"sản phẩm có chạy đúng yêu cầu không?"**. Không dựa vào lời báo là đã đạt. Chỉ kiểm ở local, không chạm production hay dữ liệu thật. Không sửa file trong repo, trừ script tạm trong `docs/tasks/<ten-ngan>/`.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ kiểm lỗi đã báo và AC dùng chung file vừa sửa. AC vừa được duyệt trong Bổ sung thì vẫn kiểm đầy đủ. Test tự động vẫn chạy hết. AC không kiểm lại thì giữ kết quả lượt trước và ghi rõ như vậy.

1. **Lập danh sách:** lấy mọi AC trong Tài liệu đã duyệt. Việc lớn thì lấy AC của Phần được giao, cùng AC phần trước dùng chung file phần này đã sửa. AC của việc đang chờ duyệt Bổ sung thì ghi "chờ Bổ sung", của việc đã duyệt tách thì ghi "đã tách", không tính là lỗi. Mục Phần tạm cũng phải kiểm, gồm cả giới hạn đã ghi. Mỗi AC cần ít nhất một cách kiểm, xác định trước khi chạy.
2. **Chạy test tự động** bằng lệnh trong `.claude/stack.md`.
3. **Chạy ứng dụng ở local** và kiểm từng AC như người dùng thật.
4. **Tìm lỗi ngoài luồng chính:** đầu vào rỗng, quá dài, sai kiểu, ký tự đặc biệt, thiếu quyền, gửi hai lần, dữ liệu không tồn tại.
5. **Kiểm hồi quy:** các luồng cũ dùng chung phần vừa sửa.
6. **Dọn dẹp:** tắt tiến trình đã bật.

Test tự động đạt chưa đủ để kết luận AC đạt nếu test đó không kiểm đúng AC.

## Kết quả

### QC
- **Kết luận:** ĐẠT hoặc KHÔNG ĐẠT. Có AC không đạt, AC chưa kiểm được hoặc lỗi Chặn là KHÔNG ĐẠT, kèm lý do.
- **Bảng AC:** mã AC, đạt / không đạt / chưa kiểm được, bằng chứng là lệnh và kết quả thật.
- **Lỗi:** bước tái hiện, kết quả mong đợi, kết quả thực tế, mức.
  - **Chặn:** AC không đạt, không làm được việc chính, mất dữ liệu, hở bảo mật.
  - **Nên sửa:** lỗi ngoài luồng chính, không làm AC nào hỏng.
  - **Góp ý:** không bắt buộc.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.

## Tự kiểm

- Mỗi AC có một dòng trong bảng, kèm bằng chứng tự chạy trong lượt này hoặc ghi rõ là của lượt trước.
