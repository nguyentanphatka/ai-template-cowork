# Mở PR

Thứ tự: commit và push nhánh tính năng, làm retro theo `retro.md` cùng thư mục, rồi mở PR tính năng. Retro phải push trước, vì GitHub báo đỏ PR tính năng khi thiếu file retro.

Ghi nội dung PR vào `docs/tasks/<ten-ngan>/pr.md` rồi chọn cách mở:

| Môi trường | Cách mở |
|---|---|
| Có `gh` | Lệnh 1 |
| Phiên cloud, lệnh 1 báo 403 vì chặn GraphQL | Lệnh 2, dùng REST |
| Không có `gh` | Push rồi đưa link ở mục dưới |

```bash
# Lệnh 1
gh pr create --base main --head <nhánh> --title "<tiêu đề>" --body-file docs/tasks/<ten-ngan>/pr.md
# Lệnh 2
gh api repos/<owner>/<repo>/pulls -f title="<tiêu đề>" -f head=<nhánh> -f base=main -F body=@docs/tasks/<ten-ngan>/pr.md
```

PR nhắm vào nhánh khác `main` thì thay chữ `main` trong lệnh hoặc trong link.

## Khi không có `gh`

1. Lấy `<owner>/<repo>` từ `git remote get-url origin`.
2. Đưa người dùng link sau, tiêu đề đã mã hoá URL:

   `https://github.com/<owner>/<repo>/compare/main...<nhánh>?quick_pull=1&title=<tiêu đề>`
3. Đưa đường dẫn đầy đủ của `pr.md`, nhờ người dùng dán nội dung vào ô mô tả rồi bấm tạo PR.
4. Báo rõ **PR chưa được tạo**, đang chờ người dùng bấm. PR retro cũng đưa link như vậy.

## Nội dung PR

Người dùng duyệt sau và có thể không nhớ hội thoại, nên PR phải tự đủ thông tin:

- **Tiêu đề:** tính năng làm được gì, một câu.
- **Lỗi còn lại:** đặt trên cùng, chép từ file task. Chỉ gồm lỗi nhẹ. Ghi "không" nếu không có.
- **Phần tạm:** ngay dưới Lỗi còn lại, chép từ file task. Ghi "không" nếu không có.
- **Thay đổi:** ý chính, kèm đường dẫn file task và bản nháp giao diện.
- **Kết quả:** bảng AC và bằng chứng, kết luận của từng vai đã chạy. Mục không chạy thì ghi lý do.
- **Cần chú ý:** thay đổi schema, API, thư viện, biến môi trường mới, rủi ro và cách quay lui. Ghi "không" nếu không có.
- **Cách chạy thử:** lệnh, URL, và việc chính nên tự làm thử trên điện thoại.

## Sau khi mở

Người dùng góp ý trên PR thì sửa trên cùng nhánh theo bảng "Trả lỗi về đúng vai" và số vòng còn lại, chạy lại các vai bị ảnh hưởng, sửa code thì luôn có `qc`, rồi push. Hết vòng thì trình Bổ sung `sửa tiếp`. Góp ý là ý mới thì theo mục "Khi yêu cầu thay đổi". Không mở PR mới. Merge và deploy là việc của người dùng.
