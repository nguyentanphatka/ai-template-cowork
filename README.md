# AI template cowork

Toàn bộ config AI nằm trong repo này. Clone về là dùng, không cần cài plugin.

```
CLAUDE.md                  # mục tiêu của dự án
.mcp.json                  # MCP server dùng chung
.env.example               # tên biến môi trường
stacks/                    # các bộ tech để chọn
.claude/
  stack.md                 # tech đang dùng: stack, lệnh, cấu trúc, ràng buộc
  settings.json            # permission và hook
  rules/core.md            # quy tắc chung và quy tắc secret, không phụ thuộc tech
  skills/feature/          # điều phối cả đội làm một tính năng
  skills/<skill của vai>/  # quy trình làm việc của từng vai
  agents/                  # đội coworker: ba, ui-designer, tech-lead, dev,
                           # code-reviewer, qc, ui-reviewer, perf-tester, security-tester
  design-history.md        # hướng giao diện đã dùng ở các dự án, để không lặp lại
  hooks/                   # chặn ghi key thật, chặn chạy tiếp khi bạn chưa duyệt,
                           # chặn sửa lỗi quá 2 vòng
.github/workflows/         # báo đỏ PR tính năng khi thiếu retro hoặc sửa template
docs/
  phase-sau.md             # việc đã hoãn của cả dự án
  retro/                   # số liệu sau mỗi tính năng
```

## Đội coworker

Bạn đưa ý muốn, chốt hướng làm và công nghệ, duyệt, rồi merge. Phiên chat chính là người điều phối: chuyển việc và báo tiến độ, không làm thay vai nào.

| Vai | Nhận | Trả | Không làm | Xong chuyển |
|---|---|---|---|---|
| BA | Lời của bạn | Bức tranh, hướng, Tài liệu | Vẽ màn hình, tự chọn công nghệ, trả lời thay bạn | Bạn duyệt |
| Tech Lead | Câu hỏi của BA, Tài liệu | Phương án, kế hoạch việc | Viết code, tự chốt | BA hoặc Dev |
| UI Designer | Tài liệu đã duyệt | Bản nháp màn hình | Sửa code ứng dụng, thêm chức năng | BA, rồi bạn duyệt |
| Dev | Tài liệu, kế hoạch | Code, test, cách xem | Làm ngoài Tài liệu, tự chấm đạt | Reviewer, QC |
| Code Reviewer | Code đã đổi | Lỗi trong code | Sửa code, chấm giao diện | Dev nếu có lỗi |
| QC | Ứng dụng chạy được, tiêu chí | Đạt hay không, bằng chứng, ảnh | Sửa code, chấm chất lượng code | Dev nếu có lỗi, không thì UI Reviewer (việc lớn) |
| UI Reviewer | Ảnh, bản nháp, yêu cầu gốc | Đúng bản nháp không, làm được việc không | Đo lại phần QC đã đo | Vai gây ra lỗi |
| Perf Tester | Ứng dụng đã qua QC, ngưỡng | Số đo tốc độ | Sửa code, tự đặt ngưỡng | Dev nếu có lỗi |
| Security Tester | Ứng dụng đã qua QC | Lỗ hổng kèm bằng chứng | Sửa code, thử hệ thống khác | Dev nếu có lỗi |

Muốn sửa cách làm của vai nào thì sửa skill của vai đó:

| Agent | Skill | Sửa file |
|---|---|---|
| `ba` | `write-requirements` | Không |
| `tech-lead` | `design-solution` | Không |
| `ui-designer` | `design-ui`, tra cứu bằng `ui-ux-pro-max` | Chỉ bản nháp |
| `dev` | `implement-task` | Có |
| `code-reviewer` | `review-checklist` | Không |
| `qc` | Hai lượt gọi riêng: Chức năng dùng `test-acceptance`, Giao diện dùng `ui-ux-review` | Không |
| `ui-reviewer` | `ui-review` | Không |
| `perf-tester` | `perf-test` | Không |
| `security-tester` | `security-test` | Không |

## Cách chạy một việc

