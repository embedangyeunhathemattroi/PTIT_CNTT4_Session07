# Nhật ký giao việc — Bài 11

| Lần | Lời giao | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Đọc từng câu spec, lập tình huống và phân loại trước khi sửa code. | Bảng 8 tình huống ở `bang-lech-spec.md`. | So với mã gốc và điều kiện dữ liệu; xếp mức nguy hiểm. |
| 2 | Bổ sung spec cho chỗ chưa nói, lập plan theo mức nguy hiểm. | Spec thêm điều cấm sửa lịch sử, đổi giờ một buổi, xác nhận tuần trống; plan 5 bước. | Đọc diff spec và plan trước khi sửa. |
| 3 | Sửa code theo plan và thử lại; xem DB bằng `npm run show:bookings`. | Sửa API, form, danh sách. | Chạy `evidence/verify.mjs`, build và `npm run show:bookings`; kết quả ở `evidence/kiem-tra.md`. |

Chỗ lệch quan trọng: hủy `following` từng cập nhật cả `series_id` nên buổi trước mất. Đã đổi điều kiện ngày và kiểm lại tuần 1 còn, tuần 2–3 bị hủy. Chỗ spec không nói được quyết trước khi sửa: buổi quá khứ giữ nguyên vì đây là lịch sử đã họp.
