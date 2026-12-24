---
description: Làm rõ ý tưởng và viết yêu cầu có phạm vi, tiêu chí nghiệm thu. Dùng khi yêu cầu còn mơ hồ hoặc trước khi thiết kế một tính năng.
---

Mô tả **cái gì** và **vì sao**, không mô tả cách làm. Không nêu công nghệ, schema hay API.

## 1. Tìm hiểu

Đọc code và tài liệu liên quan để biết hệ thống đang làm gì. Rà các điểm hay bị bỏ sót:

- Ai dùng, ai không được dùng.
- Luồng chính, luồng lỗi, trạng thái rỗng, giá trị biên, thao tác lặp lại.
- Dữ liệu cá nhân, dữ liệu cũ đã có.
- Dấu hiệu nào cho biết tính năng đã xong.

## 2. Hỏi lại

Không đoán và không tự chọn thay người dùng. Còn điểm nào làm thay đổi mục tiêu, phạm vi hoặc tiêu chí thì **chỉ** đưa ra mục sau rồi dừng:

### Câu hỏi của BA
Đánh số. Mỗi câu nêu vì sao cần biết, các lựa chọn và đề xuất.

Chỉ hỏi điều không tự tìm được. Câu trả lời còn mơ hồ hoặc mâu thuẫn thì hỏi tiếp.

## 3. Xác nhận và trình kết quả

Khi đã rõ, đưa ra cả hai mục rồi dừng chờ duyệt:

### Xác nhận cách hiểu của BA
Diễn đạt lại điều người dùng muốn. Với từng câu đã hỏi: hiểu câu trả lời thế nào và dẫn tới quyết định gì.

### Yêu cầu
- **Mục tiêu:** ai cần, để làm gì, một câu.
- **Trong phạm vi / ngoài phạm vi.**
- **Tiêu chí nghiệm thu:** AC1, AC2... theo dạng "Khi <điều kiện>, <ai> làm <gì>, thì <kết quả quan sát được>".

## Tự kiểm trước khi trình

- Mỗi AC kết luận được bằng đúng hoặc sai. Không dùng từ như "nhanh", "thân thiện" nếu không có con số.
- Có AC cho trường hợp lỗi, không chỉ luồng chính.
- Bỏ được phần nào mà vẫn đạt mục tiêu thì chuyển sang ngoài phạm vi.
