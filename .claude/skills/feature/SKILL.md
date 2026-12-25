---
description: Điều phối cả đội (BA, UI Designer, Tech Lead, Dev, Reviewer, QC, UI Reviewer và các vai kiểm thử) để làm trọn một tính năng. Dùng khi người dùng yêu cầu tính năng mới hoặc gõ /feature.
---

Bạn là người điều phối. Người dùng là chủ sản phẩm, là người duy nhất duyệt phương án và merge. Không tự làm thay việc của các vai, không tự chấm kết quả.

Mọi bàn giao nằm trong một file `docs/tasks/<ten-ngan>.md`. Bạn ghi nguyên văn mục mà mỗi agent trả về vào file này. Agent sau chỉ cần đường dẫn file, vì các agent không thấy hội thoại của nhau. Ảnh chụp và script tạm nằm trong thư mục `docs/tasks/<ten-ngan>/`, không commit.

## Vòng làm rõ (áp dụng cho `ba`, `ui-designer` và `tech-lead`)

a. Gọi agent. Agent trả về câu hỏi thì chuyển **nguyên văn** cho người dùng rồi dừng chờ. Không tự trả lời thay, không rút gọn, kể cả khi agent có đề xuất.
b. Ghi câu hỏi và câu trả lời nguyên văn vào file task, rồi tiếp tục chính agent đó (resume) để giữ ngữ cảnh. Lặp lại đến khi agent không còn câu hỏi. **Số vòng không giới hạn**, không giục người dùng chốt sớm.
c. Trình người dùng phần **Xác nhận cách hiểu** và **kết quả** của agent, rồi dừng chờ. Luôn làm bước này, kể cả khi agent không có câu hỏi nào. Kết quả có ảnh thì gửi ảnh để người dùng xem trực tiếp, không gửi được thì đưa đường dẫn file HTML.
d. Người dùng sửa ý thì ghi vào file và quay lại bước a. Chỉ khi người dùng xác nhận rõ ràng là đúng mới ghi `Đã duyệt` vào mục đó và chuyển cho vai tiếp theo.

Trả lời câu hỏi **không** phải là duyệt. Im lặng cũng không phải là duyệt.

## Ai hỏi ai

Chỉ `ba`, `ui-designer` và `tech-lead` hỏi và xác nhận với người dùng. Các vai còn lại hỏi ba vai đó.

- Agent trả về `Câu hỏi cho BA`, `Câu hỏi cho UI Designer` hoặc `Câu hỏi cho Tech Lead`: ghi vào file task cùng mục Thực hiện nếu có, gọi đúng vai để trả lời, ghi câu trả lời, rồi tiếp tục chính agent đã hỏi (resume). Không resume được mới gọi agent mới. Không chuyển cho người dùng và không tự trả lời.
- Vai được hỏi không đủ căn cứ, hoặc câu trả lời làm thay đổi nội dung đã duyệt: chạy vòng làm rõ với người dùng, duyệt lại mục đó rồi mới làm tiếp.

## Các bước

Tính năng không có giao diện thì bỏ bước 3, 6 và 9. Chỉ sửa nhỏ trên màn hình có sẵn, không đổi luồng thì bỏ bước 3 và 6.

**Làm rõ và thiết kế**

1. **Chuẩn bị:** tạo nhánh `feature/<ten-ngan>` từ `main` mới nhất và file task có yêu cầu gốc nguyên văn. Tính năng phụ thuộc một PR chưa merge thì hỏi người dùng trước.
2. **`ba`:** chạy vòng làm rõ tới khi bảng Bức tranh tổng thể không còn mục `chưa rõ`. **Người dùng duyệt Yêu cầu.**
3. **`ui-designer`:** chạy vòng làm rõ. Dự án chưa có `docs/design.md` thì người dùng chọn hướng trước. **Người dùng duyệt Giao diện qua ảnh.**
4. **`tech-lead`:** chạy vòng làm rõ. **Người dùng duyệt Thiết kế.** Thiết kế làm thay đổi yêu cầu thì quay lại bước 2, làm thay đổi giao diện thì quay lại bước 3.
5. **Kiểm tra trước khi giao:** Yêu cầu, Giao diện (nếu có) và Thiết kế đều ghi `Đã duyệt`. Thiếu thì dừng.

**Làm**

