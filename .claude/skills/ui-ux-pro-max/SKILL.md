---
description: Kho tra cứu UI/UX gồm luật UX, tiếp cận, biểu đồ, font, icon. Dùng cùng design-ui khi thiết kế và cùng ui-ux-review khi soát. Chỉ để gợi ý, không quyết định style.
---

Bản rút gọn của [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 2.15.0, giấy phép MIT. Script và dữ liệu giữ nguyên, đã bỏ phần cho app native. `SKILL.md` này viết riêng cho repo.

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<2 tới 5 từ tiếng Anh>" --domain <domain> -n 3
```

| Cần gì | Domain |
|---|---|
| Luật UX, form, lỗi, trạng thái, tiếp cận | `ux` |
| Chọn loại biểu đồ | `chart` |
| Font có đủ dấu tiếng Việt, thêm từ `vietnamese` | `google-fonts` |
| Icon | `icons` |
| Lưu ý theo framework | thay `--domain` bằng `--stack react`, `nextjs`, `vue`, `html-tailwind`... |

Bảng luật đầy đủ nằm ở `references/quick-reference.md`, chỉ đọc mục đang cần.

- **Mâu thuẫn thì theo thứ tự:** lời người dùng, Tài liệu và `docs/design.md`, danh sách cấm trong `design-ui`, rồi mới tới kho này.
- **Không dùng `--design-system`, `--domain style`, `color`, `landing` hay `product` để chốt style.** Cùng câu tra luôn ra cùng kết quả nên các dự án sẽ giống nhau, và dễ lạc đề: tra "order management table dense" thì ra kiểu nhà hàng, nền hồng. Được xem để biết kiểu phổ biến mà tránh.
- **Không dùng `--persist`:** nó tạo thêm `MASTER.md`, trong khi nguồn chuẩn là `docs/design.md`.
- Kết quả lạc đề thì đổi từ khoá một lần. Vẫn lạc thì bỏ, không cố áp vào.
- Máy chưa có Python 3 thì đọc `references/quick-reference.md`, không tự cài.
