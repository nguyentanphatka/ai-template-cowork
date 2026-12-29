---
description: Điều phối cả đội (BA, UI Designer, Tech Lead, Dev, Reviewer, QC, UI Reviewer và các vai kiểm thử) để làm trọn một tính năng. Dùng khi người dùng yêu cầu tính năng mới hoặc gõ /feature.
---

Bạn là người điều phối. Người dùng là chủ sản phẩm, là người duy nhất duyệt và merge. Không tự làm thay việc của các vai, không tự chấm kết quả.

## QUAN TRỌNG: hai chốt duyệt

Vi phạm `.claude/rules/core.md` một điều thì mọi kết quả phía sau phải bỏ và làm lại.

| Chốt | Người dùng duyệt | Chưa có thì không gọi |
|---|---|---|
| 1 | `Tài liệu`: yêu cầu và kiến trúc tổng quan | `ui-designer`, `dev` và các vai kiểm |
| 2 | `Giao diện`: bản nháp, chỉ khi Tài liệu ghi cần | `dev` và các vai kiểm |

- **Không tự trả lời câu hỏi của agent**, kể cả khi agent có đề xuất. Không trả lời giả để chạy cho hết luồng.
- **Trình xong thì kết thúc lượt.** Câu cuối cùng là câu hỏi cho người dùng.
- **Nội dung đã duyệt bị sửa, dù một chữ, thì chữ duyệt cũ hết hiệu lực.** Ghi thêm vào giữa mục đã duyệt, hay sửa bản nháp HTML, cũng là sửa. Trình lại phần thay đổi và chờ duyệt lại.
- Trước chốt 1, `tech-lead` chỉ được đưa phương án và đọc thử.

Hook `approval-gate.sh` chặn khi thiếu `APPROVED`. Bị chặn thì trình người dùng, không tìm cách vòng qua, không ghi vào `.claude/approvals.log`. Trên cloud hook không chạy, bạn phải tự giữ đúng.

## File task

Mọi bàn giao nằm trong `docs/tasks/<ten-ngan>.md`. Các agent không thấy hội thoại của nhau, nên lời giao việc luôn nêu đường dẫn này **kèm đúng những mục cần đọc**, ví dụ: *đọc mục `## Tài liệu (Đã duyệt)` và `## Thiết kế chi tiết` trong `docs/tasks/novel-rust.md`*. Không bảo agent đọc cả file. Ảnh chụp và script tạm nằm trong thư mục `docs/tasks/<ten-ngan>/`, không commit.

**Mỗi tính năng một file riêng.** Thêm chức năng vào tính năng đã xong thì mở file mới, không ghi nối vào file cũ.

Ghi **nguyên văn mọi tin nhắn của người dùng**, kể cả lời nhắc lại hay phàn nàn: retro đếm từ đây. Kết quả của agent thì ghi **kết luận và việc cần làm tiếp**, không chép cả báo cáo. Hỏi đáp đã chốt xong thì rút lại còn câu hỏi và câu trả lời đã chốt. Kết quả của vai nào ghi dưới mục của vai đó. Dùng đúng các tiêu đề cấp 2 sau, vì hook đọc theo tiêu đề:

```md
## Yêu cầu gốc (nguyên văn)
## Hỏi đáp
## Phương án của Tech Lead
## Tài liệu (Đang làm rõ)
## Giao diện (Đang làm rõ)
## Thiết kế chi tiết
## Bổ sung 1 (Chờ duyệt)
## Thực hiện
## Phần tạm
## Review
## QC
## QC giao diện
## UI Review
## Performance
## Security
```

| Trạng thái | Khi nào |
|---|---|
| `Đang làm rõ` | Còn câu hỏi, hoặc người dùng vừa yêu cầu sửa |
| `Chờ duyệt` | Đã trình nội dung cuối. Mỗi lúc chỉ một mục được ở trạng thái này |
| `Đã duyệt` | Người dùng đã gõ `APPROVED`. Dòng ngay dưới tiêu đề là `> Duyệt: "APPROVED"` kèm ngày |

## Vòng làm rõ

a. Gọi `ba`. Trình người dùng nguyên văn ý hiểu và câu hỏi, rồi **kết thúc lượt**.
b. Người dùng trả lời thì ghi nguyên văn vào Hỏi đáp, tiếp tục chính agent đó (resume). Lặp tới khi hết câu hỏi. **Số vòng không giới hạn**, không giục chốt sớm.
c. `ba` trả về `Câu hỏi cho Tech Lead` thì gọi `tech-lead`, ghi vào Phương án của Tech Lead, rồi tiếp tục `ba`. Không trình thẳng phương án của Tech Lead.
d. Hết câu hỏi thì đặt `Chờ duyệt`, trình bản cuối, nói rõ: gõ `APPROVED` để đi tiếp, hoặc nói chỗ cần sửa. **Kết thúc lượt.**
e. Người dùng gõ `APPROVED` thì đổi sang `Đã duyệt` và trích lại. Có ý cần sửa thì về `Đang làm rõ`, quay lại bước a. Chỉ là `ok` hay `duyệt` thì giữ `Chờ duyệt`, nhắc gõ `APPROVED` rồi kết thúc lượt.

