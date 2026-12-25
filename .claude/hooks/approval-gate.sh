#!/usr/bin/env bash
# Chốt duyệt. Chỉ mở khi người dùng tự gõ đúng một tin nhắn APPROVED, không kèm chữ khác, hoa thường đều được.
#   record: hook UserPromptSubmit. Nhận được APPROVED thì ghi mã nội dung của mục đang "(Chờ duyệt)".
#   check:  hook PreToolUse. Chặn gọi vai làm tiếp khi mục cần thiết chưa duyệt hoặc đã bị sửa sau khi duyệt,
#           chặn lệnh chạm vào nhật ký duyệt, và chặn AI tự gửi hoặc hẹn giờ một tin nhắn APPROVED.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 1
log=.claude/approvals.log
input=$(cat)

field() { printf '%s' "$input" | sed -nE 's/.*"'"$1"'"[[:space:]]*:[[:space:]]*"(([^"\\]|\\.)*)".*/\1/p' | head -n 1; }
block() { echo "$1" >&2; exit 2; }
# Nội dung của một mục, không tính dòng tiêu đề, dòng trích lời duyệt và dòng trống.
section() { awk -v h="## $2 (" 'index($0, "## ") == 1 { on = (index($0, h) == 1); next } on && !/^> Duyệt:/ && NF' "$1"; }
key() { echo "$1|$2|$(section "$1" "$2" | cksum | tr ' ' '-')"; }
names() { grep -oE "^## (Tài liệu|Giao diện|Bổ sung [0-9]+) \($2\)" "$1" | sed -E 's/^## (.*) \(.*/\1/'; }
approved() { grep -qxF "$(key "$1" "$2")" "$log" 2>/dev/null; }

if [ "$1" = record ]; then
  text=$(field prompt | sed -E 's/\\[nrt]/ /g; s/^[[:space:]]+//; s/[[:space:]]+$//' | tr '[:lower:]' '[:upper:]')
  [ "$text" = APPROVED ] || exit 0
  pending=()
  for file in docs/tasks/*.md; do
    [ -f "$file" ] || continue
    while IFS= read -r name; do pending+=("$(key "$file" "$name")"); done < <(names "$file" "Chờ duyệt")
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
    printf '%s' "$input" | grep -qE 'approvals\.log|approval-gate' &&
      block "Không được chạm vào nhật ký duyệt hoặc chốt duyệt bằng lệnh. Chỉ người dùng gõ APPROVED mới mở được chốt."
    printf '%s' "$input" | sed -E 's/\\[nrt]/ /g' | grep -qE '(^|[^A-Za-z0-9_./-])claude[[:space:]].*[Aa][Pp][Pp][Rr][Oo][Vv][Ee][Dd]' &&
      block "Không được chạy phiên Claude khác để tự gửi APPROVED. Chỉ người dùng được gõ."
    exit 0 ;;
  Agent|Task) ;;
  *)
    printf '%s' "$input" | sed -E 's/\\[nrt]/ /g' | grep -qiE ':[[:space:]]*"[[:space:]]*approved[[:space:]]*"' &&
      block "Không được gửi hoặc hẹn giờ tin nhắn APPROVED. Chỉ người dùng được gõ."
    exit 0 ;;
esac

role=$(field subagent_type)
case "$role" in
  ui-designer|dev|code-reviewer|qc|ui-reviewer|perf-tester|security-tester) ;;
  *) exit 0 ;;
esac

file=$(field prompt | grep -oE 'docs/tasks/[^/ "\\]+\.md' | head -n 1)
if [ -z "$file" ]; then
  # Vai kiểm được gọi lẻ, không gắn với tính năng nào.
  case "$role" in ui-designer|dev) ;; *) exit 0 ;; esac
fi
[ -f "$file" ] || block "Chưa gọi được $role: lời giao việc phải nêu đường dẫn file task docs/tasks/<ten-ngan>.md đang có."

need() {
  approved "$file" "$1" ||
    block "Chưa gọi được $role: mục $1 trong $file chưa được người dùng duyệt, hoặc đã bị sửa sau khi duyệt. Trình lại, đặt tiêu đề \"## $1 (Chờ duyệt)\" rồi KẾT THÚC LƯỢT, chờ người dùng tự gõ APPROVED. Không tự duyệt thay."
}

need "Tài liệu"
[ "$role" = ui-designer ] && exit 0
section "$file" "Tài liệu" | grep -qE 'Bản nháp giao diện:[*` ]*không cần' || need "Giao diện"
# Bổ sung còn chờ thì các vai vẫn làm tiếp phần khác. Bổ sung ghi Đã duyệt thì phải có APPROVED thật.
while IFS= read -r name; do need "$name"; done < <(names "$file" "Đã duyệt" | grep '^Bổ sung')
exit 0
