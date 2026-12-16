# Kết quả kiểm sau sửa

Chạy `node ../evidence/verify.mjs` từ `app`: 13 khẳng định đạt, gồm 13 tuần bị từ chối; ngày quá khứ bị từ chối; tạo chuỗi 3 tuần; đổi giờ giữ liên kết; hủy từ tuần 2 giữ tuần 1; hủy buổi đã qua và buổi đã kết thúc hôm nay trả 400; tuần 2 trùng trả 409 với một ngày trùng, hai ngày trống; trước xác nhận không ghi lịch; sau xác nhận ghi đúng hai lịch. `npm run build` đạt (31 modules).

Đã chạy `npm run show:bookings`: quan sát dòng tuần 1 còn `cancelled_at = null`, tuần 2–3 có dấu hủy; dòng cũ id 1 vẫn `cancelled_at = null`. Script kiểm dùng bản sao DB và phục hồi dữ liệu sau thử.

Giới hạn: chưa kiểm thao tác trực tiếp trong trình duyệt; luồng giao diện đã build nhưng kiểm hành vi dựa trên API và DB.
