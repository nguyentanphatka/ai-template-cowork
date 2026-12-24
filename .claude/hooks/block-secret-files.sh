#!/usr/bin/env bash
# PreToolUse: exit 2 chặn tool call và gửi stderr cho Claude.
path=$(grep -oE '"file_path"[[:space:]]*:[[:space:]]*"[^"]*"' | head -n 1)

if printf '%s' "$path" | grep -qE '\.env\.(example|sample|template)"$'; then
  exit 0
fi

if printf '%s' "$path" | grep -qE '([/\\"]\.(env|dev\.vars)(\.[^/\\"]+)?|\.(pem|pfx|p12))"$'; then
  echo "File secret bị chặn. Dùng .env.example để biết tên biến, không đọc giá trị thật." >&2
  exit 2
fi