| Cỡ | Khi nào | Bạn gõ `APPROVED` |
|---|---|---|
| Sửa thẳng | Sửa chữ, hoặc lỗi một chỗ bạn đã chỉ rõ | 0 lần |
| Nhỏ | Mỗi việc tối đa 3 tiêu chí. Không màn hình mới, không đổi luồng thao tác, công nghệ, API, cấu trúc dữ liệu. Không thêm thư viện, không chạm đăng nhập, phân quyền, không cần đo tốc độ, bảo mật | 1 lần cho cả đợt |
| Lớn | Vướng một điều ở dòng trên | 1 lần. Có màn hình mới hoặc đổi luồng thì 2 lần |

Cần thêm một lần `APPROVED` khi có Bổ sung, khi bạn đổi yêu cầu, hoặc khi nội dung đã duyệt phải sửa.

```
SỬA THẲNG
Bạn chỉ rõ chỗ sai > sửa ngay, không gọi agent

CÁC VIỆC CÒN LẠI, gõ /feature <ý của bạn>
Bạn nói > BA: ý hiểu + bức tranh + 2-3 hướng
            ^------ chưa đúng ý, sửa ------|

VIỆC NHỎ (một hoặc nhiều việc, gom một đợt)
Tech Lead lên kế hoạch > BA trình == APPROVED ==
  > Dev > [bạn xem] > Reviewer + QC > PR

VIỆC LỚN
Tech Lead đưa phương án > BA trình == APPROVED 1 ==
  > UI Designer == APPROVED 2 == (màn hình mới hoặc đổi luồng)
  > Phần 1: Dev > [bạn xem] > kiểm > phần 2...
  > kiểm lần cuối > PR
```

- **Việc nhỏ:** một kế hoạch, một PR cho cả đợt. Bỏ đọc thử, thiết kế chi tiết và UI Reviewer. Có giao diện thì QC vẫn soát.
- **Việc lớn:** một phiên Tech Lead mới đọc thử Tài liệu trước khi tới tay bạn. Phần 1 là bản nhỏ nhất dùng được. Cả việc một PR.
- **[bạn xem]:** bản đã chạy thật nhưng **chưa kiểm**. Đội làm tiếp luôn, không chờ. Thấy sai thì nhắn. Khác Tài liệu là lỗi, Dev sửa. Đúng Tài liệu mà bạn muốn khác là đổi yêu cầu, đội dừng và BA trình lại.
- **PR:** hết lỗi nặng thì tự mở PR tính năng và cập nhật PR retro. **Bạn duyệt và merge.**

### Chưa biết diễn tả thì nói sao

Nói điều đang làm bạn khó chịu, bằng lời thường. Không cần nghĩ ra giải pháp. Ví dụ dưới là bịa:

> **Bạn:** /feature trang đơn hàng khó tìm quá
>
> **BA:** Ý bạn là mất công tìm đơn, muốn thấy ngay đơn cần `[BA đoán]`. Một lần dùng thật: khách gọi hỏi đơn hôm qua, chị Lan gõ số điện thoại, danh sách còn 2 đơn `[BA đoán]`. Có ba hướng: ô tìm (đề xuất), bộ lọc, hoặc đưa đơn chưa giao lên đầu. Đúng ý chưa, bạn chọn hướng nào?
>
> **Bạn:** gần đúng, nhưng tôi hay tìm theo ngày giao

- Chỗ BA tự hình dung có gắn `[BA đoán]`. Sai thì chỉ cần nói chỗ sai, BA vẽ lại.
- Câu hỏi hiện thành nút, mỗi vòng tối đa 4 câu, luôn có ô gõ ý khác. Không biết chọn gì thì nói "không biết", BA sẽ đề xuất.
- Bấm nút là trả lời, không phải duyệt.

**Chỉ `APPROVED` là duyệt.** Gõ thành một tin nhắn riêng, không kèm chữ khác, hoa thường đều được. `ok`, `duyệt`, `đồng ý` không tính. Tài liệu bị sửa sau khi duyệt thì BA trình lại và chờ bạn duyệt lại.

**Giao diện tính theo từng chức năng.** Tài liệu ghi mỗi chức năng một loại:

