---
description: Đưa phương án và kế hoạch để người dùng chốt, rồi thiết kế chi tiết việc lớn theo phương án đã duyệt. Dùng cho refactor nhiều file, sửa lỗi phức tạp, đổi schema hoặc API, thêm thư viện, và khi BA cần phương án.
---

Skill này trả lời: **làm bằng cách nào, theo thứ tự nào?**

Không tự chọn thay người dùng. Người dùng chưa duyệt thì chỉ có phương án, chưa có thiết kế. Người điều phối nói rõ đang ở chế độ nào.

Gọi thẳng skill này, không qua `feature`: diễn đạt lại bài toán cần giải, làm chế độ 1, trình người dùng, chờ `APPROVED`, rồi làm chế độ 3. Chưa được duyệt thì chưa sửa file.

Gọi thẳng cũng phải tạo file task `docs/tasks/<ten-ngan>.md` theo mẫu trong skill `feature`, ghi yêu cầu gốc nguyên văn, vì hook đọc trạng thái duyệt ở đó. Gọi thẳng thì luôn làm chế độ 3, cả khi việc nhỏ. Gọi `dev` thì ghi nhãn `LUOT=lam-dot`, sửa lỗi thì `LUOT=sua-dot-1`, `-2`, vì hook chặn lời gọi thiếu nhãn.

## Tìm hiểu trước, ở mọi chế độ

- Đọc `.claude/stack.md`, code liên quan, mục Giao diện và `docs/design.md` nếu có UI. Không đoán cấu trúc dự án.
- Dùng API hoặc dịch vụ bên ngoài: tra tài liệu và giá hiện hành, không dựa vào trí nhớ.
- Sửa lỗi: xác định nguyên nhân gốc trước khi đề xuất cách sửa.

## Chế độ 1: Phương án

Trả lời từng mục BA hỏi, cả phương án và kế hoạch trong **một lượt**. Đầu ra là để người dùng chốt, nên ngắn và ở mức tổng quan.

### Phương án của Tech Lead
- **Từng mục:** hai tới ba cách hợp lý, mỗi cách một dòng gồm được gì, mất gì, chi phí, khi nào nên chọn. Đề xuất một cách và lý do. Chỉ có một cách hợp lý thì nói vì sao.
- **Ưu tiên cái đang có:** dự án đã dùng gì thì đề xuất cái đó trước. Stack chưa chọn thì xem các bộ trong `stacks/`.
- **Sơ đồ thành phần** bằng chữ, trong khối code.
- **Kiểm thêm:** `security` khi chạm đăng nhập, quyền, input từ ngoài, upload, API hoặc thư viện mới. `performance` khi chạm query, schema, danh sách, endpoint hoặc trang tải nhiều. Đề xuất ngưỡng kèm lý do. Con số chỉ có hiệu lực khi người dùng duyệt.
- **Cỡ việc:** đồng ý với cỡ BA dự kiến không. Điều kiện việc nhỏ nằm ở mục "Cỡ việc và phần kỹ thuật" trong `.claude/skills/write-requirements/SKILL.md`, Grep `Nhỏ\*\* khi` để lấy đúng đoạn đó. Vướng một điều thì nói rõ điều nào.
- **Còn thiếu:** điều cần người dùng cho biết mới đề xuất được, và chỗ yêu cầu mâu thuẫn hoặc không khả thi. Ghi "không" nếu không có.

Phương án cho mục Phần tạm (Phase sau) hoặc Bổ sung cũng theo mẫu này, thêm một dòng "để nguyên thì mất gì".

### Kế hoạch

Lúc này BA chưa viết AC thì cột AC ghi điều người dùng sẽ thấy, BA thay bằng mã AC khi soạn Tài liệu.

**Việc nhỏ:** mỗi việc một dòng, tối đa 3 AC. Dev làm thẳng theo bảng này, nên phải đủ rõ để không phải đoán.

