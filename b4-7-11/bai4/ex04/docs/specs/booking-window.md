# Spec: Giới hạn đặt phòng trước

## Vấn đề
Có người giữ chỗ trước cả quý rồi không dùng.

## Phạm vi
- Làm: chỉ cho tạo lịch từ hôm nay đến hết ngày thứ 14 kể từ hôm nay, tính cả ngày thứ 14; hiện lời báo khi vượt.
- Không làm: hạn mức theo người; duyệt ngoại lệ.
- Không làm: màn quản trị để đổi số ngày.

## Hành vi
Hôm nay đặt được; ngày đã qua hoặc từ ngày thứ 15 bị từ chối. Giao diện và máy chủ đều kiểm tra khi tạo lịch, kể cả gọi API trực tiếp. Lời báo vượt giới hạn ghi rõ ngày xa nhất còn đặt được.
Lịch đã đặt từ trước giữ nguyên, kể cả lịch cách hôm nay hơn 14 ngày.

## Trường hợp biên
- Ngày thứ 14 được tính trong khoảng cho phép.
- Đổi giờ lịch cũ không đổi ngày nên không áp giới hạn tạo lịch mới.
- Giới hạn được kiểm ở màn Đặt phòng và máy chủ.

## Tiêu chí nghiệm thu
1. Nếu hôm nay là 16/12/2026, đặt ngày 16/12 và 30/12 thành công khi phòng trống.
2. Đặt ngày 15/12 hoặc 31/12 bị từ chối trên giao diện và qua API; lời báo vượt giới hạn nêu ngày 30/12/2026.
3. Lịch đã tồn tại sau 30/12/2026 vẫn giữ nguyên và hiển thị bình thường.
4. Không có màn quản trị đổi số ngày.
