# Nhật ký giao việc — Bài 8

| Lần | Lời giao | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Lập `docs/plans/equipment-request.md` theo thứ tự dữ liệu, API, màn hình; mỗi task có cách kiểm. | Plan 5 task. | Sửa task 1 và 2 trước khi viết code; ghi trong plan. |
| 2 | Làm task 1, tự kiểm cách kiểm, chỉ đi tiếp khi đạt. | Migration thêm cột `equipment`; lịch cũ mặc định `[]`. | Xem `evidence/kiem-tra.md`. |
| 3 | Làm task 2, tự kiểm cách kiểm, dừng sau hai task. | API nhận/hiện thiết bị, từ chối Tivi, đổi giờ giữ thiết bị. | Xem `evidence/kiem-tra.md`. |

Spec không nói cách lưu mảng thiết bị; chọn JSON trong một cột để giữ tương thích lịch cũ. Không thay đổi spec.
