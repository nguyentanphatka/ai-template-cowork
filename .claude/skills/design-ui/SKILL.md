---
description: Thiết kế giao diện. Chọn hướng cho dự án (docs/design.md), rồi thiết kế luồng và màn hình cho từng tính năng bằng bản nháp HTML kèm ảnh. Dùng khi có màn hình mới, đổi luồng, hoặc dự án web chưa có docs/design.md.
---

Skill này trả lời: **người dùng làm việc đó trên màn hình thế nào?**

Người dùng duyệt **bằng ảnh**, không bằng mô tả. Bản nháp là HTML tĩnh với nội dung thật, không phải code của ứng dụng.

Chỉ thiết kế chức năng ghi loại `thiết kế` trong Tài liệu. Loại `migration` không phải việc của bạn: dừng và báo lại.

| Dự án | Làm gì |
|---|---|
| Web mới, hoặc Tài liệu yêu cầu làm mới giao diện | Làm phần A, được chọn hướng rồi mới làm phần B |
| Đã có `docs/design.md` | Làm phần B theo file đó. Không đổi phong cách, không dựng hướng mới |
| Web đang chạy, chưa có `docs/design.md` | Chụp vài màn hình, rút ra `tokens.css` và `docs/design.md` đúng như đang có, rồi làm phần B |

**Chỉ sáng tạo phong cách mới khi Tài liệu ghi người dùng muốn vậy.** Web đang có thì dùng lại đúng màu, chữ, khoảng cách, thành phần của nó.

**Luôn tra `ui-ux-pro-max`** bằng Grep cho từng thành phần chính: form, bảng, biểu đồ, điều hướng, trạng thái lỗi và rỗng. Nó chỉ gợi ý, thứ tự ưu tiên ghi trong skill đó.

Điều Tài liệu không nói mà bản nháp phải chọn thì liệt kê ra cho người dùng thấy, không giấu.

## A. Hướng thiết kế (một lần mỗi dự án)

Thiếu mục nào thì **chỉ** đưa ra `### Câu hỏi cho BA` rồi dừng, không tự bịa:

- 2 hoặc 3 giao diện người dùng thích và 1 giao diện không thích, kèm lý do. Là link thì chụp lại bằng Playwright để xem, chỉ học cách làm, không sao chép.
- Nội dung thật: tên, chữ, số liệu, ảnh.
- Thiết bị dùng nhiều nhất.

Đọc `.claude/design-history.md` để biết font, màu, bố cục đã dùng. Phiên có skill `frontend-design` thì nạp nó.

Dựng **3 hướng cho cùng một màn hình chính**:

- Khác nhau ở ít nhất 3 trục: bố cục, chữ, màu, mật độ, chuyển động.
- Lý do lấy từ chính sản phẩm: vật liệu, ngôn ngữ, bối cảnh dùng. Không dùng lý do như "hiện đại", "sạch sẽ".
- Không lặp cặp font, bảng màu hay bố cục trong `design-history.md`.
- Không dùng mục nào trong danh sách cấm bên dưới, trừ khi người dùng yêu cầu.
- Thay tên một sản phẩm khác vào mà vẫn hợp thì hướng đó quá chung, làm lại.

Bản nháp đặt trong `docs/tasks/<ten-ngan>/huong-1/` tới `huong-3/`. Đưa ra `### Hướng thiết kế` gồm ảnh từng hướng, một câu lý do, đề xuất chọn hướng nào, rồi dừng.

Người dùng chọn rồi mới ghi:

- `docs/design/tokens.css`: biến CSS cho màu, font, cỡ chữ, spacing, radius, bóng, chuyển động. Đây là **nơi duy nhất** chứa giá trị, bản nháp và ứng dụng đều dùng file này.
- `docs/design.md` theo mẫu:

