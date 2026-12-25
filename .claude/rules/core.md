# Quy tắc chung

- Theo YAGNI, KISS, DRY. Không viết code cho nhu cầu chưa có.
- Tính năng mới: dùng skill `feature`. Refactor, sửa lỗi phức tạp hoặc đổi schema: dùng skill `design-solution`. Cả hai đều chờ duyệt trước khi code.
- Xong một tính năng: push nhánh và mở PR vào `main` theo bước Bàn giao của skill `feature`, không cần hỏi lại. Không tự merge, không push thẳng vào `main`. Người dùng duyệt sau.
- Giao diện: theo `docs/design.md` và `docs/design/tokens.css`. Chưa có, hoặc có màn hình mới, thì dùng skill `design-ui` trước khi code UI.
- Việc nhỏ như sửa chữ hoặc lỗi một chỗ: làm thẳng, không gọi agent.
- Không thêm thư viện hoặc framework khi chưa được duyệt.
- Trước khi báo xong: chạy test, lint, build và nêu kết quả thật.

## Secret

Secret gồm key, token, mật khẩu, private key và connection string có mật khẩu.

- Không đọc, in ra, ghi vào code hay log, hoặc gửi secret ra ngoài. Cần giá trị thật thì nhờ người dùng tự điền vào `.env`.
- Biến mới phải có tên trong `.env.example`, để trống giá trị.
- Test dùng giá trị giả nhìn là biết giả, ví dụ `test-token`.
- Thấy secret thật trong code, log hay hội thoại: dừng, báo vị trí, không chép lại giá trị, đề nghị thu hồi và tạo lại.
- Trước mỗi commit, `git add` xong thì chạy lệnh dưới. Lệnh báo lỗi thì không commit:

```bash
git diff --cached | grep '^+' | bash .claude/hooks/block-secrets.sh
```
