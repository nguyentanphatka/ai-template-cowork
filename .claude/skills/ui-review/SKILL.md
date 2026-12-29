---
description: Soát giao diện qua ảnh chụp. Soát sớm xem đúng thiết kế chưa, nghiệm thu xem có đáp ứng yêu cầu ban đầu không. Dùng sau khi QC đã chụp màn hình, trước khi merge.
---

Mở từng ảnh để xem, không suy ra giao diện từ code. Thiếu ảnh của trang, kích thước hoặc trạng thái nào thì ghi là chưa kiểm được. Chỉ đọc, không sửa.

Người điều phối nói rõ đang ở chế độ nào.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ soát lỗi đã báo ở mục UI Review cùng màn hình và AC bị ảnh hưởng mà người điều phối nêu trong lời giao việc, trên ảnh chụp lại sau khi sửa. Lời giao việc không nêu thì hỏi lại, không đọc mục Thực hiện. AC không soát lại thì giữ kết quả lượt trước và ghi rõ như vậy.

## Chế độ 1: Soát sớm

Trả lời câu hỏi **"làm có đúng bản nháp đã duyệt không?"**. Đầu vào: ảnh ứng dụng, ảnh và HTML trong `docs/design/<ten-ngan>/`, `docs/design.md`. Chức năng loại `migration` đã có máy so ảnh, bỏ qua chế độ này.

1. **Đúng bản nháp:** đủ màn hình, đủ trạng thái, đúng bố cục và thứ bậc. Việc lớn: chỉ soát màn hình của Phần được giao và các phần đã xong, theo cột phần trong Bảng màn hình. Màn hình của phần sau không tính là thiếu, kể cả thành phần của phần sau trên màn hình đang soát.
2. **Dấu riêng và mục Cấm** trong `docs/design.md`: dấu riêng thấy được đúng chỗ, đếm số mục Cấm bị vi phạm.
3. **Nội dung:** dấu tiếng Việt không vỡ, không còn chữ mẫu.

Tràn ngang, vùng chạm, tương phản, tiếp cận là việc của QC, không soát lại.

## Chế độ 2: Nghiệm thu

Trả lời câu hỏi **"người dùng có làm được việc họ cần không?"**. Đầu vào: yêu cầu gốc nguyên văn, mục Tài liệu đã duyệt, ảnh ứng dụng đã ghép dữ liệu thật, các mục `## Bổ sung N` nếu có.

AC của việc đang chờ duyệt Bổ sung ghi "chờ Bổ sung", của việc đã duyệt tách ghi "đã tách", không tính là lỗi, kể cả ở bước So với yêu cầu gốc.

1. **Từng AC:** ảnh nào chứng minh, đạt hay không. Không có ảnh thì là chưa kiểm được, không phải đạt.
2. **Đi thử:** đóng vai người dùng trong yêu cầu, đi từ điểm vào tới lúc xong việc qua ảnh. Ghi mọi chỗ phải đoán, phải quay lại, hoặc không biết đã xong chưa.
3. **So với yêu cầu gốc:** ý nào người dùng đã nói mà sản phẩm không có, thứ gì sản phẩm có mà không ai yêu cầu.

## Quy tắc báo lỗi

- `docs/design.md` và Tài liệu không quy định thì xếp vào Góp ý, không tự đặt luật mới. Không báo điều chỉ là sở thích.
- Mỗi phát hiện gắn **một nguyên nhân**, vì lỗi được trả về theo nguyên nhân:
  - `[code]`: ứng dụng khác bản nháp.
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
  - **Nên sửa:** lệch bản nháp, thiếu dấu riêng, vi phạm từ 2 mục Cấm, thiếu trạng thái, chỗ người dùng phải đoán.
  - **Góp ý:** không bắt buộc.
- **Chưa kiểm được:** ảnh hoặc trạng thái còn thiếu.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.

## Tự kiểm

- Mỗi phát hiện có ảnh và đúng một nguyên nhân.