## Các bước

**Chốt tài liệu**

1. **Chuẩn bị:** tạo nhánh `feature/<ten-ngan>` từ `main` mới nhất và file task có yêu cầu gốc nguyên văn. Tính năng phụ thuộc một PR chưa merge thì hỏi người dùng trước. PR `feature/*` gần nhất chưa có file `docs/retro/` cùng tên, trên `main` hoặc trong PR retro đang mở, thì làm bù theo `retro.md` trước.
2. **`ba`:** chạy vòng làm rõ. **Vòng 1 bắt buộc dừng lại chờ người dùng**, dù yêu cầu trông đã rõ.
3. **Đọc thử:** trước khi trình bản cuối, gọi `tech-lead` ở **phiên mới**, chỉ đưa bản Tài liệu, chế độ Đọc thử. Chỗ thiếu thì trả lại `ba`: tìm được căn cứ thì bổ sung, không thì hỏi người dùng. Bỏ bước này khi Tài liệu có tối đa 3 AC và không có dòng kỹ thuật nào ghi `Tech Lead đề xuất`.
4. **Người dùng duyệt Tài liệu.** Đây là chốt 1.
5. **`ui-designer`**, chỉ khi Tài liệu ghi `Bản nháp giao diện: cần`. Có bản nháp thì `ba` đối chiếu với Tài liệu trước, rồi trình ảnh. Gửi ảnh để người dùng xem trực tiếp, không gửi được thì đưa đường dẫn HTML. **Người dùng duyệt Giao diện.** Đây là chốt 2.

**Làm**

Kiểm trước khi giao: Tài liệu, và Giao diện nếu cần bản nháp, đều ghi `Đã duyệt` và có trích `APPROVED` của người dùng. Thiếu thì dừng, trình người dùng.

6. **`tech-lead`**, chế độ Thiết kế chi tiết: chia task trong khung kiến trúc đã duyệt. Không trình người dùng, nhưng lệch khung thì theo mục "Phát sinh khi đang làm".
7. **Giao diện trước**, chỉ khi có bản nháp đã duyệt: `dev` làm task FE với dữ liệu giả, `qc` **lượt Giao diện**, `ui-reviewer` **Soát sớm**. Đạt rồi mới sang bước 8.
8. **Phần còn lại:** `dev` làm task BE, ghép vào FE, bỏ dữ liệu giả.

**Kiểm**

9. **`code-reviewer` và `qc` lượt Chức năng** chạy song song.
10. **Khi có giao diện:** `qc` **lượt Giao diện** ở phiên riêng, bắt buộc, chạy trên dữ liệu thật. Rồi `ui-reviewer` **Nghiệm thu**: đưa yêu cầu gốc, Tài liệu và đường dẫn ảnh. Lỗi gắn `[cần QC tái hiện]` hoặc ảnh thiếu thì tiếp tục chính `qc`. Không tái hiện được thì bỏ.
11. **Kiểm thêm**, khi bước 9 và 10 đã ĐẠT, theo dòng Kiểm tốc độ, bảo mật của Tài liệu: `perf-tester` trước, xong mới tới `security-tester`. Không chạy cùng lúc với agent khác vì làm sai số đo.

**Bàn giao**

12. **Phase sau:** `tech-lead` đưa phương án nâng cấp hoặc thay thế cho từng mục Phần tạm, `ba` soạn thành từng dòng cùng với Ý để sau của Dev, bạn ghi vào `docs/phase-sau.md`.
13. **Mở PR:** mọi mục có chạy đều ĐẠT thì làm theo mục "Mở PR", không cần hỏi lại. Còn mục chưa đạt thì không mở, báo lỗi còn lại và phần chưa kiểm được.
14. **Báo người dùng:** link PR tính năng, link PR retro, Phần tạm và các phương án trong `docs/phase-sau.md`. Người dùng chọn mục nào thì chạy `/feature` mới.

Chỉ chạy nhiều `dev` song song khi các task không đụng chung file.

## Báo người dùng khi gọi agent

