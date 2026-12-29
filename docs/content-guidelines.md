# Nội dung du lịch Việt Nam của DreamTrip

## Nguồn dữ liệu

`src/lib/tours.ts` là nguồn chung cho tên tour, điểm khởi hành, thời lượng,
điểm đến, lịch trình, loại hình lưu trú và trạng thái báo giá. Các section,
bộ lọc và danh sách lựa chọn trong form lấy dữ liệu từ đây.

Danh mục hiện có 9 lịch trình biên tập, chưa phải sản phẩm đã xác nhận mở bán:

| Hành trình | Thời lượng | Điểm khởi hành / kết thúc |
| --- | --- | --- |
| Ninh Bình – Tràng An và cố đô | 2 ngày 1 đêm | Hà Nội / Hà Nội |
| Đà Lạt – Cao nguyên và cà phê | 3 ngày 2 đêm | Đà Lạt / Đà Lạt |
| Sa Pa – Bản làng và thung lũng | 3 ngày 2 đêm | Hà Nội / Hà Nội |
| Tà Xùa – Săn mây và nhịp sống vùng cao | 3 ngày 2 đêm | Hà Nội / Hà Nội |
| Phú Quốc – Kỳ nghỉ biển đảo | 3 ngày 2 đêm | Phú Quốc / Phú Quốc |
| Hà Nội – Ninh Bình – Hạ Long | 5 ngày 4 đêm | Hà Nội / Hà Nội |
| Huế – Đà Nẵng – Hội An | 5 ngày 4 đêm | Huế / Đà Nẵng |
| Mai Châu – Mộc Châu | 5 ngày 4 đêm | Hà Nội / Hà Nội |
| Bến Tre – Cần Thơ | 4 ngày 3 đêm | TP. Hồ Chí Minh / TP. Hồ Chí Minh |

## Quy tắc biên tập

- Dùng tên địa danh có thật, tiếng Việt có dấu, viết hoa theo tên riêng.
- Tên tour theo mẫu “Điểm đến – Trải nghiệm · X ngày Y đêm”.
- Thời lượng được tạo từ số ngày trong lịch trình; hiện chỉ áp dụng các tour
  nghỉ qua đêm tại điểm đến, không có chặng xe đêm.
- Phân loại ngắn ngày: 2–3 ngày; dài ngày: 4–5 ngày trong danh mục hiện tại.
- Không dùng tên tour làm mã dữ liệu mới; dùng `id` ổn định khi mở rộng hệ thống.
- Giới thiệu điểm đến và lịch trình tour là hai nội dung khác nhau. Tour liên
  tuyến phải nêu rõ các điểm dừng; không mô tả toàn bộ tuyến như một địa danh.
- Không khẳng định tháng hoa nở, có mây, giờ nắng hay xác suất trời đẹp nếu
  chưa có nguồn đáng tin cậy theo địa điểm và thời điểm cụ thể.
- Không công bố giá, số chỗ, ngày khởi hành, đối tác, đánh giá khách hàng hoặc
  tiện nghi lưu trú giả định. Trạng thái hiện tại: “Liên hệ tư vấn”, “Chưa mở bán”.
- Ảnh điểm đến lấy từ bộ 28 ảnh do người dùng cung cấp tại
  `public/images/destinations/`, khai báo ở `src/lib/destinationImages.ts`.
  Giữ nguyên ảnh gốc; dùng mô tả theo nội dung ảnh và địa điểm được cung cấp.
  Không dùng ảnh cảnh quan làm bằng chứng xác nhận tiện nghi nơi lưu trú.
  Các ảnh minh họa cũ trong `src/assets/images/` không còn được trang sử dụng.
- Form hiện chỉ xem trước dữ liệu trong bộ nhớ trình duyệt, chưa gửi yêu cầu.
  Chỉ đổi nội dung sang gửi thành công sau khi có kết quả lưu từ hệ thống thật.

## Thông tin cần bổ sung trước khi mở bán

Xác nhận đơn vị vận hành, lịch chạy, giá người lớn/trẻ em, sức chứa, cơ sở lưu
trú và phương tiện; mô tả khoản bao gồm/không bao gồm, thuế, phụ thu phòng đơn,
vé đến điểm khởi hành, thanh toán, đổi/hủy và phương án thời tiết. Lịch trình
cần được người điều hành rà soát lại theo thời gian di chuyển thực tế.

## Tham khảo điểm đến

Đối chiếu ngày 29/12/2026. Các nguồn dưới đây dùng cho bối cảnh điểm đến;
thời lượng, tuyến đi và thứ tự hoạt động là đề xuất biên tập của DreamTrip,
không phải sản phẩm do nguồn tham khảo cung cấp.

- [Danh mục điểm đến Việt Nam – Vietnam Tourism](https://vietnam.travel/vi/place-to-go/)
- [Ninh Bình – Vietnam Tourism](https://vietnam.travel/place-to-go/red-river-delta/ninh-binh/)
- [Hội An – Vietnam Tourism](https://vietnam.travel/place-to-go/central-vietnam/hoi-an/)
- [Phú Quốc – Vietnam Tourism](https://vietnam.travel/place-to-go/mekong-delta/phu-quoc/)
- [Tà Xùa – Vietnam Tourism](https://vietnam.travel/vi/things-to-do/ta-xua-staircase-thousand-clouds/)
