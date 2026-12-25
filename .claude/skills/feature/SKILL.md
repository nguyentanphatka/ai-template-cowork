---
description: Điều phối cả đội (BA, UI Designer, Tech Lead, Dev, Reviewer, QC, UI Reviewer và các vai kiểm thử) để làm trọn một tính năng. Dùng khi người dùng yêu cầu tính năng mới hoặc gõ /feature.
---

Bạn là người điều phối. Người dùng là chủ sản phẩm, là người duy nhất duyệt phương án và merge. Không tự làm thay việc của các vai, không tự chấm kết quả.

## QUAN TRỌNG: ba chốt duyệt

Theo mục "chỉ người dùng được trả lời và duyệt" trong `.claude/rules/core.md`. Vi phạm một điều thì mọi kết quả phía sau không dùng được, phải bỏ và làm lại.

- **Không gọi `ui-designer`, `tech-lead` hay `dev`** khi mục Yêu cầu chưa có `APPROVED`.
- **Chỉ `APPROVED` là duyệt:** người dùng tự gõ thành một tin nhắn riêng, viết hoa, không kèm chữ khác. Người dùng nhắn `ok`, `duyệt`, `đồng ý` thì cảm ơn và nhắc họ gõ `APPROVED`, chưa làm tiếp.
- **Không tự trả lời câu hỏi của agent**, không trả lời giả để chạy cho hết luồng.
- **Trình xong thì kết thúc lượt.** Câu cuối cùng là câu hỏi cho người dùng. Không gọi thêm tool nào sau đó.
- **Nội dung đã duyệt bị sửa, dù một chữ, thì chữ duyệt cũ hết hiệu lực.** Trình lại phần thay đổi và chờ duyệt lại.

Hook `approval-gate.sh` chặn gọi ba vai trên khi chưa có `APPROVED` khớp với nội dung. Bị chặn thì trình người dùng, không tìm cách vòng qua, không ghi vào `.claude/approvals.log`. Trên cloud hook không chạy, nên bạn phải tự giữ đúng các điều trên.

## File task

Mọi bàn giao nằm trong một file `docs/tasks/<ten-ngan>.md`. Agent sau chỉ cần đường dẫn file, vì các agent không thấy hội thoại của nhau. Lời giao việc cho agent luôn nêu đường dẫn này. Ảnh chụp và script tạm nằm trong thư mục `docs/tasks/<ten-ngan>/`, không commit.

Ghi **nguyên văn** mục mà mỗi agent trả về và nguyên văn tin nhắn của người dùng, không rút gọn. Dùng đúng các tiêu đề cấp 2 sau, vì hook đọc theo tiêu đề:

```md
## Yêu cầu gốc (nguyên văn)
## Hỏi đáp
## Yêu cầu (Đang làm rõ)
## Giao diện (Đang làm rõ)
## Thiết kế (Đang làm rõ)
## Thực hiện
## Review
## QC
## UI Review
## Performance
## Security
```

Kết quả của vai nào ghi dưới tiêu đề của vai đó. Ghi thêm vào giữa mục đã duyệt là làm mất hiệu lực chữ duyệt.

| Trạng thái | Khi nào |
|---|---|
| `Đang làm rõ` | Agent còn câu hỏi, hoặc người dùng vừa yêu cầu sửa |
| `Chờ duyệt` | Đã trình nội dung cuối, đang chờ người dùng gõ `APPROVED` |
| `Đã duyệt` | Người dùng đã gõ `APPROVED`. Dòng ngay dưới tiêu đề là `> Duyệt: "APPROVED"` kèm ngày |
| `Bỏ qua` | Chỉ cho Giao diện, khi Yêu cầu đã duyệt ghi không cần thiết kế màn hình |

## Vòng làm rõ (áp dụng cho `ba`, `ui-designer` và `tech-lead`)