| Loại | Ví dụ | Cách làm |
|---|---|---|
| `thiết kế` | Thêm màn hình thống kê | Skill `design-ui`, luôn tra UI UX Pro Max. Có màn hình mới hoặc đổi luồng thì bạn duyệt bản nháp |
| `migration` | Chuyển trang đơn hàng từ React sang Rust | Skill `migrate-ui` của bộ tech. Phải y hệt bản cũ, máy so từng điểm ảnh |
| `không có` | Sửa API | |

Web đang có thì giữ phong cách cũ. AI chỉ tự nghĩ phong cách mới khi bạn nói rõ.

**Phát sinh khi đang làm:**

| Loại | Xử lý |
|---|---|
| Ý hay thêm | Không làm, ghi vào `docs/phase-sau.md` |
| Bắt buộc, không làm thì tiêu chí đã duyệt không đạt | Dev làm phần tối thiểu để chạy trước, ghi ở "Phần tạm" đầu PR. Phương án nâng cấp hoặc thay thế trình sau, bạn chọn thì thành tính năng mới |
| Tốn tiền, xoá dữ liệu hoặc đổi cấu trúc dữ liệu đang có, đổi kiến trúc, công nghệ, database hay API, thêm thư viện, nới lỏng bảo mật | Dừng phần đó, BA hỏi bạn. Phần khác vẫn làm tiếp |

Lỗi được trả về theo nguyên nhân: sai code về Dev, khó dùng về UI Designer, thiếu yêu cầu về BA. Bàn giao được ghi trong `docs/tasks/`.

### Lỗi nặng, lỗi nhẹ và trần 2 vòng

Một vòng là gom lỗi của mọi vai kiểm, Dev sửa một lần, rồi kiểm lại lỗi đó và phần liên quan. Đã sửa code thì QC luôn kiểm lại, dù lỗi do vai khác báo. Việc nhỏ có 2 vòng cho cả đợt. Việc lớn có 2 vòng mỗi phần, thêm 2 vòng cho lần kiểm cuối.

| Mức | Gồm | Hết 2 vòng mà còn |
|---|---|---|
| Nặng | Tiêu chí không đạt hoặc chưa kiểm được, không đạt ngưỡng đã duyệt, mất dữ liệu, hở bảo mật mức Cao hoặc Trung bình, lỗi mức Chặn | Dừng, BA trình Bổ sung. Bạn gõ `APPROVED` thì được sửa thêm đúng một vòng |
| Nhẹ | Mọi lỗi còn lại | Ghi ở "Lỗi còn lại" đầu PR, đi tiếp |

## Retro và cải thiện template

Sau mỗi tính năng hoặc mỗi đợt việc nhỏ, AI ghi `docs/retro/<tên>.md`: bạn phải nhắc lại mấy lần, duyệt lại mấy lần, làm lại bao nhiêu, đều kèm trích dẫn. Vấn đề gặp từ lần thứ 2 thì kèm đề xuất sửa template.

- **Mỗi lúc chỉ có một PR retro đang mở.** Tính năng sau cập nhật tiếp vào PR đó. Không hỏi trên chat.
- **Merge** là đồng ý toàn bộ. **Đóng PR** là từ chối. **Để đó** thì mọi thứ chạy như cũ. Muốn bỏ một mục thì comment số của mục.
- Hai ô đánh giá trong mô tả PR là tuỳ chọn. Để trống thì AI không đoán.
- PR retro nằm ở repo của từng dự án. Đề xuất ghi "thuộc template" thì chép tay về repo template.

PR từ nhánh `feature/*` báo đỏ khi thiếu file retro hoặc có sửa template. Áp dụng bộ tech trong `stacks/` cũng là sửa template, nên làm trên nhánh khác trước khi chạy `/feature`.

## Chốt chặn

