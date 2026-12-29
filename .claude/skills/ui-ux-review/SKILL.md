---
description: Lượt Giao diện của QC. Chụp, đo và soát UI/UX trên ứng dụng đang chạy, gồm trạng thái, kích thước, tiếp cận, đồng nhất, phản hồi. Bắt buộc khi thay đổi có giao diện.
---

Trả lời câu hỏi **"giao diện chạy thật có đạt chuẩn UI/UX không?"**. Đúng bản nháp hay không là việc của `ui-reviewer`. Có thể được giao khi FE vừa xong và còn dùng dữ liệu giả. Chỉ kiểm ở local, không sửa code. Ảnh và script tạm đặt trong `docs/tasks/<ten-ngan>/`.

**Chức năng loại `migration`:** so hai bản theo `.claude/skills/migrate-ui/SKILL.md`, khác là lỗi. Lỗi có sẵn ở bản cũ thì ghi vào Ý để sau, không tính là lỗi.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ chụp, đo và soát màn hình có lỗi đã báo, cùng màn hình và AC dùng chung file vừa sửa. Test tự động vẫn chạy hết.

## 1. Chụp và đo

Viết `docs/tasks/<ten-ngan>/man-hinh.mjs`, mỗi dòng một màn hình hoặc trạng thái: `{ ten, duong, lam: async (page) => {} }`. Đủ bình thường, rỗng, lỗi, menu mở, nội dung dài có dấu tiếng Việt.

- Việc lớn: chỉ soát màn hình của Phần được giao và các phần đã xong, theo cột phần trong Bảng màn hình, không có bảng thì theo AC của phần. Màn hình của phần sau không tính là thiếu, kể cả thành phần của phần sau trên màn hình đang soát.
- Màn hình của việc đang chờ duyệt Bổ sung thì ghi "chờ Bổ sung", của việc đã duyệt tách thì ghi "đã tách", không tính là lỗi.

```bash
node .claude/skills/ui-ux-review/scripts/do-ui.mjs docs/tasks/<ten-ngan>/man-hinh.mjs http://localhost:3000 docs/tasks/<ten-ngan>/anh
```

Script chụp ở 375, 768, 1440 và đo: tràn ngang, vùng chạm dưới 44px, tương phản, chữ dưới 12px, thiếu nhãn, đi bằng Tab, focus không thấy, lỗi console, số kiểu nút và ô nhập. Đó là số đo, bạn kết luận. Playwright chưa cài thì hỏi Tech Lead, không tự thêm.

## 2. Soát phần máy không đo được

- **Trạng thái:** hover, đang tải, bị khoá, thành công. Mạng chậm thì có báo đang chạy không, bấm hai lần thì sao.
- **Kích thước:** chữ bị cắt, chồng lấn, bảng dài trên điện thoại.
- **Tiếp cận:** thẻ HTML đúng nghĩa, ví dụ nút là `button`, danh sách là `ul`, bảng có tiêu đề cột.
- **Bàn phím:** đi hết luồng chính không dùng chuột. Mở hộp thoại thì focus vào trong, đóng thì về chỗ cũ.
- **Đồng nhất:** cùng một việc thì cùng kiểu nút, form, khoảng cách, cách gọi tên. Tìm trong code giá trị không lấy từ `docs/design/tokens.css`.
- **Phản hồi:** câu lỗi nói chuyện gì xảy ra và làm gì tiếp, nằm cạnh chỗ sai, không mất dữ liệu đã nhập.

Chưa chắc luật thì dùng Grep tra một từ khoá tiếng Anh, ví dụ `focus`, trong `.claude/skills/ui-ux-pro-max/data/ux-guidelines.csv`: `output_mode` là `content`, bật `-i`, `head_limit` là 5.

## Kết quả

### QC giao diện
- **Kết luận:** ĐẠT hoặc KHÔNG ĐẠT. Còn lỗi Chặn hoặc Nên sửa là KHÔNG ĐẠT.
- **Ảnh:** đường dẫn, màn hình, kích thước, trạng thái.
- **Lỗi:** mỗi lỗi có số đo hoặc ảnh, `file:dòng`, cách sửa ngắn nhất. Gắn `[code]`, hoặc `[thiết kế]` khi bản nháp đã duyệt cũng sai như vậy.
  - **Chặn:** không làm được việc chính, không đọc được, vỡ bố cục.
  - **Nên sửa:** thiếu trạng thái, lỗi tiếp cận, vùng chạm nhỏ, không đồng nhất.
  - **Góp ý:** sở thích, không có luật nào bị vi phạm.
- **Chưa kiểm được:** nêu lý do.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.

## Tự kiểm

- Đã mở xem từng ảnh, không chỉ đọc số đo của script.
