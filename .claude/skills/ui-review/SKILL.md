---
description: Soát giao diện qua ảnh chụp. Soát sớm xem đúng thiết kế chưa, nghiệm thu xem có đáp ứng yêu cầu ban đầu không. Dùng sau khi QC đã chụp màn hình, trước khi merge.
---

Mở từng ảnh để xem, không suy ra giao diện từ code. Thiếu ảnh của trang, kích thước hoặc trạng thái nào thì ghi là chưa kiểm được. Chỉ đọc, không sửa.

Người điều phối nói rõ đang ở chế độ nào.

## Chế độ 1: Soát sớm

Trả lời câu hỏi **"làm có đúng bản đã duyệt không?"**. Đầu vào: ảnh ứng dụng và **bản chuẩn**:

- Có bản nháp: ảnh và HTML trong `docs/design/<ten-ngan>/`, `docs/design.md`.
- Tài liệu ghi `y hệt`: ảnh bản cũ trong `docs/tasks/<ten-ngan>/goc/`. So từng cặp ảnh cùng trang, cùng kích thước, cùng trạng thái. **Khác là lỗi `[code]`, kể cả khi trông đẹp hơn.** Thiếu ảnh gốc thì là chưa kiểm được. Bỏ qua mục 2 và 3, và lỗi có sẵn ở bản cũ thì xếp vào Góp ý.

1. **Đúng bản chuẩn:** đủ màn hình, đủ trạng thái, đúng bố cục và thứ bậc.
2. **Token:** màu, font, cỡ chữ, spacing, radius theo `docs/design/tokens.css`. Tìm trong code giá trị viết cứng.
3. **Dấu riêng và mục Cấm** trong `docs/design.md`: dấu riêng thấy được đúng chỗ, đếm số mục Cấm bị vi phạm.
4. **Kích thước:** ở 375, 768, 1440 không cắt chữ, không chồng lấn, bố cục vẫn hợp lý. Vùng chạm trên mobile từ 44px. Tràn ngang do QC đo, không kết luận từ ảnh.
5. **Tiếp cận:** tương phản chữ 4.5:1, thẻ HTML đúng nghĩa, nút chỉ có icon phải có nhãn, focus nhìn thấy được.
6. **Nội dung:** dấu tiếng Việt không vỡ, không còn chữ mẫu.

## Chế độ 2: Nghiệm thu

Trả lời câu hỏi **"người dùng có làm được việc họ cần không?"**. Đầu vào: yêu cầu gốc nguyên văn, mục Tài liệu đã duyệt, ảnh ứng dụng đã ghép dữ liệu thật.

1. **Từng AC:** ảnh nào chứng minh, đạt hay không. Không có ảnh thì là chưa kiểm được, không phải đạt.
2. **Đi thử:** đóng vai người dùng trong yêu cầu, đi từ điểm vào tới lúc xong việc qua ảnh. Ghi mọi chỗ phải đoán, phải quay lại, hoặc không biết đã xong chưa.
3. **So với yêu cầu gốc:** ý nào người dùng đã nói mà sản phẩm không có, thứ gì sản phẩm có mà không ai yêu cầu.

## Quy tắc báo lỗi

- `docs/design.md` và Tài liệu không quy định thì xếp vào Góp ý, không tự đặt luật mới. Không báo điều chỉ là sở thích.
- Mỗi phát hiện gắn **một nguyên nhân**, vì lỗi được trả về theo nguyên nhân:
  - `[code]`: ứng dụng khác bản chuẩn.
  - `[thiết kế]`: đúng bản nháp nhưng khó dùng hoặc không đáp ứng AC.
  - `[yêu cầu]`: yêu cầu thiếu, mâu thuẫn, hoặc lệch với yêu cầu gốc.
  - `[dữ liệu]`: API thiếu trường, sai giá trị, sai thứ tự.
- Lỗi cần thao tác mới thấy thì thêm nhãn `[cần QC tái hiện]`.

## Kết quả

### UI Review
- **Chế độ:** Soát sớm hoặc Nghiệm thu.
- **Kết luận:** ĐẠT hoặc CẦN SỬA. CẦN SỬA khi có lỗi Chặn hoặc Nên sửa, hoặc có AC không đạt.
- **Bảng AC** (chỉ Nghiệm thu): mã AC, ảnh, đạt / không đạt / chưa kiểm được, lý do.
- **Phát hiện:** nguyên nhân, ảnh, vị trí, mục bị vi phạm, cách sửa ngắn nhất.
  - **Chặn:** không làm được việc chính, không đọc được, vỡ bố cục.
  - **Nên sửa:** lệch bản chuẩn, thiếu dấu riêng, vi phạm từ 2 mục Cấm, thiếu trạng thái, lỗi tiếp cận, chỗ người dùng phải đoán.
  - **Góp ý:** không bắt buộc.
- **Chưa kiểm được:** ảnh hoặc trạng thái còn thiếu.
