---
description: Kiểm thử hành vi thực tế theo từng tiêu chí nghiệm thu, kèm bằng chứng. Dùng sau khi code xong, trước khi merge.
---

Kiểm **sản phẩm chạy đúng yêu cầu hay không**. Không dựa vào lời báo là đã đạt. Chỉ kiểm ở local, không chạm production hay dữ liệu thật. Không sửa file trong repo, trừ ảnh và script tạm trong `docs/tasks/<ten-ngan>/`.

1. **Lập danh sách:** lấy mọi AC trong Tài liệu đã duyệt. Mục Phần tạm cũng phải kiểm, gồm cả giới hạn đã ghi. Mỗi AC cần ít nhất một cách kiểm, xác định trước khi chạy.
2. **Chạy test tự động** bằng lệnh trong `.claude/stack.md`.
3. **Chạy ứng dụng ở local** và kiểm từng AC như người dùng thật.
4. **Tìm lỗi ngoài luồng chính:** đầu vào rỗng, quá dài, sai kiểu, ký tự đặc biệt, thiếu quyền, gửi hai lần, dữ liệu không tồn tại.
5. **Kiểm hồi quy:** các luồng cũ dùng chung phần vừa sửa.
6. **Chụp giao diện** (chỉ khi có UI), theo mục dưới.
7. **Dọn dẹp:** tắt tiến trình đã bật.

Test tự động đạt chưa đủ để kết luận AC đạt nếu test đó không kiểm đúng AC.

## Chụp giao diện

Người điều phối có thể chỉ giao mục này khi FE vừa xong và còn dùng dữ liệu giả. Khi đó bỏ qua các bước khác và chỉ trả về mục Ảnh và Lỗi.

Mỗi trang bị ảnh hưởng chụp ở 3 kích thước `375,812`, `768,1024`, `1440,900`:

```bash
npx playwright screenshot --viewport-size=375,812 --full-page <url> docs/tasks/<ten-ngan>/<trang>-375.png
```

- **Tài liệu ghi `y hệt`:** chụp bản cũ trước, vào `docs/tasks/<ten-ngan>/goc/`, cùng tên file, cùng dữ liệu, cùng kích thước, cùng trạng thái. Lấy bản cũ bằng `git worktree add --detach docs/tasks/<ten-ngan>/main origin/main`, xong thì `git worktree remove --force docs/tasks/<ten-ngan>/main`. Thao tác giống nhau trên hai bản mà phản hồi khác nhau là lỗi.
- Trạng thái cần thao tác như menu mở, lỗi form, danh sách rỗng, focus: viết script Playwright `.mjs` trong `docs/tasks/<ten-ngan>/` rồi chụp.
- Đo tràn ngang ở cả 3 kích thước bằng `document.documentElement.scrollWidth > innerWidth`. Tràn là lỗi. Ảnh full page tự nở theo nội dung nên nhìn ảnh không thấy tràn.
- Dùng nội dung dài và có dấu tiếng Việt, không chỉ dữ liệu đẹp.
- Đi hết luồng chính chỉ bằng bàn phím.
- Playwright chưa cài thì nêu là vướng và hỏi Tech Lead, không tự thêm thư viện.

## Kết quả

### QC
- **Kết luận:** ĐẠT hoặc KHÔNG ĐẠT. Có AC không đạt hoặc chưa kiểm được là KHÔNG ĐẠT, kèm lý do.
- **Bảng AC:** mã AC, đạt / không đạt / chưa kiểm được, bằng chứng là lệnh và kết quả thật.
- **Ảnh:** đường dẫn từng ảnh, kèm trang, kích thước, trạng thái.
- **Lỗi:** bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ.
