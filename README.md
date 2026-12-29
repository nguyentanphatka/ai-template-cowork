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
  hooks/                   # chặn ghi key thật, chặn chạy tiếp khi bạn chưa duyệt
.github/workflows/         # báo đỏ PR tính năng khi thiếu retro hoặc sửa template
docs/
  phase-sau.md             # việc đã hoãn của cả dự án
  retro/                   # số liệu sau mỗi tính năng
```

## Đội coworker

| Vai | Skill | Việc | Sửa code |
|---|---|---|---|
| Bạn | | Đưa yêu cầu, chốt kiến trúc và công nghệ, duyệt bản nháp giao diện, merge | |
| `ba` | `write-requirements` | Đầu mối duy nhất với bạn. Hỏi tới khi rõ, trình yêu cầu kèm kiến trúc | Không |
| `ui-designer` | `design-ui` | Dựng bản nháp HTML kèm ảnh khi có màn hình mới | Chỉ bản nháp |
| `tech-lead` | `design-solution` | Đưa phương án kỹ thuật cho BA, đọc thử tài liệu, chia task | Không |
| `dev` | `implement-task` | Code, test | Có |
| `code-reviewer` | `review-checklist` | Soát lỗi, bảo mật, độ đơn giản | Không |
| `qc` | `test-acceptance`, `ui-ux-review` | Hai lượt riêng: kiểm chức năng, và soát UI/UX trên ứng dụng đang chạy | Không |
| `ui-reviewer` | `ui-review` | Soát theo bản nháp, nghiệm thu theo yêu cầu ban đầu, đều qua ảnh chụp | Không |
| `perf-tester` | `perf-test` | Đo query, tốc độ trang, tải đồng thời, so với `main` | Không |
| `security-tester` | `security-test` | Kiểm phân quyền, input, phiên, thư viện, key lộ | Không |

Gõ `/feature <mô tả>` để chạy cả luồng:

1. **BA hỏi bạn tới khi rõ.** Chỗ bạn chưa nhắc, như database hay nơi chạy, BA lấy phương án từ Tech Lead.
2. **Đọc thử:** một phiên Tech Lead mới đọc tài liệu và chỉ ra chỗ còn phải đoán, trước khi tới tay bạn.
3. BA trình **một tài liệu**: yêu cầu và kiến trúc tổng quan. **Bạn gõ `APPROVED` lần 1.**
4. Có màn hình mới thì UI Designer gửi bản nháp. **Bạn gõ `APPROVED` lần 2.** Không có thì bỏ bước này.
5. Tech Lead viết thiết kế chi tiết, Dev làm, các vai kiểm tra. Tất cả chỉ làm theo tài liệu đã duyệt.
6. Mọi mục ĐẠT thì tự mở PR tính năng và cập nhật PR retro. **Bạn duyệt và merge.**

**Chỉ `APPROVED` là duyệt.** Gõ thành một tin nhắn riêng, không kèm chữ khác, hoa thường đều được. `ok`, `duyệt`, `đồng ý` không tính. Tài liệu bị sửa sau khi duyệt thì BA trình lại và chờ bạn duyệt lại.

**Giao diện tính theo từng chức năng.** Tài liệu ghi mỗi chức năng một loại:

| Loại | Ví dụ | Cách làm |
|---|---|---|
| `thiết kế` | Thêm màn hình thống kê | Skill `design-ui`, luôn tra UI UX Pro Max. Có màn hình mới thì bạn duyệt bản nháp |
| `migration` | Chuyển trang đơn hàng từ React sang Rust | Skill `migrate-ui` của bộ tech. Phải y hệt bản cũ, máy so từng điểm ảnh |
| `không có` | Sửa API | |

Web đang có thì giữ phong cách cũ. AI chỉ tự nghĩ phong cách mới khi bạn nói rõ.

**Phát sinh khi đang làm:**

| Loại | Xử lý |
|---|---|
| Ý hay thêm | Không làm, ghi vào `docs/phase-sau.md` |
| Bắt buộc, không làm thì tiêu chí đã duyệt không đạt | Dev làm phần tối thiểu để chạy trước, ghi ở "Phần tạm" đầu PR. Phương án nâng cấp hoặc thay thế trình sau, bạn chọn thì thành tính năng mới |
| Tốn tiền, xoá dữ liệu hoặc đổi cấu trúc dữ liệu đang có, đổi kiến trúc, công nghệ, database hay API, thêm thư viện, nới lỏng bảo mật | Dừng phần đó, BA hỏi bạn. Phần khác vẫn làm tiếp |

Lỗi được trả về theo nguyên nhân: sai code về Dev, khó dùng về UI Designer, thiếu yêu cầu về BA. Quá 2 vòng thì trình bạn quyết. Bàn giao được ghi trong `docs/tasks/`.

## Retro và cải thiện template

Sau mỗi tính năng, AI ghi `docs/retro/<tên>.md`: bạn phải nhắc lại mấy lần, duyệt lại mấy lần, làm lại bao nhiêu, đều kèm trích dẫn. Vấn đề gặp từ lần thứ 2 thì kèm đề xuất sửa template.

- **Mỗi lúc chỉ có một PR retro đang mở.** Tính năng sau cập nhật tiếp vào PR đó. Không hỏi trên chat.
- **Merge** là đồng ý toàn bộ. **Đóng PR** là từ chối. **Để đó** thì mọi thứ chạy như cũ. Muốn bỏ một mục thì comment số của mục.
- Hai ô đánh giá trong mô tả PR là tuỳ chọn. Để trống thì AI không đoán.
- PR retro nằm ở repo của từng dự án. Đề xuất ghi "thuộc template" thì chép tay về repo template.

PR từ nhánh `feature/*` báo đỏ khi thiếu file retro hoặc có sửa template. Áp dụng bộ tech trong `stacks/` cũng là sửa template, nên làm trên nhánh khác trước khi chạy `/feature`.

## Chốt chặn

| Lớp | Chặn gì | Local | Cloud |
|---|---|---|---|
| `hooks/approval-gate.sh` | Gọi UI Designer, Dev và các vai kiểm khi chưa có `APPROVED` khớp với nội dung. AI tự ghi nhật ký duyệt, tự gửi hoặc hẹn giờ tin nhắn `APPROVED` | Có | Không |
| `deny` trong `settings.json` | Lệnh merge PR | Có | Không |
| `workflows/feature-pr.yml` | PR tính năng thiếu retro hoặc sửa template. Chỉ báo đỏ, vẫn merge được | Có | Có |
| `rules/core.md` | Tất cả các điều trên | Chỉ dẫn | Chỉ dẫn |

Hook hỏng thì chặn luôn thay vì cho qua, cần Claude Code từ 2.1.295. Muốn sửa chính hook này thì bạn tự sửa hoặc tạm tắt hook.

**Agent** giữ vai, quyền và ai hỏi ai. **Skill** giữ quy trình và mẫu kết quả, nên sửa cách làm việc thì sửa skill. Có thể gọi thẳng skill trong phiên chính, ví dụ `/write-requirements thêm đăng nhập`.

Gọi riêng một vai: `@agent-qc kiểm tra lại luồng đăng nhập`.

`code-reviewer`, `qc`, `perf-tester` và `security-tester` có quyền chạy Bash, nên việc không sửa file của các vai này dựa vào chỉ dẫn, không bị chặn cứng.

## Giao diện web

- **Hướng thiết kế, một lần mỗi dự án, khi web mới hoặc bạn muốn làm mới giao diện:** UI Designer hỏi tham chiếu và nội dung thật, dựng 3 hướng, bạn chọn qua ảnh. Kết quả nằm trong `docs/design.md` và `docs/design/tokens.css`.
- **Màn hình mới:** bản nháp HTML nằm trong `docs/design/<tính năng>/`, được commit để Dev làm theo và để nghiệm thu.
- **Soát hai lần:** lần đầu khi giao diện vừa xong và chưa có backend, lần cuối khi đã ghép dữ liệu thật. QC đo tràn ngang, vùng chạm, tương phản, nhãn, bàn phím bằng script rồi mới soát bằng mắt.

`ui-reviewer` chạy model `sonnet` để khác với model của phiên chính, bớt trùng điểm mù. Đổi ở dòng `model` trong `agents/ui-reviewer.md`. AI soát theo tiêu chí, không thay được người dùng thật: trước khi merge nên tự làm thử việc chính trên điện thoại.

`ui-reviewer` không có Bash, Edit hay Write nên không sửa được file.

Dự án web cần cài Playwright một lần. Dự án không dùng Node vẫn cần `package.json` cho bước này:

```bash
npm install -D playwright
npx playwright install chromium
```

Chống lặp giao diện dựa vào ba chỗ: tham chiếu thật bạn đưa vào, danh sách cấm trong skill `design-ui`, và `.claude/design-history.md`. Sau mỗi dự án, chép dòng mới trong `design-history.md` về repo template. Không chép thì lần cập nhật template sau sẽ ghi đè mất dòng đó.

`skills/ui-ux-pro-max/` là bản rút gọn của [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 2.15.0, giấy phép MIT, cần Python 3. Nó là kho tra cứu luật UX, biểu đồ, icon, font tiếng Việt, **không quyết định style**: `docs/design.md` và danh sách cấm được ưu tiên hơn. Cập nhật bằng cách tải bản mới của gói npm `ui-ux-pro-max-cli`, đọc lại rồi chép `scripts/` và `data/`. Không cài thêm skill thiết kế khác cùng lúc vì chỉ dẫn mâu thuẫn nhau.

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

Cần Claude Code từ 2.1.295, Git, Python 3 và GitHub CLI (`gh auth login`) để mở PR. Trên Windows cần thêm Git Bash vì hook chạy bằng `bash`.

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
git checkout template/main -- .claude .github/workflows/feature-pr.yml
git restore --staged --worktree .claude/stack.md   # giữ tech của dự án
git diff --cached
```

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
- Thread cloud của Project không áp dụng permission, hook, `env` trong `settings.json` và server trong `.mcp.json` của repo. Trên cloud, dùng connector thay cho `.mcp.json`.
