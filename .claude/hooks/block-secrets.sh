#!/usr/bin/env bash
# Quét key thật trong stdin. Exit 2 nếu có: hook PreToolUse chặn tool call, còn khi gọi tay thì dừng commit.
# Chỉ gồm mẫu có tiền tố riêng để ít báo nhầm. Không in giá trị tìm thấy.
patterns='-----BEGIN [A-Z ]*PRIVATE KEY-----'
patterns+='|(AKIA|ASIA)[0-9A-Z]{16}'                       # AWS
patterns+='|gh[pousr]_[0-9A-Za-z]{36}'                     # GitHub
patterns+='|github_pat_[0-9A-Za-z_]{40,}'                  # GitHub fine-grained
patterns+='|glpat-[0-9A-Za-z_-]{20}'                       # GitLab
patterns+='|sk-(ant|proj|svcacct)-[0-9A-Za-z_-]{20,}'      # Anthropic, OpenAI
patterns+='|sk-[0-9A-Za-z]{40,}'                           # OpenAI kiểu cũ
patterns+='|AIza[0-9A-Za-z_-]{35}'                         # Google
patterns+='|xox[abeprs]-[0-9A-Za-z-]{10,}'                 # Slack
patterns+='|[rs]k_live_[0-9A-Za-z]{20,}'                   # Stripe
patterns+='|npm_[0-9A-Za-z]{36}'                           # npm

# Bỏ old_string để vẫn sửa được file đang lộ key.
if sed -E 's/"old_string"[[:space:]]*:[[:space:]]*"([^"\\]|\\.)*"//g' | grep -qE -e "$patterns"; then
  echo "Có key hoặc token thật trong nội dung. Để giá trị trong biến môi trường, chỉ ghi tên biến vào .env.example. Key đã lộ thì phải thu hồi và tạo lại." >&2
  exit 2
fi
