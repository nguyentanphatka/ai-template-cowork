# Stack

- Rust, target `wasm32-unknown-unknown`, chạy trên Cloudflare Workers.
- HTTP: `axum` qua crate `worker` (feature `http`, `axum`, `d1`).
- Dữ liệu quan hệ: D1. File tĩnh: Workers Static Assets.
- Cấu hình: `wrangler.toml`. CLI: `wrangler`.
- Giữ trong gói miễn phí. Thêm R2, KV, Queues hoặc Durable Objects phải nêu lý do và được duyệt. Không dùng dịch vụ trả phí.

## Lệnh
- Cài đặt: `rustup target add wasm32-unknown-unknown && npm ci`
- Migration local: `npx wrangler d1 migrations apply DB --local`
- Chạy local: `npx wrangler dev`
- Format: `cargo fmt --check`
- Lint: `cargo clippy --target wasm32-unknown-unknown --all-targets -- -D warnings`
- Test: `cargo test`
- Build kiểm tra: `npx wrangler deploy --dry-run`

## Kiểm thử tốc độ và bảo mật
- Seed dữ liệu lớn: `npx wrangler d1 execute DB --local --file=<file seed>.sql`
- Xem query plan: `npx wrangler d1 execute DB --local --json --command="EXPLAIN QUERY PLAN <query>"`. Phải thấy `SEARCH ... USING INDEX`, không phải `SCAN`.
- Số dòng đọc: D1 tính hạn mức theo `rows_read` nhưng bản local không trả về số này, nên ở local dựa vào query plan. Số thật xem bằng `npx wrangler d1 insights DB --sort-by=reads`, báo lệnh để người phụ trách tự chạy.
- Quét thư viện: `npm audit --audit-level=high`, và `cargo audit` nếu máy đã cài.
- Staging được phép kiểm: không có. Chỉ ghi hệ thống của dự án này.
- Ngưỡng: không có. Chưa có số thì Tech Lead đề xuất, người dùng chốt trong Tài liệu. Local không đo được giới hạn 10 ms CPU của Workers.

## Cấu trúc
- `src/lib.rs`: entrypoint và router, không chứa logic nghiệp vụ.
- `src/routes/`: handler, chỉ parse input và trả response.
- `src/domain/`: logic thuần, không phụ thuộc `worker`, có unit test.
- `migrations/`: SQL của D1.

## Ràng buộc của Workers
- Không dùng runtime Tokio, thread hay filesystem. Crate phải build được cho `wasm32-unknown-unknown`.
- Mỗi request có 10 ms CPU. Không hash mật khẩu, xử lý ảnh hay parse file lớn trong request.
- Không dựa vào biến global để giữ state giữa các request.

## Quy tắc riêng của stack
- Không chạy `wrangler deploy` hay migration `--remote` khi người dùng chưa yêu cầu.
- API của Cloudflare thay đổi nhanh: tra tài liệu hiện hành, không viết theo trí nhớ.
- Secret đặt bằng `wrangler secret put`, local để trong `.dev.vars`. Không ghi vào code hay `wrangler.toml`.
