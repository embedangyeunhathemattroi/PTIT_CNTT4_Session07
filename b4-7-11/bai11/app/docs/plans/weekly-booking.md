# Plan sửa đặt lịch lặp hằng tuần

1. Chặn mất lịch đã họp: API từ chối hủy/đổi giờ ngày đã qua; hủy `following` chỉ tác động buổi được chọn và các ngày sau. Kiểm DB bằng `npm run show:bookings`: buổi trước giữ `cancelled_at = null`.
2. Sửa giới hạn chuỗi 2–12 và kiểm ngày đầu không ở quá khứ. Kiểm POST 13 tuần trả 400, không tăng số dòng; ô nhập tối đa 12.
3. Thêm luồng trùng lịch: API trả danh sách ngày trùng và ngày trống, giao diện hỏi chọn đặt tuần trống hoặc thôi. Kiểm hai lựa chọn và số dòng thực tế.
4. Đổi giờ một buổi giữ `series_id` trên dòng mới. Kiểm thẻ vẫn có nhãn và hủy các buổi sau chỉ tác động đúng ngày.
5. Chạy build, thử API và xem `npm run show:bookings` sau từng tình huống; giữ ba màn cũ hoạt động.

Plan được lập sau bảng phân loại, trước khi sửa code.