| Lớp | Chặn gì | Local | Cloud |
|---|---|---|---|
| `hooks/approval-gate.sh` | Gọi UI Designer, Dev và các vai kiểm khi chưa có `APPROVED` khớp với nội dung. AI tự ghi nhật ký duyệt, tự gửi hoặc hẹn giờ tin nhắn `APPROVED` | Có | Không |
| `hooks/round-gate.sh` | Gọi Dev sửa vòng thứ 3, hoặc gọi Dev mà thiếu nhãn `LUOT` | Có | Không |
| `deny` trong `settings.json` | Lệnh merge PR | Có | Không |
| `workflows/feature-pr.yml` | PR tính năng thiếu retro hoặc sửa template. Chỉ báo đỏ, vẫn merge được | Có | Có |
| `rules/core.md` | Tất cả các điều trên | Chỉ dẫn | Chỉ dẫn |

Hook hỏng thì chặn luôn thay vì cho qua, cần Claude Code từ 2.1.295. Muốn sửa chính hook duyệt thì bạn tự sửa hoặc tạm tắt hook.

**Agent** giữ vai, quyền và ai hỏi ai. **Skill** giữ quy trình và mẫu kết quả, nên sửa cách làm việc thì sửa skill. Có thể gọi thẳng skill trong phiên chính, ví dụ `/write-requirements thêm đăng nhập`.

Gọi riêng một vai: `@agent-qc kiểm tra lại luồng đăng nhập`. Gọi `@agent-dev` thì ghi thêm nhãn trong lời gọi: làm thì `LUOT=lam-dot`, sửa lỗi thì `LUOT=sua-dot-1`, `-2`. Thiếu nhãn thì hook chặn, và vẫn cần Tài liệu đã duyệt. Skill `design-solution` tự ghi nhãn này.

`code-reviewer`, `qc`, `perf-tester` và `security-tester` có quyền chạy Bash, nên việc không sửa file của các vai này dựa vào chỉ dẫn, không bị chặn cứng.

## Giao diện web

- **Hướng thiết kế, một lần mỗi dự án, khi web mới hoặc bạn muốn làm mới giao diện:** UI Designer hỏi tham chiếu và nội dung thật, dựng 3 hướng, bạn chọn qua ảnh. Kết quả nằm trong `docs/design.md` và `docs/design/tokens.css`.
- **Màn hình mới:** bản nháp HTML nằm trong `docs/design/<tính năng>/`, được commit để Dev làm theo và để nghiệm thu.
- **Soát hai lần, với việc có bản nháp:** lần đầu khi giao diện vừa xong và chưa có backend, lần cuối khi đã ghép dữ liệu thật. QC đo tràn ngang, vùng chạm, tương phản, nhãn, bàn phím bằng script rồi mới soát bằng mắt.

`ui-reviewer` chạy model `sonnet` để khác với model của phiên chính, bớt trùng điểm mù. Đổi ở dòng `model` trong `agents/ui-reviewer.md`. AI soát theo tiêu chí, không thay được người dùng thật: trước khi merge nên tự làm thử việc chính trên điện thoại.

`ui-reviewer` không có Bash, Edit hay Write nên không sửa được file.

Dự án web cần cài Playwright một lần. Dự án không dùng Node vẫn cần `package.json` cho bước này:

```bash
npm install -D playwright
npx playwright install chromium
```

Chống lặp giao diện dựa vào ba chỗ: tham chiếu thật bạn đưa vào, danh sách cấm trong skill `design-ui`, và `.claude/design-history.md`. Sau mỗi dự án, chép dòng mới trong `design-history.md` về repo template. Không chép thì dự án sau không biết hướng đó đã dùng.