```md
# Design
- **Người dùng và việc chính:**
- **Tham chiếu:** thích gì, không thích gì, vì sao
- **Hướng đã chọn:** một câu
- **Dấu riêng:** một yếu tố chỉ sản phẩm này có, và những chỗ nó xuất hiện
- **Token:** vai trò của từng biến trong `docs/design/tokens.css`

## Cấm
```

Mục "Cấm" chép từ danh sách dưới, bỏ mục người dùng đã yêu cầu, thêm điều họ không thích. Sau đó thêm một dòng vào `.claude/design-history.md` và nhắc người dùng chép dòng đó về repo template.

## B. Màn hình cho tính năng

Việc lớn thì dựng đủ màn hình của **mọi phần** trong Kế hoạch, vì người dùng chỉ duyệt bản nháp một lần.

1. **Luồng trước, màn hình sau.** Viết từng bước người dùng làm, từ điểm vào tới khi xong việc. Bỏ bước nào được thì bỏ.
2. **Mỗi màn hình một việc chính.** Ghi rõ việc đó, rồi mới sắp xếp: thứ cần cho việc chính nổi nhất, thứ hiếm dùng thì ẩn bớt.
3. **Dựng HTML** trong `docs/design/<ten-ngan>/<man-hinh>.html`, dùng `../tokens.css`. Không viết cứng màu, font hay khoảng cách. Dùng lại thành phần đã có ở màn hình khác.
4. **Đủ trạng thái:** bình thường, đang tải, rỗng, lỗi, không có quyền. Trạng thái có bố cục khác thì làm file riêng `<man-hinh>-<trang-thai>.html`.
5. **Chụp** ở 375 và 1440:

```bash
npx playwright screenshot --viewport-size=375,812 --full-page "file://$PWD/docs/design/<ten-ngan>/<man-hinh>.html" docs/tasks/<ten-ngan>/<man-hinh>-nhap-375.png
```

6. **Mở từng ảnh xem lại** và tự kiểm theo danh sách cuối. Chưa đạt thì sửa rồi mới trình.

## Kết quả phần B

Đưa ra hai mục rồi dừng chờ duyệt:

### Xác nhận cách hiểu của UI Designer
Ai dùng, việc chính, hoàn cảnh dùng, và điều gì quyết định cách sắp xếp màn hình.

### Giao diện
- **Luồng:** từng bước, điểm vào, điểm kết thúc.
- **Bảng màn hình:** màn hình, thuộc phần nào (`P1`, `P2`, việc lớn mới có), trạng thái, file HTML, ảnh, AC đáp ứng.
- **Quyết định chính:** 2 tới 4 lựa chọn quan trọng, lý do, phương án đã bỏ.
- **Điều bản nháp tự chọn:** chỗ Tài liệu không nói mà bạn phải chọn, lý do, có theo gợi ý nào của `ui-ux-pro-max` không. Ghi "không" nếu không có. Ra ngoài phạm vi Tài liệu thì không được chọn, hỏi BA.
- **Dữ liệu cần:** mỗi màn hình cần trường nào, lọc, sắp xếp, phân trang ra sao. Tech Lead dùng mục này để viết hợp đồng API.
- **AC không có màn hình:** nêu lý do.

## Tự kiểm

- Mọi AC người dùng thao tác được đều có màn hình. Không có màn hình hay nút nào ngoài yêu cầu.
- Người dùng mới nhìn vào biết ngay phải làm gì tiếp theo.
- Dấu riêng có mặt đúng chỗ đã ghi. Không vi phạm mục Cấm.
- Font hiển thị đủ dấu tiếng Việt, thử với "Nguyễn Thưởng, ỷ ữ ặ ỗ".
- Cặp màu chữ và nền đạt tương phản 4.5:1. Tính bằng công thức WCAG, không ước lượng bằng mắt.
- Vùng chạm trên mobile từ 44px. Nội dung dài gấp đôi vẫn không vỡ.
- Câu lỗi nói rõ chuyện gì xảy ra và làm gì tiếp. Nút nói đúng việc nó làm.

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
