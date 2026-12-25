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
```

## Đội coworker

| Vai | Skill | Việc | Sửa code |
|---|---|---|---|
| Bạn | | Đưa yêu cầu, chọn hướng giao diện, duyệt phương án, merge | |
| `ba` | `write-requirements` | Hỏi tới khi rõ bức tranh tổng thể, viết phạm vi và tiêu chí nghiệm thu | Không |
| `ui-designer` | `design-ui` | Thiết kế luồng và màn hình, dựng bản mẫu HTML kèm ảnh để bạn duyệt | Chỉ bản mẫu |
| `tech-lead` | `design-solution` | Giải pháp, chia task | Không |
| `dev` | `implement-task` | Code, test | Có |
| `code-reviewer` | `review-checklist` | Soát lỗi, bảo mật, độ đơn giản | Không |
| `qc` | `test-acceptance` | Kiểm thử theo tiêu chí nghiệm thu, chụp màn hình | Không |
| `ui-reviewer` | `ui-review` | Soát sớm theo bản mẫu, nghiệm thu theo yêu cầu ban đầu, đều qua ảnh chụp | Không |
| `perf-tester` | `perf-test` | Đo query, tốc độ trang, tải đồng thời, so với `main` | Không |
| `security-tester` | `security-test` | Kiểm phân quyền, input, phiên, thư viện, key lộ | Không |

Gõ `/feature <mô tả>` để chạy cả luồng:

1. BA hỏi bạn tới khi rõ, **bạn duyệt yêu cầu**.
2. UI Designer dựng bản mẫu, **bạn duyệt giao diện qua ảnh**.
3. Tech Lead chốt hợp đồng API và chia task, **bạn duyệt thiết kế**.
4. Dev làm giao diện với dữ liệu giả, UI Reviewer soát sớm, rồi mới làm backend và ghép.
5. Reviewer, QC kiểm. UI Reviewer nghiệm thu từng tiêu chí theo yêu cầu ban đầu.
6. Performance và Security nếu thiết kế yêu cầu.
7. Mọi mục ĐẠT thì tự mở PR vào `main`, **bạn duyệt và merge**.

**Chỉ bạn được duyệt.** Vòng 1 của BA luôn dừng lại chờ bạn. Gõ `APPROVED` thành một tin nhắn riêng, viết hoa, không kèm chữ khác để đi tiếp. `ok`, `duyệt`, `đồng ý`, `approved` đều không tính. Yêu cầu bị sửa sau khi duyệt thì BA trình lại phần thay đổi và chờ bạn duyệt lại. Trên máy local, hook `approval-gate.sh` chặn gọi UI Designer, Tech Lead và Dev khi chưa có `APPROVED` khớp với nội dung, và chặn Claude tự ghi nhật ký duyệt bằng lệnh shell. Muốn sửa chính hook này thì bạn tự sửa hoặc tạm tắt hook. Trên cloud hook không chạy, chỉ còn chỉ dẫn.

Lỗi được trả về theo nguyên nhân: sai code về Dev, khó dùng về UI Designer, thiếu yêu cầu về BA. Quá 2 vòng thì trình bạn quyết. Tính năng không có giao diện bỏ bước 2 và phần soát giao diện.

Chỉ BA, UI Designer và Tech Lead hỏi bạn. Các vai còn lại hỏi ba vai đó. Bàn giao được ghi trong `docs/tasks/`.

**Agent** giữ vai, quyền và ai hỏi ai. **Skill** giữ quy trình và mẫu kết quả, nên sửa cách làm việc thì sửa skill. Có thể gọi thẳng skill trong phiên chính, ví dụ `/write-requirements thêm đăng nhập`.

Gọi riêng một vai: `@agent-qc kiểm tra lại luồng đăng nhập`.

`code-reviewer`, `qc`, `perf-tester` và `security-tester` có quyền chạy Bash, nên việc không sửa file của các vai này dựa vào chỉ dẫn, không bị chặn cứng.

## Giao diện web

- **Hướng thiết kế, một lần mỗi dự án:** UI Designer hỏi tham chiếu và nội dung thật, dựng 3 hướng, bạn chọn qua ảnh. Kết quả nằm trong `docs/design.md` và `docs/design/tokens.css`.
- **Màn hình, mỗi tính năng:** bản mẫu HTML nằm trong `docs/design/<tính năng>/`, được commit để Dev làm theo và để nghiệm thu.
- **Soát hai lần:** lần đầu khi giao diện vừa xong và chưa có backend, lần cuối khi đã ghép dữ liệu thật.

`ui-reviewer` chạy model `sonnet` để khác với model của phiên chính, bớt trùng điểm mù. Đổi ở dòng `model` trong `agents/ui-reviewer.md`. AI soát theo tiêu chí, không thay được người dùng thật: trước khi merge nên tự làm thử việc chính trên điện thoại.

`ui-reviewer` không có Bash, Edit hay Write nên không sửa được file.

Dự án web cần cài Playwright một lần. Dự án không dùng Node vẫn cần `package.json` cho bước này:

```bash
npm install -D playwright
npx playwright install chromium
```

Chống lặp giao diện dựa vào ba chỗ: tham chiếu thật bạn đưa vào, danh sách cấm trong skill `design-ui`, và `.claude/design-history.md`. Sau mỗi dự án, chép dòng mới trong `design-history.md` về repo template. Không chép thì lần cập nhật template sau sẽ ghi đè mất dòng đó.

Skill ngoài như `frontend-design` là tuỳ chọn. Có cài thì `design-ui` tự dùng. Không cài nhiều skill thiết kế cùng lúc vì chỉ dẫn của chúng mâu thuẫn nhau.

## Kiểm tốc độ và bảo mật

Tech Lead ghi trong thiết kế là cần kiểm `security`, `performance`, cả hai hay không, bạn duyệt cùng lúc. Gọi riêng: `@agent-perf-tester đo trang đơn hàng`.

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
- **Đổi tech:** xoá rule và skill của bộ cũ trong `.claude/`, chép bộ mới, rồi sửa `.gitignore`. Bộ `rust-cloudflare` gồm `rules/worker-rust.md` và `skills/add-d1-migration/`.

Lệnh này chỉ đổi chỉ dẫn cho Claude, không tạo hay chuyển đổi code.

## Cấu hình GitHub (một lần)

- Repo `ai-template-cowork`: bật **Settings > General > Template repository**.
- Mỗi repo dự án: tạo ruleset cho `main`, bắt buộc qua pull request và chặn force push. Bật **secret scanning** và **push protection** nếu gói GitHub có hỗ trợ. Đây là lớp chặn cứng duy nhất khi Claude chạy trên cloud. Repo private thường cần gói GitHub trả phí mới có các tính năng này.

## Máy mới

Cần Claude Code, Git và GitHub CLI (`gh auth login`) để mở PR. Trên Windows cần thêm Git Bash vì hook chạy bằng `bash`.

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
git checkout template/main -- .claude
git restore --staged --worktree .claude/stack.md   # giữ tech của dự án
git diff --cached
```

Lệnh `checkout` ghi đè file trùng tên trong `.claude`, nên commit thay đổi riêng trước và xem lại diff. File đã xoá ở template không tự bị xoá ở dự án. `.gitignore` không nằm trong `.claude`, xem khác biệt bằng `git diff HEAD template/main -- .gitignore`.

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

## Giới hạn

- `deny` áp cho tool của Claude và các lệnh đọc file quen thuộc như `cat`. Script tự mở file vẫn đọc được, nên đây là lớp chống nhầm, không phải ranh giới bảo mật.
- Hook chỉ nhận key có tiền tố riêng: AWS, GitHub, GitLab, Anthropic, OpenAI, Google, Slack, Stripe, npm và private key. Mật khẩu, connection string và token không có tiền tố thì không bắt được.
- Hook duyệt chỉ chặn lúc gọi agent mới. Tiếp tục một agent đang chạy dở (resume) thì không bị chặn, và nhật ký duyệt nằm riêng ở từng máy: đổi máy giữa chừng thì phải gõ `APPROVED` lại.
- Thread cloud của Project không áp dụng permission, hook, `env` trong `settings.json` và server trong `.mcp.json` của repo. Trên cloud, dùng connector thay cho `.mcp.json`.