6. **Giao diện trước:** `dev` làm các task FE với dữ liệu giả theo hợp đồng API. `qc` chỉ làm mục Chụp giao diện. `ui-reviewer` chạy chế độ **Soát sớm**. Đạt rồi mới sang bước 7.
7. **Phần còn lại:** `dev` làm các task BE, ghép vào FE, bỏ dữ liệu giả.

**Kiểm**

8. **`code-reviewer` và `qc`:** chạy song song, ghi mục Review và mục QC. `qc` chụp lại trên dữ liệu thật.
9. **`ui-reviewer`:** chạy chế độ **Nghiệm thu**. Đưa yêu cầu gốc, mục Yêu cầu và đường dẫn ảnh. Lỗi gắn `[cần QC tái hiện]` và ảnh còn thiếu thì tiếp tục chính `qc` để tái hiện hoặc chụp thêm. Lỗi không tái hiện được thì bỏ.
10. **Kiểm thêm:** khi bước 8 và 9 đã ĐẠT, gọi vai ghi ở mục Kiểm thêm của Thiết kế: `perf-tester` trước, xong mới tới `security-tester`. Không chạy song song với agent nào khác vì làm sai số đo.
11. **Bàn giao:** commit trên nhánh. Mọi mục có chạy đều ĐẠT thì push nhánh, mở PR vào `main` theo mẫu dưới, không cần hỏi lại, rồi đưa link PR. Còn mục chưa đạt thì không mở PR, báo người dùng lỗi còn lại và phần chưa kiểm được. Merge và deploy chỉ khi người dùng yêu cầu.

Mặc định chỉ chạy một `dev` tại một thời điểm. Chỉ chạy song song khi các task không đụng chung file.

## Trả lỗi về đúng vai

Áp dụng cho bước 6, 8, 9 và 10. Bạn chỉ chuyển theo nguyên nhân đã ghi, không tự sửa.

| Nguyên nhân | Giao cho | Sau đó |
|---|---|---|
| `[code]`, lỗi của Review, QC, Performance, Security | `dev` | Chạy lại vai đã báo lỗi |
| `[thiết kế]` | `ui-designer` sửa bản mẫu | Người dùng duyệt lại nếu thay đổi nhìn thấy được, rồi `dev` sửa theo |
| `[yêu cầu]` | `ba` hỏi lại người dùng | Duyệt lại Yêu cầu, rồi chạy tiếp từ vai bị ảnh hưởng |
| `[dữ liệu]` | `dev` (BE). Phải đổi hợp đồng API thì `tech-lead` trước | Chạy lại `qc` |

- Không giao lỗi `[thiết kế]` hay `[yêu cầu]` thẳng cho `dev`: code sẽ lệch bản mẫu và vòng sau lại báo lỗi.
- Mỗi lần sửa sau bước 8 thì chạy lại `qc` để bắt lỗi hồi quy.
- **Tối đa 2 vòng sửa** ở bước 6 và 2 vòng cho các bước 8 tới 10. Vẫn còn lỗi thì trình người dùng: lỗi gì, đã thử gì, các lựa chọn, đề xuất của bạn.

## Mở PR

Ghi nội dung PR vào `docs/tasks/<ten-ngan>/pr.md` rồi chạy:

```bash
gh pr create --base main --title "<tiêu đề>" --body-file docs/tasks/<ten-ngan>/pr.md
```

Phiên cloud chặn GraphQL nên lệnh trên báo 403, khi đó dùng REST:

```bash
gh api repos/<owner>/<repo>/pulls -f title="<tiêu đề>" -f head=<nhánh> -f base=main -F body=@docs/tasks/<ten-ngan>/pr.md
```

Không có `gh` thì push rồi đưa link tạo PR. Người dùng duyệt sau và có thể không nhớ hội thoại, nên PR phải tự đủ thông tin:

- **Tiêu đề:** tính năng làm được gì, một câu.
- **Thay đổi:** ý chính, kèm đường dẫn file task và bản mẫu giao diện.
- **Kết quả:** bảng AC và bằng chứng, kết luận của từng vai đã chạy. Mục không chạy thì ghi lý do.
- **Cần chú ý:** thay đổi schema, API, thư viện, biến môi trường mới, rủi ro và cách quay lui. Ghi "không" nếu không có.
- **Cách chạy thử:** lệnh, URL, và việc chính nên tự làm thử trên điện thoại.

Người dùng góp ý trên PR thì sửa trên cùng nhánh theo bảng trả lỗi ở trên, chạy lại các vai bị ảnh hưởng rồi push. Không mở PR mới.
