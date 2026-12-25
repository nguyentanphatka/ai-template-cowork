#!/usr/bin/env bash
# Chốt duyệt. Chỉ mở khi người dùng tự gõ đúng một tin nhắn APPROVED (viết hoa, không kèm chữ khác).
#   record: hook UserPromptSubmit. Nhận được APPROVED thì ghi mã nội dung của các mục đang "(Chờ duyệt)".
#   check:  hook PreToolUse. Chặn gọi vai làm tiếp khi mục cần thiết chưa duyệt hoặc đã bị sửa sau khi duyệt,
#           và chặn lệnh shell chạm vào nhật ký duyệt hoặc chính script này.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
log=.claude/approvals.log
input=$(cat)

field() { printf '%s' "$input" | sed -nE 's/.*"'"$1"'"[[:space:]]*:[[:space:]]*"(([^"\\]|\\.)*)".*/\1/p' | head -n 1; }
has() { grep -qE "^## $2 \($3\)" "$1"; }
# Mã nội dung của một mục, không tính dòng tiêu đề, dòng trích lời duyệt và dòng trống.
sum() { awk -v h="## $2 (" 'index($0, "## ") == 1 { on = (index($0, h) == 1); next } on && !/^> Duyệt:/ && NF' "$1" | cksum | tr ' ' '-'; }

if [ "$1" = record ]; then
  text=$(field prompt | sed -E 's/\\[nrt]/ /g; s/^[[:space:]]+//; s/[[:space:]]+$//')
  [ "$text" = APPROVED ] || exit 0
  pending=()
  for file in docs/tasks/*.md; do
    [ -f "$file" ] || continue
    for name in "Yêu cầu" "Giao diện" "Thiết kế"; do
      has "$file" "$name" "Chờ duyệt" && pending+=("$file|$name|$(sum "$file" "$name")")
    done
  done
  case ${#pending[@]} in
    0) echo "Có APPROVED nhưng không có mục nào đang Chờ duyệt. Chưa ghi nhận gì." ;;
    1) echo "${pending[0]}" >> "$log"; echo "Người dùng đã gõ APPROVED cho: ${pending[0]%|*}" ;;
    *) echo "Có APPROVED nhưng ${#pending[@]} mục cùng Chờ duyệt nên không biết duyệt mục nào. Chưa ghi nhận. Chỉ để lại một mục Chờ duyệt, trình lại và chờ APPROVED mới." ;;
  esac
  exit 0
fi

case "$(field tool_name)" in
  Bash|PowerShell)
    printf '%s' "$input" | grep -qE 'approvals\.log|approval-gate' || exit 0
    echo "Không được chạm vào nhật ký duyệt hoặc chốt duyệt bằng lệnh. Chỉ người dùng gõ APPROVED mới mở được chốt." >&2
    exit 2 ;;
esac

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
    echo "Chưa gọi được $role: mục $name trong $file chưa được người dùng duyệt, hoặc đã bị sửa sau khi duyệt. Trình lại ý hiểu, đặt tiêu đề \"## $name (Chờ duyệt)\" rồi KẾT THÚC LƯỢT, chờ người dùng tự gõ APPROVED. Không tự duyệt thay." >&2
    exit 2
  fi
done
