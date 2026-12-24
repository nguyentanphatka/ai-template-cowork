# AI template cowork

Toàn bộ config AI nằm trong repo này. Clone về là dùng, không cần cài plugin.

```
CLAUDE.md                  # instruction của dự án
.mcp.json                  # MCP server dùng chung
.env.example               # tên biến môi trường
.claude/
  settings.json            # permission và hook
  skills/feature/          # điều phối cả đội làm một tính năng
  skills/plan-task/        # lên phương án, chờ duyệt rồi mới code
  agents/                  # đội coworker: ba, tech-lead, dev, code-reviewer, qc
  hooks/                   # chặn đọc và sửa file secret
```

## Đội coworker

| Vai | Việc | Sửa code |
|---|---|---|
| Bạn | Đưa yêu cầu, duyệt phương án, merge | |
| `ba` | Phạm vi, tiêu chí nghiệm thu | Không |
| `tech-lead` | Giải pháp, chia task | Không |
| `dev` | Code, test | Có |
| `code-reviewer` | Soát lỗi, bảo mật, độ đơn giản | Không |
| `qc` | Kiểm thử theo tiêu chí nghiệm thu | Không |

Gõ `/feature <mô tả>` để chạy cả luồng: BA, **bạn duyệt yêu cầu**, Tech Lead, **bạn duyệt thiết kế**, Dev, Reviewer cùng QC, **bạn merge**. BA và Tech Lead hỏi lại khi chưa rõ, rồi trình lại cách hiểu để bạn xác nhận trước khi giao xuống vai sau. Bàn giao được ghi trong `docs/tasks/`.

Gọi riêng một vai: `@agent-qc kiểm tra lại luồng đăng nhập`.

`code-reviewer` và `qc` có quyền chạy Bash để xem diff và chạy test, nên việc không sửa file của hai vai này dựa vào chỉ dẫn, không bị chặn cứng.

## Cấu hình GitHub (một lần)

Repo `ai-template-cowork` cần bật **Settings > General > Template repository** trên GitHub.

## Máy mới

Cần Claude Code và Git. Trên Windows cần thêm Git Bash vì hook chạy bằng `bash`.

1. Clone repo dự án.
2. Chạy `claude` tại root repo, đăng nhập và trust folder.
3. Tạo `.env` từ `.env.example`, tự điền giá trị của máy đó.
4. Dùng `/status` để xem settings, `/hooks` để xem hook đã nạp.

## Dự án mới

Chọn **Use this template** trên GitHub, clone về, rồi điền các mục TODO trong `CLAUDE.md`. Thay README này bằng README của dự án.

## Cập nhật config

Trong cùng một dự án, commit thay đổi rồi `git pull` trên máy khác.

Dự án đã tạo từ template không tự nhận thay đổi mới. Muốn lấy về, chạy tại dự án đó:

```bash
git remote add template https://github.com/nguyentanphatka/ai-template-cowork.git   # chỉ lần đầu
git fetch template
git checkout template/main -- .claude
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

- Hook chỉ chặn tool Read, Edit, Write trên file `.env*`, `.pem`, `.pfx`, `.p12`. Lệnh shell vẫn có thể đọc các file này, nên đây là lớp chống nhầm, không phải ranh giới bảo mật.
- Thread cloud của Project không áp dụng permission, hook và `env` trong `settings.json` của repo.