`skills/ui-ux-pro-max/` là bản rút gọn của [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 2.15.0, giấy phép MIT. Mặc định tra bằng Grep nên **không cần Python**. Có Python 3 thì dùng thêm được script, kết quả xếp theo độ hợp. Nó là kho tra cứu luật UX, biểu đồ, icon, font tiếng Việt, **không quyết định style**: `docs/design.md` và danh sách cấm được ưu tiên hơn. Cập nhật bằng cách tải bản mới của gói npm `ui-ux-pro-max-cli`, đọc lại rồi chép `scripts/` và `data/`. Không cài thêm skill thiết kế khác cùng lúc vì chỉ dẫn mâu thuẫn nhau.

## Kiểm tốc độ và bảo mật

Tài liệu ghi cần kiểm `security`, `performance`, cả hai hay không, và ngưỡng bao nhiêu. Bạn duyệt cùng lúc. Chưa có ngưỡng thì chỉ báo số đo, không chấm nhanh chậm. Gọi riêng: `@agent-perf-tester đo trang đơn hàng`.

- Cài [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) trên máy để đo tải đồng thời. Đo tốc độ trang dùng Playwright đã cài ở trên.
- Điền mục "Kiểm thử tốc độ và bảo mật" trong `.claude/stack.md`: cách seed, xem query plan, quét thư viện, ngưỡng riêng.
- Hai script đo từ chối mọi địa chỉ ngoài localhost. Muốn đo staging của mình thì đặt `ALLOW_HOST`.
- Số đo ở local dùng để so nhánh với `main`, không phải dự báo cho production.

## Chọn hoặc đổi tech

Phần lõi (agent, skill `feature`, quy tắc) dùng cho mọi tech. Tech nằm trong `.claude/stack.md`. Áp dụng bộ có sẵn, chạy tại root repo:

```bash
cp -R stacks/rust-cloudflare/.claude/. .claude/
cat stacks/rust-cloudflare/gitignore >> .gitignore
```

- **Chọn xong thì xoá `stacks/`.** Skill nằm trong đó có thể tự nạp khi Claude đọc file, gây trùng. Cần lại thì chạy `git checkout template/main -- stacks` (thêm remote `template` như mục Cập nhật config).
- **Tech chưa có sẵn:** điền trực tiếp `.claude/stack.md`. Muốn dùng lại thì tạo `stacks/<tên>/` theo cùng cấu trúc.
- **Đổi tech:** xoá rule và skill của bộ cũ trong `.claude/`, chép bộ mới, rồi sửa `.gitignore`. Bộ `rust-cloudflare` gồm `rules/worker-rust.md`, `skills/add-d1-migration/` và `skills/migrate-ui/`.

Lệnh này chỉ đổi chỉ dẫn cho Claude, không tạo hay chuyển đổi code.

## Cấu hình GitHub (một lần)

- Repo `ai-template-cowork`: bật **Settings > General > Template repository**.
- Mỗi repo dự án: tạo ruleset cho `main`, bắt buộc qua pull request và chặn force push. Muốn dấu đỏ chặn merge thật thì thêm check `kiem-tra` vào mục bắt buộc. Bật **secret scanning** và **push protection** nếu gói GitHub có hỗ trợ. Đây là lớp chặn cứng duy nhất khi Claude chạy trên cloud. Repo private thường cần gói GitHub trả phí mới có các tính năng này.

## Máy mới

Cần Claude Code từ 2.1.295 và Git. Trên Windows cần thêm Git Bash vì hook chạy bằng `bash`.

Tuỳ chọn, thiếu vẫn chạy được:

- **GitHub CLI** (`gh auth login`): để AI tự tạo PR, bạn chỉ kiểm và merge. AI tự tìm `gh` kể cả khi nó nằm ngoài PATH. Chưa cài hoặc chưa đăng nhập thì AI push nhánh rồi đưa link, bạn dán mô tả và bấm tạo PR.
- **Python 3:** chỉ để chạy script tra cứu của `ui-ux-pro-max`.

1. Clone repo dự án.
2. Chạy `claude` tại root repo, đăng nhập và trust folder.
3. Tạo `.env` từ `.env.example`, tự điền giá trị của máy đó.
4. Dùng `/status` để xem settings, `/hooks` để xem hook đã nạp.

## Dự án mới

Chọn **Use this template** trên GitHub, clone về, rồi điền mục tiêu trong `CLAUDE.md` và chọn tech. Thay README này bằng README của dự án.

## Cập nhật config

Trong cùng một dự án, commit thay đổi rồi `git pull` trên máy khác.

Dự án đã tạo từ template không tự nhận thay đổi mới. Muốn lấy về, chạy tại dự án đó:

```bash
git remote add template https://github.com/nguyentanphatka/ai-template-cowork.git   # chỉ lần đầu
git fetch template
git checkout template/main -- .claude .github/workflows/feature-pr.yml \
  ':(exclude).claude/stack.md' ':(exclude).claude/design-history.md'
for f in .claude/stack.md .claude/design-history.md; do   # dự án chưa có thì mới lấy về
  [ -f "$f" ] || git checkout template/main -- "$f"
done
git diff --cached
```

Chạy bằng Git Bash trên Windows. `stack.md` và `design-history.md` là của riêng dự án nên không bị ghi đè. Muốn xem dòng mới của template thì chạy `git diff HEAD template/main -- .claude/design-history.md`.

Lệnh `checkout` ghi đè file trùng tên, nên commit thay đổi riêng trước và xem lại diff. File đã xoá ở template không tự bị xoá ở dự án. `.gitignore` không nằm trong `.claude`, xem khác biệt bằng `git diff HEAD template/main -- .gitignore`.

## MCP và secret

Khai báo server trong `.mcp.json`, giá trị thật để ở biến môi trường của từng máy:

```json
{
  "mcpServers": {
    "ten-server": {
      "type": "http",
      "url": "https://example.com/mcp",
      "headers": { "Authorization": "Bearer ${TEN_BIEN_TOKEN}" }
    }
  }
}
```

Không commit `.env`, `~/.claude.json` hay `.claude/settings.local.json`.

## Guardrail cho secret

| Lớp | Chặn gì | Local | Cloud |
|---|---|---|---|
| `deny` trong `settings.json` | Đọc, sửa file `.env`, `.dev.vars`, private key, `~/.ssh`, `~/.aws`; in biến môi trường | Có | Không |
| `hooks/block-secrets.sh` | Ghi key thật vào file hoặc đưa vào lệnh | Có | Không |
| `rules/core.md` | Quét diff bằng cùng script trước khi commit | Chỉ dẫn | Chỉ dẫn |
| `.gitignore` | Commit nhầm file secret | Có | Có |
| Push protection, ruleset | Push key, push thẳng vào `main` | Có | Có |

Bị chặn nhầm thì sửa mẫu trong `block-secrets.sh`, không tắt hook.

## User instruction (ghi chú)

Mẫu instruction cá nhân nằm ở [docs/user-instruction.md](docs/user-instruction.md), chỉ để tham khảo. Claude không tự nạp file này; muốn dùng thì tự chép vào `~/.claude/CLAUDE.md`.

## Giới hạn

- `deny` áp cho tool của Claude và các lệnh đọc file quen thuộc như `cat`. Script tự mở file vẫn đọc được, nên đây là lớp chống nhầm, không phải ranh giới bảo mật.
- Hook chỉ nhận key có tiền tố riêng: AWS, GitHub, GitLab, Anthropic, OpenAI, Google, Slack, Stripe, npm và private key. Mật khẩu, connection string và token không có tiền tố thì không bắt được.
- Lịch hẹn chạy tiếp khi hạn mức reset chỉ sống trong phiên `claude` đang mở. Đóng cửa sổ hoặc tắt máy thì lịch mất, khi đó phải mở lại phiên mới chạy tiếp được.
- Hook duyệt chỉ chặn lúc gọi agent mới. Tiếp tục một agent đang chạy dở (resume), hoặc phiên chính tự viết code, thì không bị chặn. Hook chỉ so nội dung file task, không so file HTML của bản nháp. Nhật ký duyệt nằm riêng ở từng máy: đổi máy giữa chừng thì phải gõ `APPROVED` lại.
- **Mỗi thư mục chỉ nên có một phiên đang chờ duyệt.** Hook ghi chữ `APPROVED` không phân biệt phiên. Hai phiên cùng thư mục thì chữ duyệt có thể ghi nhầm việc. Cần chạy song song thì dùng `git worktree` hoặc clone riêng.
- Hook vòng sửa chỉ đọc nhãn `LUOT` trong lời gọi Dev. Ghi sai số vòng, tiếp tục Dev cũ (resume), hoặc phiên chính tự sửa code thì hook không biết.
- Thread cloud của Project không áp dụng permission, hook, `env` trong `settings.json` và server trong `.mcp.json` của repo. Trên cloud, dùng connector thay cho `.mcp.json`.
