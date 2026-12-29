---
description: Kho tra cứu UI/UX gồm luật UX, tiếp cận, biểu đồ, font, icon. Dùng cùng design-ui khi thiết kế và cùng ui-ux-review khi soát. Chỉ để gợi ý, không quyết định style.
---

Bản rút gọn của [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 2.15.0, giấy phép MIT. Script và dữ liệu giữ nguyên, đã bỏ phần cho app native. `SKILL.md` này viết riêng cho repo.

## Tra bằng Grep

Mặc định dùng tool Grep, máy nào cũng chạy được. Từ khoá là tiếng Anh. `path` là file trong `.claude/skills/ui-ux-pro-max/data/`, đặt `output_mode: content`, `-i: true`, `-o: true`, `head_limit: 5`.

| Cần gì | File | `pattern` ví dụ |
|---|---|---|
| Luật UX, form, lỗi, trạng thái, tiếp cận | `ux-guidelines.csv` | `^\d+,Forms,.*` hoặc `^\d+,.{0,150}error.*` |
| Chọn loại biểu đồ | `charts.csv` | `^\d+,.{0,150}comparison.{0,250}` |
| Font có đủ dấu tiếng Việt | `google-fonts.csv` | `^[^,]+,Serif,[^,]*,[^,]*,[^,]*editorial[^,]*vietnamese` |
| Icon | `icons.csv` | `^\d+,.{0,80}(find\|filter).{0,150}` |
| Lưu ý theo framework | `stacks/react.csv`, `nextjs.csv`, `vue.csv`, `html-tailwind.csv`... | `^\d+,.{0,150}error.{0,200}` |

- Nhóm trong `ux-guidelines.csv`: Navigation, Animation, Layout, Touch, Interaction, Accessibility, Performance, Forms, Responsive, Typography, Feedback, Content, Search.
- Mỗi dòng là một luật. Cột của luật UX: số, nhóm, vấn đề, nền tảng, mô tả, nên, không nên, code tốt, code xấu, mức độ. File khác thì đọc dòng 1 để biết tên cột.
- **Dòng dài quá 500 ký tự thì Grep giấu nội dung.** Vì vậy cần `-o` và số giới hạn như `.{0,250}`. Dấu `\|` trong bảng khi gõ chỉ là `|`.
- **Luôn đặt `head_limit`.** Không đọc cả file: `google-fonts.csv` nặng khoảng 750 KB.
- Kết quả xếp theo thứ tự trong file, không theo độ hợp. Font xếp theo bảng chữ cái, nên thêm từ tả phong cách để không lấy mãi mấy font đầu.

Bảng luật đầy đủ nằm ở `references/quick-reference.md`, chỉ đọc mục đang cần.

## Tra bằng script, tuỳ chọn

Máy có sẵn Python 3 thì dùng được, kết quả xếp theo độ hợp. Chưa có thì dùng Grep, không tự cài.

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<2 tới 5 từ tiếng Anh>" --domain <domain> -n 3
```

Domain: `ux`, `chart`, `google-fonts` (thêm từ `vietnamese`), `icons`. Theo framework thì thay `--domain` bằng `--stack react`, `nextjs`, `vue`, `html-tailwind`...

## Không được làm

- **Mâu thuẫn thì theo thứ tự:** lời người dùng, Tài liệu và `docs/design.md`, danh sách cấm trong `design-ui`, rồi mới tới kho này.
- **Không dùng `styles.csv`, `colors.csv`, `landing.csv`, `products.csv`, hay `--design-system`, `--domain style`, `color`, `landing`, `product` để chốt style.** Cùng câu tra luôn ra cùng kết quả nên các dự án sẽ giống nhau, và dễ lạc đề: tra "order management table dense" thì ra kiểu nhà hàng, nền hồng. Được xem để biết kiểu phổ biến mà tránh.
- **Không dùng `--persist`:** nó tạo thêm `MASTER.md`, trong khi nguồn chuẩn là `docs/design.md`.
- Kết quả lạc đề thì đổi từ khoá một lần. Vẫn lạc thì bỏ, không cố áp vào.
