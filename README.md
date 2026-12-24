# AI template cowork

Toàn bộ config AI nằm trong repo này. Clone về là dùng, không cần cài plugin.

```
CLAUDE.md                  # instruction của dự án
.mcp.json                  # MCP server dùng chung
.env.example               # tên biến môi trường
.claude/
  settings.json            # permission và hook
  skills/plan-task/        # lên phương án, chờ duyệt rồi mới code
  agents/code-reviewer.md  # review độc lập trước khi commit
  hooks/                   # chặn đọc và sửa file secret
```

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
