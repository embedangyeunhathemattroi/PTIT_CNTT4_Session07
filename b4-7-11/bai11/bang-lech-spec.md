# Bảng đối chiếu trước khi sửa code

Ngày thử giả định: 16/12/2026; bản app gốc trong `homework-session-07-bank/ex11/app`. Kết quả “Web làm” đọc từ mã và sẽ đối chứng bằng API/DB ở `evidence`.

| STT | Thao tác | Spec nói | Web gốc làm | Loại | Nguy hiểm | Xử lý |
|---|---|---|---|---|---|---|
| 1 | Đặt 13 tuần | Từ chối, tối đa 12 | Nhận đến 52 tuần | code sai | cao | Chặn >12 cả API và ô nhập. |
| 2 | Đặt 3 tuần, tuần 2 trùng | Liệt kê ngày trùng; chọn đặt tuần trống hoặc thôi | Trả 409, không có lựa chọn | code sai | cao | Trả danh sách trùng; chỉ ghi các tuần trống khi người dùng xác nhận. |
| 3 | Hủy từ tuần 2 trong chuỗi 3 | Tuần 1 giữ, tuần 2-3 hủy | Hủy cả tuần 1 vì UPDATE theo `series_id` | code sai | cao | Chỉ cập nhật ngày >= ngày buổi chọn. |
| 4 | Hủy riêng một buổi | Phạm vi cho phép | Hủy đúng ID, nhưng cho hủy cả buổi đã kết thúc | spec không nói | cao | Bổ sung cấm hủy buổi đã kết thúc, kể cả hôm nay, kiểm ở máy chủ. |
| 5 | Đổi giờ một buổi trong chuỗi | Không làm sửa hàng loạt; không nói sửa một buổi | Hủy dòng cũ, tạo dòng mới mất `series_id` | spec không nói | thấp | Bổ sung: chỉ đổi buổi được chọn; giữ liên kết chuỗi để nhãn/hủy các buổi sau vẫn đúng. |
| 6 | Đặt chuỗi bắt đầu ngày đã qua | Spec không nói | API vẫn tạo được | spec không nói | cao | Bổ sung: cấm tạo lịch quá khứ. |
| 7 | Hủy buổi đã qua bằng nút “Hủy các buổi còn lại” | Spec không nói | Có thể hủy cả các buổi đã họp | spec không nói | cao | Cấm hủy từ buổi quá khứ; chỉ cho thao tác buổi hiện tại/tương lai. |
| 8 | Đặt 1 tuần | Mặc định 1, không lặp | Tạo một lịch không có nhãn chuỗi | khớp | thấp | Giữ. |

Không thấy bằng chứng “spec sai” đối với các câu đã chốt. Các hành vi lịch sử là chỗ spec không nói; không gán nhầm thành code sai. Thứ tự sửa: 3, 4/7/6, 1, 2, 5.
