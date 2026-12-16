# Plan: Ghi thiết bị cần chuẩn bị

Spec nguồn đã được chép nguyên văn vào `docs/specs/equipment-request.md`; không sửa spec khi triển khai.

| Task | Việc làm | Cách kiểm |
|---|---|---|
| 1 — Dữ liệu | Thêm cột `equipment` vào `bookings`, mặc định mảng rỗng; giữ nguyên mọi dòng cũ. | Chụp danh sách `npm run show:bookings` trước/sau; kiểm số dòng, id, phòng, chủ, ngày, giờ và `cancelled_at` không đổi; đọc cột mới của lịch cũ là `[]`. Chỉ chuyển task 2 khi đạt. |
| 2 — API | POST chỉ nhận tập con ba tên đúng; GET trả mảng theo thứ tự Máy chiếu, Micro, Bảng trắng; đổi giờ sao chép thiết bị. | Gọi API chọn Micro + Máy chiếu, không chọn, Tivi; so số dòng trước/sau Tivi; đổi giờ và GET lại. |
| 3 — Màn Đặt phòng | Ba ô đánh dấu, mặc định rỗng, gửi lên API. | Chọn hai thiết bị, đặt lịch; bỏ hết chọn, đặt lịch khác. |
| 4 — Lịch của tôi | Hiện `Cần: ...` đúng thứ tự; không hiện khi rỗng. | Xem thẻ hai lịch trên và sau khi đổi giờ. |
| 5 — Hồi quy | Kiểm ba màn cũ và dữ liệu cũ. | Phòng họp, Đặt phòng, Lịch của tôi tải và thao tác được; lịch cũ hiển thị bình thường. |

## Duyệt plan trước khi viết code

Bản nháp task 1 chỉ yêu cầu `ALTER TABLE`. Đã sửa: thêm đối chiếu toàn bộ các trường cũ trước/sau, vì chỉ kiểm cột mới không chứng minh dữ liệu cũ còn nguyên. Bản nháp task 2 chỉ kiểm phản hồi 400 của Tivi. Đã sửa: kiểm thêm số dòng không tăng và thiết bị còn nguyên sau đổi giờ. Sau khi duyệt mới bắt đầu triển khai.
