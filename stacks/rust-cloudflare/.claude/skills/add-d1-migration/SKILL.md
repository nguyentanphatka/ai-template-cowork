---
description: Tạo và kiểm tra migration cho D1. Dùng khi thêm hoặc đổi bảng, cột, index.
---

1. Đọc các file trong `migrations/` để nắm schema hiện tại.
2. Tạo file: `npx wrangler d1 migrations create DB <ten_ngan>`.
3. Viết SQL. Thêm index cho cột dùng trong `WHERE` hoặc `JOIN`, vì D1 tính hạn mức theo số row quét.
4. Không sửa migration đã commit. Muốn đổi thì tạo migration mới.
5. Nếu xoá hoặc đổi kiểu cột, dừng lại nêu rủi ro mất dữ liệu và chờ duyệt.
6. Chạy `npx wrangler d1 migrations apply DB --local`, rồi chạy test.
7. Cập nhật struct Rust tương ứng.
8. Không chạy `--remote`. Báo lệnh để người phụ trách tự chạy.
