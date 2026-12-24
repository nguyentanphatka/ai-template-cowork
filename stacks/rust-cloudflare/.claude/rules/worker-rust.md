---
paths:
  - "src/**/*.rs"
---

- Handler axum có `await` tới D1, KV, R2 hoặc `fetch` phải gắn `#[worker::send]`, nếu không sẽ lỗi `Handler<_, _> is not satisfied`.
- Lấy binding từ `Env` qua `State<Env>`.
- SQL luôn dùng `prepare(...).bind(...)`, không nối chuỗi. Truy vấn danh sách phải có `LIMIT`.
- Không `unwrap()` hay `expect()` trên đường xử lý request: panic làm hỏng cả isolate và các request đang chạy trên đó.
- Lỗi trả cho client không chứa chi tiết nội bộ. Ghi chi tiết bằng `console_error!`.
