# Kiểm hai task đầu

| Task | Cách kiểm | Đã làm gì | Thấy gì | Đạt? |
|---|---|---|---|---|
| 1 — Dữ liệu | `npm run show:bookings` trước/sau và so mọi trường của 3 dòng cũ. | Chạy trên bản nguồn và bản sao sau migration. | Cùng id 1–3, phòng, chủ, nội dung, ngày, giờ, `cancelled_at`; cột mới `equipment` đều `[]`. | Có |
| 2 — API | Chạy `node ../evidence/verify.mjs` từ `app`. | Tạo lịch hai thiết bị, không thiết bị, thử Tivi, đổi giờ, so lại dữ liệu cũ. | 10 khẳng định đạt; Tivi trả 400, không thêm dòng; GET đúng thứ tự; đổi giờ giữ thiết bị. | Có |

`npm run build` đạt (31 modules). Ba màn cũ vẫn có trong `src/main.jsx`/`Rooms.jsx`/`BookingForm.jsx`/`MyBookings.jsx`; API phòng và lịch cũ trả dữ liệu. Chưa thao tác trực tiếp bằng trình duyệt trên ba màn, nên kiểm giao diện chỉ đạt mức build và API. Theo đề bài, dừng sau task 2; màn thiết bị là task 3–4 chưa triển khai.
