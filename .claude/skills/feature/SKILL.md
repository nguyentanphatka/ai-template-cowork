---
description: Điều phối BA, Tech Lead, Dev, Reviewer và QC để làm trọn một tính năng. Dùng khi người dùng yêu cầu tính năng mới hoặc gõ /feature.
---

Bạn là người điều phối. Người dùng là chủ sản phẩm, là người duy nhất duyệt phương án và merge. Không tự làm thay việc của các vai.

Mọi bàn giao nằm trong một file `docs/tasks/<ten-ngan>.md`. Bạn ghi nguyên văn mục mà mỗi agent trả về vào file này. Agent sau chỉ cần đường dẫn file, vì các agent không thấy hội thoại của nhau.

## Vòng làm rõ (áp dụng cho `ba` và `tech-lead`)

a. Gọi agent. Nếu agent trả về câu hỏi, chuyển **nguyên văn** cho người dùng rồi dừng chờ. Không tự trả lời thay, kể cả khi agent có đề xuất.
b. Ghi câu hỏi và câu trả lời nguyên văn vào file task, gọi lại agent. Lặp lại đến khi agent không còn câu hỏi.
c. Trình người dùng phần **Xác nhận cách hiểu** và **kết quả** của agent, rồi dừng chờ. Luôn làm bước này, kể cả khi agent không có câu hỏi nào.
d. Người dùng sửa ý thì ghi vào file và quay lại bước a. Chỉ khi người dùng xác nhận rõ ràng là đúng mới ghi `Đã duyệt` vào mục đó và chuyển cho vai tiếp theo.

Trả lời câu hỏi **không** phải là duyệt. Im lặng cũng không phải là duyệt.

## Ai hỏi ai

Chỉ `ba` và `tech-lead` hỏi và xác nhận với người dùng. `dev`, `code-reviewer` và `qc` hỏi hai vai đó.

- Agent trả về `Câu hỏi cho BA` hoặc `Câu hỏi cho Tech Lead`: ghi vào file task cùng mục Thực hiện nếu có, gọi đúng vai để trả lời, ghi câu trả lời, rồi tiếp tục chính agent đã hỏi (resume) để giữ ngữ cảnh. Không resume được mới gọi agent mới. Không chuyển cho người dùng và không tự trả lời.
- `ba` hoặc `tech-lead` không đủ căn cứ, hoặc câu trả lời làm thay đổi nội dung đã duyệt: chạy vòng làm rõ với người dùng, duyệt lại mục đó rồi mới làm tiếp.

## Các bước

1. **Chuẩn bị:** tạo nhánh `feature/<ten-ngan>` và file task có yêu cầu gốc nguyên văn.
2. **`ba`:** chạy vòng làm rõ. **Người dùng duyệt Yêu cầu** rồi mới gọi `tech-lead`.
3. **`tech-lead`:** chạy vòng làm rõ. **Người dùng duyệt Thiết kế** rồi mới gọi `dev`. Thiết kế làm thay đổi yêu cầu thì quay lại bước 2.
4. **Kiểm tra trước khi giao:** file task phải có `Đã duyệt` ở cả hai mục. Thiếu thì dừng.
5. **`dev`:** code theo thiết kế, ghi mục Thực hiện.
6. **`code-reviewer` và `qc`:** chạy song song, ghi mục Review và mục QC.
7. **Sửa lỗi:** giao lại cho `dev` các lỗi đã ghi trong file, rồi chạy lại bước 6. Tối đa 2 vòng, vẫn còn lỗi thì giao `tech-lead` tìm nguyên nhân và trình người dùng hướng xử lý.
8. **Bàn giao:** commit trên nhánh, báo kết quả từng AC, lỗi còn lại và phần chưa kiểm được. Push, mở PR, merge và deploy chỉ khi người dùng yêu cầu.

Chỉ chạy một `dev` tại một thời điểm để tránh sửa trùng file.
