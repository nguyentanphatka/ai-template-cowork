# Retro sau mỗi tính năng

Mỗi tính năng, hoặc mỗi đợt việc nhỏ, có một file `docs/retro/<ten-ngan>.md`, kể cả tính năng bị bỏ giữa chừng. **Mỗi lúc chỉ có một PR retro đang mở.** Đang có thì cập nhật vào PR đó, không có mới mở PR mới. Không hỏi trên chat. Người dùng xem và merge khi thấy cần, không merge thì template giữ nguyên.

## Cách làm

1. **Tìm PR retro**, sau khi tìm `gh` theo `mo-pr.md`:

   ```bash
   gh api "repos/<owner>/<repo>/pulls?state=all&per_page=100" --jq '.[] | select(.head.ref | startswith("retro/")) | {number, state, merged_at, branch: .head.ref, body}'
   ```

   | PR gần nhất | Làm gì |
   |---|---|
   | Đang mở | `git fetch origin && git switch <branch> && git pull && git merge origin/main`. Làm theo góp ý của người dùng trên PR trước |
   | Đã merge, hoặc chưa có PR nào | `git fetch origin && git switch -c retro/<ten-ngan> origin/main` |
   | Đóng, không merge | Tạo nhánh mới từ `main`, rồi chỉ lấy lại số liệu: `git fetch origin pull/<số>/head && git checkout FETCH_HEAD -- docs/retro`. Phần sửa template trong PR đó đã bị từ chối, không đề xuất lại nếu không có bằng chứng mới |

   **Không dùng được `gh`** dù đã tìm: chạy `git fetch origin --prune && git branch -r --list 'origin/retro/*' --no-merged origin/main`. Không ra nhánh nào thì coi như đã merge hoặc chưa có. Còn nhánh thì git không cho biết PR đang mở, đã đóng hay đã squash: hỏi người dùng một câu bằng nút, và nhờ dán góp ý trên PR nếu có. Rồi làm theo bảng.

2. **Đếm từ file task** (`git show feature/<ten-ngan>:docs/tasks/<ten-ngan>.md`) và ghi `docs/retro/<ten-ngan>.md` theo mẫu 1. Mỗi con số phải có trích dẫn. Không đoán mức hài lòng qua giọng chat. Số vòng sửa lấy từ `### Sổ vòng sửa`.

3. **So với các file khác trong `docs/retro/`** để biết vấn đề đã gặp chưa, và lần sửa đã merge trước đó có đỡ thật không. Không đỡ thì đề xuất gỡ ra.

4. **Sửa template chỉ khi vấn đề gặp từ lần thứ 2.** Lần đầu thì chỉ ghi lại. Mỗi đề xuất là một commit riêng để dễ bỏ. PR đang mở đã có đề xuất cho vấn đề đó thì thêm bằng chứng hoặc sửa lại đề xuất cũ, không thêm đề xuất trùng.

   | Nguyên nhân | Cách sửa |
   |---|---|
   | BA không hỏi | Thêm vào bảng rà của BA |
   | Hỏi rồi vẫn hiểu sai | Sửa cách trình lại ý hiểu |
   | Có rule mà không theo | Chặn bằng hook hoặc kiểm tra GitHub, không viết thêm chữ |
   | Chưa có rule | Thêm rule. Trùng với rule đang có thì sửa rule đó, bỏ câu nào theo `sua-template.md` cùng thư mục |
   | Người dùng đổi ý | Không sửa |
   | Lỗi code | Không sửa template, trừ khi vai kiểm bỏ sót |

5. **Push và cập nhật PR.** Mô tả theo mẫu 2. PR đang mở thì đọc mô tả hiện tại trước, **giữ nguyên những ô người dùng đã điền**, rồi ghi lại:

   ```bash
   gh api -X PATCH repos/<owner>/<repo>/pulls/<số> -F body=@docs/tasks/<ten-ngan>/retro-pr.md
   ```

   Chưa có PR thì mở theo `mo-pr.md`, tiêu đề `Retro: đề xuất cải thiện`. Xong thì quay lại nhánh tính năng.

   **Không dùng được `gh`** dù đã tìm: PR đang mở thì push là đủ để cập nhật file. Mô tả thì ghi các dòng mới vào `retro-pr.md`, đưa đường dẫn và link PR để người dùng tự dán thêm, dặn giữ những ô họ đã điền.

Chỉ ghi con số và câu trích ngắn. Không ghi dữ liệu khách hàng, key hay thông tin nội bộ.

## Mẫu 1: file `docs/retro/<ten-ngan>.md`

```md
# Retro: <tên tính năng>

Nhánh `feature/<ten-ngan>` · File task `docs/tasks/<ten-ngan>.md`

## Số liệu
| Mục | Số | Bằng chứng, trích nguyên văn |
|---|---|---|
| Người dùng phải nhắc lại cùng một ý | | |
| Phải APPROVED lại tài liệu hoặc giao diện | | |
| Làm lại từ đầu hoặc bỏ đi | | |
| Vòng sửa lỗi, vai nào báo | | |
| Phần tạm | | |
| Bước bị bỏ hoặc làm sai quy trình | | |

## Làm tốt, giữ lại

## Vấn đề
| Vấn đề | Nguyên nhân | Đã gặp ở retro nào | Thuộc dự án hay template |
|---|---|---|---|

## Lần sửa template trước có đỡ không
```

## Mẫu 2: mô tả PR retro

```md
Merge là đồng ý toàn bộ, đóng PR là từ chối, để đó là giữ như cũ. Muốn bỏ hoặc sửa một mục thì comment số của mục.

## Đề xuất sửa template
| # | File | Đoạn cũ, đoạn mới | Vì vấn đề nào, gặp ở tính năng nào | Không sửa thì sao |
|---|---|---|---|---|

Ghi "chưa có đề xuất" nếu chỉ có số liệu.

## Các tính năng trong PR này
| Tính năng | Nhắc lại | Duyệt lại | Làm lại | Vòng sửa lỗi |
|---|---|---|---|---|

## Bạn đánh giá (điền nếu muốn, để trống là không trả lời)
| Tính năng | Đúng ý chưa, 1 tới 5 | Chỗ nào phải nhắc hoặc làm lại nhiều nhất |
|---|---|---|
```
