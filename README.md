# AI template cowork

Toàn bộ config AI nằm trong repo này. Clone về là dùng, không cần cài plugin.

```
CLAUDE.md                  # mục tiêu và quy tắc chung, không phụ thuộc tech
.mcp.json                  # MCP server dùng chung
.env.example               # tên biến môi trường
stacks/                    # các bộ tech để chọn
.claude/
  stack.md                 # tech đang dùng: stack, lệnh, cấu trúc, ràng buộc
  settings.json            # permission và hook
  skills/feature/          # điều phối cả đội làm một tính năng
  skills/<skill của vai>/  # quy trình làm việc của từng vai
  agents/                  # đội coworker: ba, tech-lead, dev, code-reviewer, qc
  hooks/                   # chặn đọc và sửa file secret
```

## Đội coworker

| Vai | Skill | Việc | Sửa code |
|---|---|---|---|
| Bạn | | Đưa yêu cầu, duyệt phương án, merge | |
| `ba` | `write-requirements` | Phạm vi, tiêu chí nghiệm thu | Không |
| `tech-lead` | `design-solution` | Giải pháp, chia task | Không |
| `dev` | `implement-task` | Code, test | Có |
| `code-reviewer` | `review-checklist` | Soát lỗi, bảo mật, độ đơn giản | Không |
| `qc` | `test-acceptance` | Kiểm thử theo tiêu chí nghiệm thu | Không |

Gõ `/feature <mô tả>` để chạy cả luồng: BA, **bạn duyệt yêu cầu**, Tech Lead, **bạn duyệt thiết kế**, Dev, Reviewer cùng QC, **bạn merge**. BA và Tech Lead hỏi lại khi chưa rõ, rồi trình lại cách hiểu để bạn xác nhận trước khi giao xuống vai sau. Dev, Reviewer và QC không hỏi bạn: vướng yêu cầu thì hỏi BA, vướng kỹ thuật thì hỏi Tech Lead. Bàn giao được ghi trong `docs/tasks/`.

**Agent** giữ vai, quyền và ai hỏi ai. **Skill** giữ quy trình và mẫu kết quả, nên sửa cách làm việc thì sửa skill. Có thể gọi thẳng skill trong phiên chính, ví dụ `/write-requirements thêm đăng nhập`.

Gọi riêng một vai: `@agent-qc kiểm tra lại luồng đăng nhập`.

`code-reviewer` và `qc` có quyền chạy Bash để xem diff và chạy test, nên việc không sửa file của hai vai này dựa vào chỉ dẫn, không bị chặn cứng.

## Chọn hoặc đổi tech

Phần lõi (agent, skill `feature`, quy tắc) dùng cho mọi tech. Tech nằm trong `.claude/stack.md`. Áp dụng bộ có sẵn, chạy tại root repo:

```bash
cp -R stacks/rust-cloudflare/.claude/. .claude/
cat stacks/rust-cloudflare/gitignore >> .gitignore
```

- **Tech chưa có sẵn:** điền trực tiếp `.claude/stack.md`. Muốn dùng lại thì tạo `stacks/<tên>/` theo cùng cấu trúc.
- **Đổi tech:** xoá rule và skill của bộ cũ trong `.claude/`, chép bộ mới, rồi sửa `.gitignore`. Bộ `rust-cloudflare` gồm `rules/worker-rust.md` và `skills/add-d1-migration/`.

Lệnh này chỉ đổi chỉ dẫn cho Claude, không tạo hay chuyển đổi code.

## Cấu hình GitHub (một lần)

Repo `ai-template-cowork` cần bật **Settings > General > Template repository** trên GitHub.

## Máy mới

Cần Claude Code và Git. Trên Windows cần thêm Git Bash vì hook chạy bằng `bash`.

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

Lệnh `checkout` ghi đè file trùng tên trong `.claude`, nên commit thay đổi riêng trước và xem lại diff. File đã xoá ở template không tự bị xoá ở dự án.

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

## Giới hạn

- Hook chỉ chặn tool Read, Edit, Write trên file `.env*`, `.dev.vars*`, `.pem`, `.pfx`, `.p12`. Lệnh shell vẫn có thể đọc các file này, nên đây là lớp chống nhầm, không phải ranh giới bảo mật.
- Thread cloud của Project không áp dụng permission, hook và `env` trong `settings.json` của repo.
