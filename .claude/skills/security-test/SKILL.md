---
description: Kiểm bảo mật trên ứng dụng của dự án đang chạy ở local, kèm bằng chứng. Dùng sau khi QC đạt, khi thay đổi chạm đăng nhập, quyền, input từ ngoài, upload, API hoặc thư viện.
---

Trả lời câu hỏi **"có ai xem, sửa hoặc làm được điều họ không được phép không?"**.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ thử lại lỗi đã báo và các ca của endpoint, form dùng chung file vừa sửa. Lệnh quét thư viện và quét key vẫn chạy hết.

## Giới hạn

- Chỉ kiểm ứng dụng của dự án này, ở local hoặc staging ghi trong `.claude/stack.md`. Không chạm production, không gửi request tới hệ thống của bên khác.
- Chỉ dùng tài khoản và dữ liệu giả. Dừng ở mức đủ chứng minh có lỗi, không trích xuất dữ liệu.
- Không làm nghẽn hệ thống. Kiểm giới hạn tần suất thì dừng ở khoảng 20 request.
- Che token, cookie và mật khẩu trong báo cáo.

## 1. Lập danh sách

Từ diff của nhánh, liệt kê endpoint, form, upload và tham số bị ảnh hưởng. Ghi ai được phép dùng, theo Tài liệu đã duyệt. Tài liệu không nói rõ ai được phép thì hỏi BA.

Chuẩn bị tài khoản test: A và B cùng quyền thường, C quyền cao hơn.

## 2. Phân quyền

Quan trọng nhất, vì công cụ quét tự động ít khi bắt được. Với mỗi endpoint:

| Ca | Mong đợi |
|---|---|
| Không có token, token sai, token hết hạn | 401 |
| A gọi chức năng của C | 403 |
| A đọc, sửa, xoá dữ liệu của B bằng cách đổi ID | 403 hoặc 404, dữ liệu của B không đổi |
| A gửi thêm trường như `role`, `ownerId`, `price` | Bị bỏ qua hoặc từ chối |
| A xem danh sách, tìm kiếm, xuất file | Không có dữ liệu của B |

## 3. Input

- **SQL:** thêm dấu nháy đơn và điều kiện luôn đúng vào tham số. Kết quả không đổi khác thường, không lộ lỗi SQL.
- **XSS:** lưu chuỗi có thẻ HTML rồi mở lại trang. Chuỗi phải hiện nguyên văn, không chạy.
- **Upload:** sai loại, đổi đuôi, quá lớn, tên file có `../`.
- **URL do người dùng nhập mà server gọi tới:** phải chặn địa chỉ nội bộ.
- **Dữ liệu lạ:** quá dài, sai kiểu, JSON hỏng. Trả 4xx, không trả 500 hay stack trace.

## 4. Phiên và cấu hình

- Cookie phiên có `HttpOnly`, `Secure`, `SameSite`. Đăng xuất xong token cũ không dùng được nữa.
- Dùng cookie để xác thực thì request thay đổi dữ liệu phải chống CSRF.
- CORS không trả lại `Origin` tuỳ ý kèm `Access-Control-Allow-Credentials: true`.
- Có `Content-Security-Policy`, `X-Content-Type-Options`, và HSTS khi chạy HTTPS.
- Đăng nhập, OTP, quên mật khẩu có giới hạn số lần thử, và không để lộ tài khoản nào tồn tại.
- Log và response không chứa mật khẩu, token, dữ liệu cá nhân thừa.

## 5. Thư viện và key

- Chạy lệnh quét thư viện trong `.claude/stack.md`. Chỉ tính lỗi mức High trở lên. Chưa có công cụ thì ghi là chưa kiểm được, không tự cài.
- Quét key trong mọi commit và thay đổi chưa commit của nhánh. Mã thoát 2 là có key:

```bash
(git log -p origin/main..HEAD; git diff origin/main) | grep '^+' | bash .claude/hooks/block-secrets.sh
```

## Kết quả

Lỗi suy ra từ code mà chưa thử được thì ghi "chưa tái hiện", không tính vào kết luận.

### Security
- **Kết luận:** ĐẠT hoặc CẦN SỬA. Có lỗi Cao hoặc Trung bình là CẦN SỬA.
- **Bảng phân quyền:** endpoint, ca kiểm, mong đợi, thực tế.
- **Phát hiện:** mức, `file:dòng`, request và response đã che thông tin nhạy cảm, ảnh hưởng, cách sửa ngắn nhất.
  - **Cao:** xem hoặc sửa dữ liệu người khác, vượt quyền, chèn được SQL hoặc script, lộ key.
  - **Trung bình:** thiếu chống CSRF, thiếu giới hạn số lần thử, lộ stack trace, thư viện có lỗi mức High.
  - **Thấp:** thiếu header, không bắt buộc sửa ngay.
- **Chưa kiểm được:** nêu lý do.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.

## Tự kiểm

- Mỗi phát hiện có request và response thật, đã che token, cookie, mật khẩu.
