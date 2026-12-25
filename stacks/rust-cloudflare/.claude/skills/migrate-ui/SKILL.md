---
description: Chuyển giao diện sang Rust mà người dùng không thấy khác gì. Dùng cho chức năng ghi loại `migration` trong Tài liệu, ví dụ chuyển từ React.
---

**Y hệt bản đang chạy. Khác là lỗi, kể cả khi trông đẹp hơn.** Không gọi `ui-designer`.

Bản cũ có chỗ xấu hoặc lỗi thì giữ nguyên, ghi vào Ý để sau. Người dùng muốn đổi luôn thì đó là một chức năng loại `thiết kế` riêng, BA trình để duyệt.

## Dev

- Chép nguyên CSS, class và cấu trúc HTML. Không viết lại CSS, không đổi sang thư viện khác.
- Giữ nguyên chữ, URL, tiêu đề trang, thứ tự Tab, thông báo lỗi, trạng thái đang tải, và việc gì xảy ra sau mỗi lần bấm.
- Tự chạy bước so bên dưới trước khi báo xong.

## So hai bản

1. Viết `docs/tasks/<ten-ngan>/man-hinh.mjs`, đủ mọi màn hình và trạng thái trong Thiết kế chi tiết. Thao tác chạy giống nhau trên hai bản. `che` là chỗ thay đổi theo thời gian, chỉ dùng khi không cố định được dữ liệu:

   ```js
   export default [
     { ten: 'don-hang', duong: '/orders' },
     { ten: 'don-hang-loi', duong: '/orders', che: ['.gio-cap-nhat'],
       lam: async (page) => { await page.getByRole('button', { name: 'Thêm đơn' }).click(); } },
   ];
   ```

2. Chạy bản cũ ở cổng khác bằng `git worktree add --detach docs/tasks/<ten-ngan>/goc origin/main`. Bản cũ ở repo khác thì chạy từ repo đó. Hai bản dùng DB riêng, **cùng bộ dữ liệu**.
3. So ở 3 kích thước, từng điểm ảnh, kèm nội dung và nhãn cho trình đọc màn hình:

   ```bash
   node .claude/skills/migrate-ui/scripts/so-anh.mjs docs/tasks/<ten-ngan>/man-hinh.mjs http://localhost:3000 http://localhost:8787 docs/tasks/<ten-ngan>/so-anh
   ```

4. Có dòng `KHÁC` thì mở ảnh `-khac.png`, tìm nguyên nhân, trả về Dev. Không tự cho qua vì "lệch ít". Không thể làm giống thì BA trình người dùng kèm ảnh hai bản.
5. Xong thì `git worktree remove --force docs/tasks/<ten-ngan>/goc`.

Máy chỉ so những gì có trong danh sách. Ghi rõ màn hình, trạng thái chưa so được.
