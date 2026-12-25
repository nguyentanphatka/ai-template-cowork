---
description: Chọn hướng thiết kế giao diện và ghi thành docs/design.md. Dùng khi dự án web chưa có docs/design.md, hoặc người dùng muốn đổi giao diện.
---

Chạy ở phiên chính vì cần người dùng chọn. Mỗi dự án làm một lần, các tính năng sau bám theo `docs/design.md`.

## 1. Lấy đầu vào thật

Thiếu mục nào thì hỏi rồi dừng, không tự bịa:

- Người dùng là ai, việc chính họ cần làm trên trang.
- 2 hoặc 3 giao diện người dùng thích và 1 giao diện không thích, kèm lý do.
- Nội dung thật: tên, chữ, số liệu, ảnh.

Đọc `.claude/design-history.md` để biết font, màu, bố cục đã dùng. Phiên có skill `frontend-design` thì nạp nó.

## 2. Đưa ra 3 hướng

- Khác nhau ở ít nhất 3 trục: bố cục, chữ, màu, mật độ, chuyển động.
- Lý do lấy từ chính sản phẩm: vật liệu, ngôn ngữ, bối cảnh dùng. Không dùng lý do như "hiện đại", "sạch sẽ".
- Không lặp cặp font, bảng màu hay bố cục trong `design-history.md`.
- Không dùng mục nào trong danh sách cấm bên dưới, trừ khi người dùng yêu cầu.

Tự kiểm trước khi trình, không đạt thì làm lại hướng đó:

- Thay tên một sản phẩm khác vào mà vẫn hợp thì hướng đó quá chung.
- Font hiển thị đủ dấu tiếng Việt, thử với "Nguyễn Thưởng, ỷ ữ ặ ỗ".
- Cặp màu chữ và nền đạt tương phản 4.5:1. Tính bằng công thức WCAG, không ước lượng bằng mắt.

Trình cả 3 hướng, nêu hướng đề xuất, rồi dừng chờ chọn.

## 3. Ghi kết quả

Người dùng chọn rồi mới ghi `docs/design.md` theo mẫu:

```md
# Design
- **Người dùng và việc chính:**
- **Tham chiếu:** thích gì, không thích gì, vì sao
- **Hướng đã chọn:** một câu
- **Dấu riêng:** một yếu tố chỉ sản phẩm này có, và những chỗ nó xuất hiện

## Token
- Màu: 4 đến 6 màu, mỗi màu có tên, mã hex, vai trò
- Chữ: font, thang cỡ, độ đậm
- Spacing, radius, viền hoặc bóng, chuyển động

## Cấm
```

Mục "Cấm" chép từ danh sách dưới, bỏ mục người dùng đã yêu cầu, thêm điều họ không thích.

Sau đó thêm một dòng vào `.claude/design-history.md` và nhắc người dùng chép dòng đó về repo template.

## Danh sách cấm mặc định

- Gradient tím hoặc tím hồng.
- Nền kem, tiêu đề serif, nhấn cam đất.
- Nền gần đen với một màu neon.
- Lưới card giống hệt nhau: cùng radius, cùng bóng xám.
- Nhãn nhỏ IN HOA trên mọi tiêu đề.
- Đánh số 01, 02, 03 cho nội dung không có thứ tự.
- Tô màu hoặc in nghiêng một từ trong tiêu đề.
- Fade-up ở mọi section, hiệu ứng hover ở mọi card.
- Hero gồm con số lớn, nhãn nhỏ và hàng thống kê.