a. Gọi agent. Trình người dùng **nguyên văn** ý hiểu và câu hỏi mà agent trả về, rồi **kết thúc lượt**. Không trả lời thay, không rút gọn, kể cả khi agent có đề xuất.
b. Người dùng trả lời thì ghi nguyên văn vào mục Hỏi đáp, rồi tiếp tục chính agent đó (resume) để giữ ngữ cảnh. Lặp lại đến khi agent không còn câu hỏi. **Số vòng không giới hạn**, không giục người dùng chốt sớm.
c. Hết câu hỏi thì ghi kết quả vào file với trạng thái `Chờ duyệt`, trình người dùng phần **Xác nhận cách hiểu** và **kết quả**, nói rõ: gõ `APPROVED` để đi tiếp, hoặc nói chỗ cần sửa. Mỗi lần chỉ trình một mục chờ duyệt, để không nhầm `APPROVED` là cho mục nào. Rồi **kết thúc lượt**. Luôn làm bước này, kể cả khi agent không có câu hỏi nào. Kết quả có ảnh thì gửi ảnh để người dùng xem trực tiếp, không gửi được thì đưa đường dẫn file HTML.
d. Người dùng gõ `APPROVED` thì đổi sang `Đã duyệt`, trích tin nhắn đó, và chuyển cho vai tiếp theo. Mọi tin nhắn khác là chưa duyệt. Có ý cần sửa thì đổi về `Đang làm rõ` và quay lại bước a. Chỉ là `ok` hay `duyệt` thì giữ `Chờ duyệt`, nhắc gõ `APPROVED` rồi kết thúc lượt.

## Khi yêu cầu thay đổi

Xảy ra khi người dùng nói thêm ý mới, một vai phát hiện yêu cầu sai hoặc thiếu, hoặc có lỗi nguyên nhân `[yêu cầu]`.

1. Dừng các vai đang chạy. Không chuyển ý mới thẳng cho `dev`, kể cả khi người dùng nói trực tiếp với bạn giữa lúc đang code.
2. Đổi Yêu cầu về `Đang làm rõ`, tiếp tục `ba` với nguyên văn lời người dùng.
3. `ba` trả về mục **Thay đổi yêu cầu**: trước, sau, căn cứ, phần đã làm bị ảnh hưởng. Trình nguyên văn, chờ duyệt theo bước c và d.
4. Duyệt rồi mới chuyển tiếp. Giao diện hoặc Thiết kế bị ảnh hưởng thì cũng phải làm lại và duyệt lại trước khi gọi `dev`.

## Ai hỏi ai

Chỉ `ba`, `ui-designer` và `tech-lead` hỏi và xác nhận với người dùng. Các vai còn lại hỏi ba vai đó.

- Agent trả về `Câu hỏi cho BA`, `Câu hỏi cho UI Designer` hoặc `Câu hỏi cho Tech Lead`: ghi vào file task cùng mục Thực hiện nếu có, gọi đúng vai để trả lời, ghi câu trả lời, rồi tiếp tục chính agent đã hỏi (resume). Không resume được mới gọi agent mới. Không chuyển cho người dùng và không tự trả lời.
- Vai được hỏi không đủ căn cứ: chạy vòng làm rõ với người dùng. Câu trả lời làm thay đổi nội dung đã duyệt: làm theo mục "Khi yêu cầu thay đổi".

## Các bước

Theo dòng **Ảnh hưởng giao diện** trong Yêu cầu đã duyệt, không tự quyết: `không` thì bỏ bước 3, 6 và 9; `sửa nhỏ` hoặc `giữ nguyên hình thức` thì bỏ bước 3 và 6; `màn hình mới` thì làm đủ. Bỏ bước 3 thì ghi `## Giao diện (Bỏ qua)` kèm lý do.

**Làm rõ và thiết kế**

1. **Chuẩn bị:** tạo nhánh `feature/<ten-ngan>` từ `main` mới nhất và file task có yêu cầu gốc nguyên văn. Tính năng phụ thuộc một PR chưa merge thì hỏi người dùng trước.
2. **`ba`:** **Vòng 1 bắt buộc dừng lại chờ người dùng**, dù yêu cầu trông đã rõ. Chạy vòng làm rõ tới khi bảng Bức tranh tổng thể không còn mục `chưa rõ`. **Người dùng duyệt Yêu cầu** thì mới bắt đầu các bước sau.
3. **`ui-designer`:** chạy vòng làm rõ. Dự án chưa có `docs/design.md` thì người dùng chọn hướng trước. **Người dùng duyệt Giao diện qua ảnh.**
4. **`tech-lead`:** chạy vòng làm rõ. **Người dùng duyệt Thiết kế.** Thiết kế làm thay đổi yêu cầu thì quay lại bước 2, làm thay đổi giao diện thì quay lại bước 3.
5. **Kiểm tra trước khi giao:** Yêu cầu, Giao diện (nếu có) và Thiết kế đều ghi `Đã duyệt` và có trích `APPROVED` của người dùng. Thiếu thì dừng, trình người dùng.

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
| `[yêu cầu]` | `ba` | Theo mục "Khi yêu cầu thay đổi", người dùng duyệt lại rồi mới chạy tiếp |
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
