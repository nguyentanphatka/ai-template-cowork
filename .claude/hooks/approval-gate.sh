#!/usr/bin/env bash
# Chốt duyệt. Chỉ tin nhắn thật của người dùng mới mở được chốt.
#   record: hook UserPromptSubmit. Người dùng gõ "duyệt" thì ghi mã nội dung của các mục đang "(Chờ duyệt)".
#   check:  hook PreToolUse của Agent. Chặn vai làm tiếp khi mục cần thiết chưa duyệt hoặc đã bị sửa sau khi duyệt.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
log=.claude/approvals.log
input=$(cat)

field() { printf '%s' "$input" | sed -nE 's/.*"'"$1"'"[[:space:]]*:[[:space:]]*"(([^"\\]|\\.)*)".*/\1/p' | head -n 1; }
has() { grep -qE "^## $2 \($3\)" "$1"; }
# Mã nội dung của một mục, không tính dòng tiêu đề, dòng trích lời duyệt và dòng trống.
sum() { awk -v h="## $2 (" 'index($0, "## ") == 1 { on = (index($0, h) == 1); next } on && !/^> Duyệt:/ && NF' "$1" | cksum | tr ' ' '-'; }

if [ "$1" = record ]; then
  text=$(field prompt | sed -E 's/\\n/ /g; s/^[[:space:]]+//; s/[[:space:].!]+$//')
  printf '%s' "$text" | grep -qE '^(duyệt|Duyệt|DUYỆT|đồng ý|Đồng ý|xác nhận|Xác nhận|[Oo][Kk]|[Cc]onfirm)( (đi|nhé|hết|luôn))?$' || exit 0
  for file in docs/tasks/*.md; do
    [ -f "$file" ] || continue
    for name in "Yêu cầu" "Giao diện" "Thiết kế"; do
      has "$file" "$name" "Chờ duyệt" || continue
      echo "$file|$name|$(sum "$file" "$name")" >> "$log"
      echo "Đã ghi nhận người dùng duyệt mục $name trong $file."
    done
  done
  exit 0
fi

role=$(field subagent_type)
case "$role" in
  ui-designer) need="Yêu cầu" ;;
  tech-lead) need="Yêu cầu|Giao diện" ;;
  dev) need="Yêu cầu|Giao diện|Thiết kế" ;;
  *) exit 0 ;;
esac

file=$(field prompt | grep -oE 'docs/tasks/[^/ "\\]+\.md' | head -n 1)
if [ -z "$file" ] || [ ! -f "$file" ]; then
  echo "Chưa gọi được $role: lời giao việc phải nêu đường dẫn file task docs/tasks/<ten-ngan>.md đang có." >&2
  exit 2
fi

IFS='|'
for name in $need; do
  has "$file" "$name" "Bỏ qua" && [ "$name" = "Giao diện" ] && continue
  if ! grep -qxF "$file|$name|$(sum "$file" "$name")" "$log" 2>/dev/null; then
    echo "Chưa gọi được $role: mục $name trong $file chưa được người dùng duyệt, hoặc đã bị sửa sau khi duyệt. Trình lại ý hiểu, đặt tiêu đề \"## $name (Chờ duyệt)\" rồi KẾT THÚC LƯỢT, chờ người dùng gõ \"duyệt\". Không tự duyệt thay." >&2
    exit 2
  fi
done
