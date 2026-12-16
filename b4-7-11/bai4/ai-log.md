# Nhật ký giao việc — Bài 4

| Lần | Lời giao | Agent trả về gì | Kiểm thế nào |
|---|---|---|---|
| 1 | Đọc `team-answers.md` và spec gốc, tìm mọi chỗ bỏ ngỏ, tự thêm, đổi hoặc thiếu; không sửa file. | Agent ở hội thoại rà soát độc lập xác nhận năm lỗi chính và tìm thêm hai điểm: chính sách đổi giờ chưa được chốt; từ chối ngày sai định dạng là phần tự thêm. | So bảng tự lập với từng điều đã chốt; bỏ yêu cầu ngày sai định dạng khỏi spec sửa. |
| 2 | Sửa spec theo bảng đã duyệt, không viết code. | Spec sau sửa tại `ex04/docs/specs/booking-window.md`. | Đọc lại năm mục và đối chiếu bản gốc. |

Agent tìm thêm: chính sách đổi giờ chưa được chốt trong `team-answers.md`; điều kiện ngày sai định dạng tôi từng đưa vào là tự thêm và đã bỏ khỏi spec. Agent không báo nhầm điểm nào. Tôi giữ trong bảng phần tiêu chí nghiệm thu mơ hồ và kiểm API trực tiếp; đây là hai điểm agent không nêu riêng. Chỗ đổi giờ được tự chốt như bảng, với lý do không mở rộng cửa sổ đặt trước.
