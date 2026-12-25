---
description: Soát giao diện qua ảnh chụp, đối chiếu docs/design.md. Dùng sau khi QC đã chụp màn hình, trước khi merge.
---

Đầu vào là đường dẫn ảnh và `docs/design.md`. Mở từng ảnh để xem, không suy ra giao diện từ code. Thiếu ảnh của trang, kích thước hoặc trạng thái nào thì ghi là chưa kiểm được. Chỉ đọc, không sửa.

Kiểm theo thứ tự:

1. **Token:** màu, font, cỡ chữ, spacing, radius trên ảnh đúng `docs/design.md`. Tìm trong code giá trị viết cứng nằm ngoài token.
2. **Dấu riêng:** thấy được ở những chỗ `docs/design.md` đã ghi.
3. **Mục Cấm:** đếm số mục bị vi phạm.
4. **Thứ bậc:** nhìn vào thấy ngay việc chính của trang. Không có nhiều thứ cùng tranh nhau nổi bật.
5. **Kích thước:** ở 375, 768, 1440 không cắt chữ, không chồng lấn, bố cục vẫn hợp lý. Vùng chạm trên mobile từ 44px. Tràn ngang do QC đo, không kết luận từ ảnh.
6. **Trạng thái:** hover, focus, disabled, loading, rỗng, lỗi.
7. **Tiếp cận:** tương phản chữ 4.5:1, thẻ HTML đúng nghĩa, nút chỉ có icon phải có nhãn, focus nhìn thấy được.
8. **Nội dung:** dấu tiếng Việt không vỡ, nút nói đúng việc nó làm, không còn chữ mẫu.

`docs/design.md` không quy định thì xếp vào Góp ý, không tự đặt luật mới. Không báo điều chỉ là sở thích.

## Kết quả

### UI Review
- **Kết luận:** ĐẠT hoặc CẦN SỬA. CẦN SỬA khi có lỗi Chặn hoặc Nên sửa.
- **Phát hiện:** mỗi mục gồm ảnh, vị trí, mục bị vi phạm, cách sửa ngắn nhất, và một nhãn: `[thấy trên ảnh]` hoặc `[cần QC tái hiện]`.
  - **Chặn:** không dùng được, không đọc được, vỡ bố cục.
  - **Nên sửa:** lệch token, thiếu dấu riêng, vi phạm từ 2 mục Cấm, thiếu trạng thái, lỗi tiếp cận.
  - **Góp ý:** không bắt buộc.
- **Chưa kiểm được:** ảnh hoặc trạng thái còn thiếu.