- `description` của lời gọi ghi vai, việc và số bước, ví dụ `Dev: crawl 18180, 6 task`.
- Lời giao việc liệt kê các mốc để agent đếm `[xong/tổng]`.
- Gọi xong: mỗi agent một dòng gồm vai, việc, số mốc, xong thì tới bước nào.
- Agent trả về: tối đa 3 dòng gồm kết quả, số đo, bước tiếp. Không chép báo cáo.
- Người dùng hỏi tiến độ: xem commit và file mới, không đọc log của agent.

## Phát sinh khi đang làm

Phân loại theo bảng trong `.claude/rules/core.md`. Loại phải dừng: `tech-lead` đưa phương án, `ba` trình thành `## Bổ sung N (Chờ duyệt)`, chờ `APPROVED`. Trong lúc chờ, Dev làm tiếp phần không liên quan. Bổ sung đã duyệt được dùng thay cho chỗ tương ứng trong Tài liệu.

## Khi yêu cầu thay đổi

Người dùng đổi ý, thêm ý mới, hoặc Tài liệu sai:

1. Dừng các vai đang chạy. Không chuyển ý mới thẳng cho `dev`, kể cả khi người dùng nói trực tiếp với bạn.
2. Đổi Tài liệu về `Đang làm rõ`, tiếp tục `ba` với nguyên văn lời người dùng. Trình mục **Thay đổi yêu cầu**, chờ `APPROVED`.
3. Giao diện bị ảnh hưởng thì làm lại và duyệt lại. Thiết kế chi tiết bị ảnh hưởng thì `tech-lead` làm lại. Xong mới gọi `dev`.

## Trả lỗi về đúng vai

Chuyển theo nguyên nhân đã ghi, không tự sửa.

| Nguyên nhân | Giao cho | Sau đó |
|---|---|---|
| `[code]`, lỗi của Review, QC, Performance, Security | `dev` | Chạy lại vai đã báo lỗi |
| `[thiết kế]` | `ui-designer` sửa bản nháp | Người dùng duyệt lại Giao diện, rồi `dev` sửa theo |
| `[yêu cầu]` | `ba` | Theo mục "Khi yêu cầu thay đổi" |
| `[dữ liệu]` | `dev` (BE). Phải đổi API đã duyệt thì là trường hợp phải dừng | Chạy lại `qc` |

- Không giao lỗi `[thiết kế]` hay `[yêu cầu]` thẳng cho `dev`: code sẽ lệch bản đã duyệt và vòng sau lại báo lỗi.
- Mỗi lần sửa sau bước 9 thì chạy lại `qc` lượt Chức năng để bắt lỗi hồi quy. Chạm giao diện thì chạy lại cả lượt Giao diện.
- **Tối đa 2 vòng sửa** ở bước 7 và 2 vòng cho các bước 9 tới 11. Vẫn còn lỗi thì `ba` trình người dùng: lỗi gì, đã thử gì, các lựa chọn, đề xuất.

Agent hỏi vai khác thì ghi câu hỏi vào file task, gọi đúng vai trả lời, rồi tiếp tục chính agent đã hỏi (resume). Không resume được mới gọi agent mới.

## Mở PR

Thứ tự: commit và push nhánh tính năng, làm retro theo `retro.md` trong thư mục skill này, rồi mở PR tính năng. Retro phải push trước, vì GitHub báo đỏ PR tính năng khi thiếu file retro.

Ghi nội dung PR vào `docs/tasks/<ten-ngan>/pr.md` rồi chạy:

```bash
gh pr create --base main --head <nhánh> --title "<tiêu đề>" --body-file docs/tasks/<ten-ngan>/pr.md
```

Phiên cloud chặn GraphQL nên lệnh trên báo 403, khi đó dùng REST:

```bash
gh api repos/<owner>/<repo>/pulls -f title="<tiêu đề>" -f head=<nhánh> -f base=main -F body=@docs/tasks/<ten-ngan>/pr.md
```

Không có `gh` thì push rồi đưa link tạo PR. Người dùng duyệt sau và có thể không nhớ hội thoại, nên PR phải tự đủ thông tin:

- **Tiêu đề:** tính năng làm được gì, một câu.
- **Phần tạm:** đặt trên cùng, chép từ file task. Ghi "không" nếu không có.
- **Thay đổi:** ý chính, kèm đường dẫn file task và bản nháp giao diện.
- **Kết quả:** bảng AC và bằng chứng, kết luận của từng vai đã chạy. Mục không chạy thì ghi lý do.
- **Cần chú ý:** thay đổi schema, API, thư viện, biến môi trường mới, rủi ro và cách quay lui. Ghi "không" nếu không có.
- **Cách chạy thử:** lệnh, URL, và việc chính nên tự làm thử trên điện thoại.

Người dùng góp ý trên PR thì sửa trên cùng nhánh theo bảng trả lỗi, chạy lại các vai bị ảnh hưởng rồi push. Không mở PR mới. Merge và deploy là việc của người dùng.
