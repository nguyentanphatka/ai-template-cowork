---
description: Đo tốc độ database và web ở local, so nhánh với main theo ngưỡng. Dùng sau khi QC đạt, khi thay đổi chạm query, schema, danh sách, endpoint hoặc trang tải nhiều.
---

Chỉ chạy ở local, hoặc staging ghi trong `.claude/stack.md`. Không chạm production. File tạm đặt trong `docs/tasks/<ten-ngan>/`.

## Ngưỡng mặc định

`.claude/stack.md` ghi khác thì theo `.claude/stack.md`.

| Chỉ số | Đạt khi |
|---|---|
| API, p95 khi có tải | ≤ 500 ms |
| Tỷ lệ lỗi khi có tải | < 1% |
| LCP | ≤ 2,5 s |
| CLS | ≤ 0,1 |
| So với `main` | không chậm hơn quá 20%. Chênh dưới 20 ms coi là nhiễu |

## 1. Chuẩn bị

- Seed dữ liệu theo quy mô dự kiến. Không có con số thì dùng 100.000 dòng cho bảng chính và ghi rõ. DB rỗng thì không đo.
- Lấy bản `main` để so: `git worktree add --detach docs/tasks/<ten-ngan>/main origin/main`. Mỗi bản dùng DB riêng, cùng bộ seed.
- Chạy bản build production, không chạy chế độ debug hay hot reload.
- Đo từng bản một, không chạy việc khác cùng lúc. Endpoint hoặc trang mới thì chỉ so với ngưỡng.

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
2. DB có báo số dòng đọc thì so với số dòng trả về. Đọc gấp hơn 10 lần thì xem lại index. Quét bảng nhỏ dưới 1.000 dòng thì bỏ qua.
3. **N+1:** bật log query, gọi endpoint với 1 rồi 20 bản ghi. Số query tăng theo số bản ghi là lỗi.
4. Danh sách phải có giới hạn số dòng.
5. Có migration thì chạy trên DB đã seed, ghi thời gian và bảng nào bị khoá.

## 3. Web

Trang bị ảnh hưởng, đo 5 lần lấy trung vị, giả lập điện thoại và mạng 4G chậm:

```bash
node .claude/skills/perf-test/scripts/vitals.mjs http://localhost:3000/ http://localhost:3000/orders
```

## 4. Tải đồng thời

Mỗi lần một endpoint. Mặc định 20 người dùng trong 30 giây, k6 trả mã khác 0 khi vượt ngưỡng:

```bash
k6 run -e TARGET=http://localhost:3000/api/orders .claude/skills/perf-test/scripts/load.js
```

- Đổi ngưỡng hoặc tải: `-e P95=300 -e VUS=50`.
- Cần đăng nhập hoặc POST: chép script vào `docs/tasks/<ten-ngan>/` rồi sửa. Token lấy từ tài khoản test, truyền bằng `-e`, không ghi vào file.
- Chưa có k6 thì ghi "chưa kiểm được tải đồng thời", không thay bằng vòng lặp `curl`.

## 5. Dọn dẹp

Tắt tiến trình đã bật và chạy `git worktree remove --force docs/tasks/<ten-ngan>/main`.

## Kết quả

### Performance
- **Kết luận:** ĐẠT hoặc CẦN SỬA. Vượt ngưỡng, N+1, danh sách không giới hạn hoặc quét bảng lớn là CẦN SỬA.
- **Điều kiện đo:** số dòng dữ liệu, số người dùng ảo, bản build.
- **Bảng số:** mục đo, `main`, nhánh, chênh lệch, ngưỡng, đạt hay không.
- **Phát hiện:** `file:dòng`, bằng chứng là plan hoặc số đo, cách sửa ngắn nhất.
- **Chưa kiểm được:** nêu lý do.

Số ở local chỉ dùng để so hai bản với nhau, không phải dự báo cho production.
