# Mở PR

**AI tự tạo PR, người dùng chỉ kiểm và merge.** Áp dụng cho PR tính năng, PR retro và PR sửa template.

Thứ tự: commit và push nhánh tính năng, làm retro theo `retro.md` cùng thư mục, rồi mở PR tính năng. Retro phải push trước, vì GitHub báo đỏ PR tính năng khi thiếu file retro.

## Tìm `gh` trước

Gõ `gh` không chạy chưa phải là máy không có: trên Windows `gh` hay nằm ngoài PATH. Chạy đoạn này ở đầu **mỗi** lệnh Bash có dùng `gh`, vì PATH không giữ sang lệnh sau:

```bash
export PATH="$PATH:/c/Program Files/GitHub CLI:$HOME/AppData/Local/Programs/GitHub CLI:$HOME/AppData/Local/Microsoft/WinGet/Links:/opt/homebrew/bin:/usr/local/bin"
gh auth status >/dev/null 2>&1; echo "gh: $?"   # 0 dùng được, 127 chưa cài, số khác là chưa đăng nhập
```

Sau đó gọi `gh ...` như thường. **Không gọi bằng đường dẫn đầy đủ:** luật cấm merge trong `settings.json` chỉ khớp lệnh bắt đầu bằng `gh`.

## Tạo PR

Ghi nội dung PR vào `docs/tasks/<ten-ngan>/pr.md` rồi chọn cách mở:

| Môi trường | Cách mở |
|---|---|
| `gh: 0` | Lệnh 1 |
| Phiên cloud, lệnh 1 báo 403 vì chặn GraphQL | Lệnh 2, dùng REST |
| `gh` chưa cài hoặc chưa đăng nhập, sau khi đã tìm như trên | Theo mục "Khi không dùng được `gh`" |

```bash
# Lệnh 1
gh pr create --base main --head <nhánh> --title "<tiêu đề>" --body-file docs/tasks/<ten-ngan>/pr.md
# Lệnh 2
gh api repos/<owner>/<repo>/pulls -f title="<tiêu đề>" -f head=<nhánh> -f base=main -F body=@docs/tasks/<ten-ngan>/pr.md
```

PR nhắm vào nhánh khác `main` thì thay chữ `main` trong lệnh hoặc trong link.

Tạo xong thì kiểm PR có thật rồi mới báo link:

```bash
gh pr view <nhánh> --json number,url,state,mergeable
gh pr checks <nhánh>
```

Phiên cloud thì dùng `gh api repos/<owner>/<repo>/pulls/<số>`. Check báo đỏ thì sửa, không chuyển cho người dùng.

## Khi không dùng được `gh`

Chỉ tới đây khi đã tìm như trên.

1. Lấy `<owner>/<repo>` từ `git remote get-url origin`.
2. Đưa người dùng link sau, tiêu đề đã mã hoá URL:

   `https://github.com/<owner>/<repo>/compare/main...<nhánh>?quick_pull=1&title=<tiêu đề>`
3. Đưa đường dẫn đầy đủ của `pr.md`, nhờ người dùng dán nội dung vào ô mô tả rồi bấm tạo PR.
4. Báo rõ **PR chưa được tạo**, đang chờ người dùng bấm. PR retro cũng đưa link như vậy.
5. Nói rõ máy thiếu gì và một lệnh để lần sau AI tự tạo được: chưa cài thì `winget install GitHub.cli` rồi `gh auth login`, chưa đăng nhập thì chỉ `gh auth login`. Không tự cài.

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
