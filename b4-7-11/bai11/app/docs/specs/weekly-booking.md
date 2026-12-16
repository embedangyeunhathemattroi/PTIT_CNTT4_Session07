# Spec: Đặt lịch lặp hằng tuần

## Vấn đề
Họp giao ban tuần nào cũng có mà phải đặt từng tuần.

## Phạm vi
- Làm: đặt chuỗi 2 đến 12 tuần cùng thứ, cùng giờ; hủy một buổi hoặc các buổi còn lại.
- Không làm: chọn nhiều thứ trong tuần; ngày kết thúc; sửa hàng loạt.

## Hành vi
1. Số tuần mặc định 1 (không lặp). Chuỗi lặp từ 2 đến 12 tuần.
2. Một vài tuần bị trùng: chưa đặt gì, liệt kê ngày trùng, cho chọn "Đặt các tuần còn trống" hoặc "Thôi".
3. Mỗi buổi là một thẻ có nhãn "Lặp hằng tuần".
4. "Hủy các buổi còn lại" hủy từ buổi đang chọn về sau; buổi trước đó giữ nguyên.
5. Không được tạo buổi có ngày đã qua. Không được hủy hoặc đổi giờ buổi đã kết thúc (ngày đã qua hoặc giờ kết thúc đã qua trong hôm nay). Máy chủ phải từ chối, dữ liệu lịch sử giữ nguyên.
6. Đổi giờ một buổi trong chuỗi chỉ tác động buổi đó. Dòng lịch mới giữ liên kết chuỗi để nhãn lặp và thao tác hủy các buổi sau vẫn đúng.
7. Khi có tuần trùng, chưa ghi lịch nào. Chỉ sau khi chọn "Đặt các tuần còn trống" mới ghi những tuần trống; chọn "Thôi" không ghi gì.

## Tiêu chí nghiệm thu
1. Đặt 13 tuần bị từ chối.
2. Có lịch ở tuần thứ hai, đặt 3 tuần: thấy ngày trùng và hai lựa chọn; chọn đặt tuần trống thì có 2 buổi.
3. Chuỗi 3 tuần, hủy các buổi còn lại từ tuần 2: tuần 1 còn, tuần 2 và 3 mất.
4. Hủy hoặc đổi giờ buổi đã qua bị từ chối; `cancelled_at` của buổi đã họp vẫn rỗng.
5. Đổi giờ tuần 2 trong chuỗi 3 tuần giữ nhãn lặp; tuần 1 và 3 không đổi.
6. Đặt chuỗi bắt đầu ngày đã qua bị từ chối.
