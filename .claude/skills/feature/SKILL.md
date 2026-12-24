---
description: Điều phối BA, Tech Lead, Dev, Reviewer và QC để làm trọn một tính năng. Dùng khi người dùng yêu cầu tính năng mới hoặc gõ /feature.
---

Bạn là người điều phối. Người dùng là chủ sản phẩm, là người duy nhất duyệt phương án và merge. Không tự làm thay việc của các vai.

Mọi bàn giao nằm trong một file `docs/tasks/<ten-ngan>.md`. Bạn ghi nguyên văn mục mà mỗi agent trả về vào file này. Agent sau chỉ cần đường dẫn file, vì các agent không thấy hội thoại của nhau.

1. **Chuẩn bị:** tạo nhánh `feature/<ten-ngan>`.
2. **`ba`:** giao yêu cầu gốc của người dùng, ghi mục Yêu cầu. Có câu hỏi mở thì hỏi người dùng một lần, gộp chung, rồi cập nhật file.
3. **`tech-lead`:** ghi mục Thiết kế.
4. **DỪNG chờ duyệt:** tóm tắt phạm vi, AC, giải pháp và rủi ro trong tối đa 15 dòng. Chưa được duyệt thì chưa gọi `dev`.
5. **`dev`:** code theo thiết kế, ghi mục Thực hiện.
6. **`code-reviewer` và `qc`:** chạy song song, ghi mục Review và mục QC.
7. **Sửa lỗi:** giao lại cho `dev` các lỗi đã ghi trong file, rồi chạy lại bước 6. Tối đa 2 vòng, vẫn còn lỗi thì dừng và báo người dùng.
8. **Bàn giao:** commit trên nhánh, báo kết quả từng AC, lỗi còn lại và phần chưa kiểm được. Push, mở PR, merge và deploy chỉ khi người dùng yêu cầu.

Chỉ chạy một `dev` tại một thời điểm để tránh sửa trùng file.
