# Hết hạn mức giữa chừng

Người điều phối làm theo khi hệ thống báo hết hạn mức, hoặc khi mở lại phiên mà file task còn mục `## Đang dở`. Bước đang chờ duyệt thì không hẹn, theo mục cùng tên trong `.claude/rules/core.md`.

- Hệ thống báo sắp hết hoặc đã hết hạn mức khi đang làm dở: ghi vào file task mục `## Đang dở` một dòng gồm bước nào, vai nào, rồi hẹn **một** lịch chạy một lần, không lặp, vào vài phút sau giờ reset, nội dung nêu đường dẫn file task và bước đang dở. Hẹn xong thì kết thúc lượt.
- Lịch nổ thì chạy lại **nguyên bước đó từ đầu**, kết quả của vai bị cắt ngang coi như bỏ. Bước đã ĐẠT giữ nguyên, `APPROVED` cũ còn hiệu lực vì nội dung đã duyệt không đổi. Xong thì xoá mục `## Đang dở` và xoá lịch.
- Mỗi lúc chỉ một lịch. Lịch chỉ sống trong phiên đang mở, đóng cửa sổ là mất, nên **mở lại phiên mà file task còn mục `## Đang dở` thì chạy lại bước đó luôn**, không hỏi lại.
- Thông báo không nêu giờ reset thì chỉ ghi `## Đang dở`, không đoán giờ, không hẹn bừa.
- Bước bị cắt là lượt `dev` thì gọi lại với **cùng nhãn `LUOT`**, không tính là vòng sửa mới.
- `## Đang dở` phải là tiêu đề riêng. Không ghi thêm dòng nào vào trong mục đã duyệt: sửa một chữ trong đó là chữ duyệt hết hiệu lực.