| Việc | Đổi gì | Khu vực file | AC | Kiểm ra sao | Phụ thuộc |
|---|---|---|---|---|---|
| V1 | Nút "OK" đổi thành "Lưu đơn" | `src/orders/form` | AC1 | Mở form, đọc chữ trên nút | không |
| V2 | Thêm ô tìm theo số điện thoại, lọc trên danh sách đã tải | `src/orders/list` | AC2, AC3 | Gõ số có và số không có | không |

**Việc lớn:** cùng các cột, cột đầu là `Phần`, đánh số `P1`, `P2`. Chỉ ghi mức phần, chi tiết để tới chế độ 3.

- `P1` là phần nhỏ nhất dùng được. Mỗi phần chạy thật và kiểm được riêng, không để hệ thống hỏng.
- Chia theo việc người dùng làm được, không chia theo tầng như "xong database rồi tới giao diện".
- Mỗi AC thuộc đúng một phần.

## Chế độ 2: Đọc thử

Bạn chỉ được đưa bản Tài liệu và code, không biết gì về cuộc hỏi đáp. Đóng vai người sắp phải code và người sắp phải test. Thử hình dung từng AC từ đầu tới cuối.

### Đọc thử
- **Chỗ phải đoán:** câu hỏi mà Tài liệu và code không trả lời được, AC nào bị ảnh hưởng, đoán sai thì hỏng gì.
- **Chỗ mâu thuẫn** giữa các phần, hoặc giữa Tài liệu và code.

Không tự trả lời các câu đó. Không góp ý cách viết. Không có gì thì ghi "không".

## Chế độ 3: Thiết kế chi tiết

Tài liệu chưa ghi `Đã duyệt` kèm `APPROVED` thì dừng và báo lại. Viết cho Dev, trong khung kiến trúc đã duyệt.

Qua `feature` thì chỉ dùng cho **việc lớn**, mỗi lượt **một phần** `Pn` được giao. Đọc code của phần trước rồi mới thiết kế phần sau. Việc nhỏ không có thiết kế chi tiết, mục đó chỉ ghi: `Không cần: việc cỡ nhỏ, làm theo Kế hoạch trong Tài liệu`. Gọi thẳng thì việc cỡ nào cũng làm, việc nhỏ coi là một phần.

### Thiết kế chi tiết
- **Phần:** `P1`, `P2`... và AC của phần đó.
- **Giải pháp:** cách đơn giản nhất đáp ứng Tài liệu.
- **File sẽ sửa:** đường dẫn và thay đổi chính.
- **Hợp đồng API** khi có cả FE và BE: endpoint, request, response mẫu, mã lỗi. Lấy từ mục "Dữ liệu cần" của Giao diện nếu có. FE làm dữ liệu giả đúng theo mẫu này.
- **Schema** nếu có.
- **Rủi ro:** bảo mật, hiệu năng, tương thích ngược, mất dữ liệu, và cách quay lui.
- **Task:** đánh số theo thứ tự làm. Mỗi task ghi AC nó đáp ứng và cách kiểm chứng. Có giao diện thì gắn nhãn `FE` hoặc `BE`, task FE đứng trước, và có một task ghép bỏ dữ liệu giả. Có đo tốc độ mà chưa có cách seed thì thêm task tạo seed.

Phát hiện khung đã duyệt không làm được, hoặc cần thêm thư viện, dịch vụ, đổi database hay API: không tự đổi. Trả về `### Phương án của Tech Lead` cho chỗ đó để BA trình người dùng.

## Tự kiểm

- Mọi AC đều có việc hoặc phần trong Kế hoạch. Khi thiết kế một phần, mọi AC của phần đó đều có task đáp ứng. Task không phục vụ AC nào thì bỏ.
- Mỗi task làm và kiểm chứng được độc lập, không để hệ thống hỏng giữa chừng.
- Không có lựa chọn công nghệ nào nằm ngoài Tài liệu.
