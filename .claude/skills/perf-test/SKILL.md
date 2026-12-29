---
description: Đo tốc độ database và web ở local, so nhánh với main theo ngưỡng người dùng đã duyệt. Dùng sau khi QC đạt, khi thay đổi chạm query, schema, danh sách, endpoint hoặc trang tải nhiều.
---

Trả lời câu hỏi **"thay đổi này có chậm hơn ngưỡng đã duyệt không?"**.

Chỉ chạy ở local, hoặc staging ghi trong `.claude/stack.md`. Không chạm production. File tạm đặt trong `docs/tasks/<ten-ngan>/`.

**Kiểm lại hẹp**, khi được gọi lại sau vòng sửa: chỉ đo lại lỗi đã báo và mục đo dùng chung file vừa sửa. Cách đo, dữ liệu và ngưỡng giữ như lượt đầu.

## Ngưỡng

**Không tự đặt ngưỡng.** Chỉ dùng số trong Tài liệu đã duyệt, không có thì số trong `.claude/stack.md`. Cả hai đều không có thì báo số đo và ghi "không có ngưỡng", không kết luận nhanh hay chậm.

Số tham khảo để Tech Lead đề xuất cho người dùng chốt, không tự áp dụng: API p95 khi có tải 500 ms, tỷ lệ lỗi 1%, LCP 2,5 s, CLS 0,1, chậm hơn `main` không quá 20%.

## 1. Chuẩn bị

- Seed dữ liệu theo quy mô ghi trong Tài liệu. Không có con số thì trả về `### Câu hỏi cho BA`, không tự chọn. DB rỗng thì không đo.
- Lấy bản `main` để so: `git worktree add --detach docs/tasks/<ten-ngan>/main origin/main`. Mỗi bản dùng DB riêng, cùng bộ seed.
- Chạy bản build production, không chạy chế độ debug hay hot reload.
- Đo từng bản một, không chạy việc khác cùng lúc. Endpoint hoặc trang mới thì không có bản cũ để so.

## 2. Database

Với mỗi query mà thay đổi thêm hoặc sửa:

1. Xem query plan trên DB đã seed:

   | DB | Lệnh | Dấu hiệu xấu |
   |---|---|---|
   | SQLite, D1 | `EXPLAIN QUERY PLAN` | `SCAN` |
   | PostgreSQL | `EXPLAIN (ANALYZE, BUFFERS)` | `Seq Scan` trên bảng lớn |
   | MySQL | `EXPLAIN ANALYZE` | `Table scan` |
   | SQL Server | `SET STATISTICS IO, TIME ON` và actual plan | `Table Scan`, `Clustered Index Scan`, logical reads cao |

   `ANALYZE` chạy thật câu lệnh. Với INSERT, UPDATE, DELETE thì bọc trong transaction rồi rollback.
2. DB có báo số dòng đọc thì so với số dòng trả về. Đọc nhiều hơn hẳn thì xem lại index.
3. **N+1:** bật log query, gọi endpoint với 1 rồi 20 bản ghi. Số query tăng theo số bản ghi là lỗi.
4. Danh sách phải có giới hạn số dòng.
5. Có migration thì chạy trên DB đã seed, ghi thời gian và bảng nào bị khoá.

## 3. Web

Trang bị ảnh hưởng, đo 5 lần lấy trung vị, giả lập điện thoại và mạng 4G chậm:

```bash
node .claude/skills/perf-test/scripts/vitals.mjs http://localhost:3000/ http://localhost:3000/orders
```

## 4. Tải đồng thời

Mỗi lần một endpoint. `VUS` là số người dùng đồng thời, `P95` tính bằng ms, `ERR` là tỷ lệ lỗi, đều lấy từ Tài liệu. Có ngưỡng thì k6 trả mã khác 0 khi vượt:

```bash
k6 run -e TARGET=http://localhost:3000/api/orders -e VUS=<số> -e P95=<ms> -e ERR=<0.01> .claude/skills/perf-test/scripts/load.js
```

- Không có ngưỡng thì bỏ `P95` và `ERR`. `VUS` bắt buộc.
- Cần đăng nhập hoặc POST: chép script vào `docs/tasks/<ten-ngan>/` rồi sửa. Token lấy từ tài khoản test, truyền bằng `-e`, không ghi vào file.
- Chưa có k6 thì ghi "chưa kiểm được tải đồng thời", không thay bằng vòng lặp `curl`.

## 5. Dọn dẹp

Tắt tiến trình đã bật và chạy `git worktree remove --force docs/tasks/<ten-ngan>/main`.

## Kết quả

Số ở local chỉ dùng để so hai bản với nhau, không phải dự báo cho production.

### Performance
- **Kết luận:** ĐẠT hoặc CẦN SỬA. Vượt ngưỡng đã duyệt, N+1, danh sách không giới hạn hoặc quét toàn bảng ở bảng lớn dần theo thời gian là CẦN SỬA.
- **Điều kiện đo:** số dòng dữ liệu, số người dùng ảo, bản build.
- **Bảng số:** mục đo, `main`, nhánh, chênh lệch, ngưỡng và nguồn của ngưỡng, đạt hay không.
- **Phát hiện:** `file:dòng`, bằng chứng là plan hoặc số đo, cách sửa ngắn nhất.
- **Chưa kiểm được:** nêu lý do.
- **Đếm lỗi:** nặng X, nhẹ Y. Quy mức theo `.claude/rules/core.md`.

## Tự kiểm

- Mỗi số ghi được lệnh đã đo, mỗi ngưỡng ghi được nguồn.
