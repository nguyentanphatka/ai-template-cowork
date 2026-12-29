#!/usr/bin/env bash
# Chặn gọi Dev quá số vòng sửa. Chỉ đọc nhãn LUOT, bảng nhãn ở skills/feature/SKILL.md.
export LC_ALL=C
input=$(cat)
chan() { echo "Chặn vòng sửa: $1" >&2; exit 2; }
[ -n "$input" ] || chan "không đọc được lời gọi."
grep -Eqi '"subagent_type"[[:space:]]*:[[:space:]]*"dev"' <<<"$input" || exit 0
nhan=$(grep -Eo 'LUOT=[A-Za-z0-9-]*' <<<"$input" | sort -u)
[ -n "$nhan" ] || chan "lời gọi dev thiếu nhãn LUOT. Xem bảng nhãn ở .claude/skills/feature/SKILL.md."
so='[1-9][0-9]*'
mau="^LUOT=(lam-(dot|p$so|bs$so)|sua-(dot|p$so|cuoi)-[12]|sua-bs$so-1)$"
[[ "$nhan" =~ $mau ]] && exit 0
chan "nhãn không hợp lệ hoặc đã hết vòng ($nhan). Có hai nhãn khác nhau thì chỉ để một. Còn lỗi nặng thì BA trình Bổ sung và chờ người dùng duyệt. Chỉ còn lỗi nhẹ thì ghi Lỗi còn lại và đi tiếp."
