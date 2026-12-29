# Ảnh điểm đến DreamTrip

Chép ảnh vào thư mục tương ứng với địa điểm:

| Thư mục | Địa điểm |
| --- | --- |
| `ninh-binh/` | Ninh Bình |
| `da-lat/` | Đà Lạt |
| `sa-pa/` | Sa Pa |
| `ta-xua/` | Tà Xùa |
| `phu-quoc/` | Phú Quốc |
| `ha-noi/` | Hà Nội |
| `ha-long/` | Hạ Long |
| `hue/` | Huế |
| `da-nang/` | Đà Nẵng |
| `hoi-an/` | Hội An |
| `mai-chau/` | Mai Châu |
| `moc-chau/` | Mộc Châu |
| `ben-tre/` | Bến Tre |
| `can-tho/` | Cần Thơ |

Mỗi địa điểm nên có 2 ảnh:

- `cover.jpg`: ảnh ngang toàn cảnh, làm bìa điểm đến hoặc tour.
- `experience.jpg`: ảnh trải nghiệm, văn hóa hoặc một góc nhìn khác.

JPG, JPEG, PNG và WebP đều được; giữ đúng đuôi định dạng thật của ảnh.
Tên file nên không dấu, không khoảng trắng. Có thể giữ tên mô tả như
`bien-may.jpg`, `trang-an.jpg` nếu chưa chọn ảnh bìa.

Ưu tiên ảnh ngang rộng từ 1.920 px, chưa có chữ hoặc watermark.
Chỉ dùng ảnh đúng địa điểm và có quyền sử dụng; giữ thông tin nguồn và
giấy phép trong ghi chú riêng để tiện đối chiếu.

Ví dụ: `ta-xua/cover.jpg` có đường dẫn trên website là
`/images/destinations/ta-xua/cover.jpg`.

Các thư mục đã được tạo sẵn bằng file `.gitkeep`; có thể giữ nguyên file này.

## Ảnh đang dùng trên website

Đã kết nối 28 ảnh được cung cấp trong 14 thư mục, giữ nguyên tên file gốc.
`src/lib/destinationImages.ts` quản lý đường dẫn, mô tả và vai trò ảnh bìa/ảnh
chi tiết. Khi thêm hoặc đổi tên file, cập nhật manifest này để website dùng ảnh mới.

- Các thẻ điểm đến và ảnh bìa tour dùng ảnh bìa tương ứng.
- Tour liên tuyến có bộ ảnh của từng điểm dừng trong phần chi tiết tour.
- Banner đầu trang giữ video nền ban đầu; ảnh Tà Xùa dùng trong các mục điểm đến và tour.
- Nền góc chia sẻ dùng ảnh phố Hà Nội; cuối trang dùng ảnh Hội An.
- Ảnh điểm đến trong mục lưu trú mô tả cảnh quan, không xác nhận cơ sở lưu trú.

Một số ảnh có kích thước nhỏ hơn khuyến nghị. Có thể thay bằng ảnh cùng nội
dung ở độ phân giải cao hơn sau này, rồi cập nhật đường dẫn nếu tên file thay đổi.

## Ảnh hồ Đăk Ke đã lưu

Ngoài bộ 28 ảnh điểm đến, ảnh hồ Đăk Ke được lưu tại
`mang-den/dak-ke-mai-anh-dao.jpg` (1.200 × 800 px), khai báo bằng `HERO_IMAGE`
trong `src/lib/destinationImages.ts`. Ảnh được giữ lại để tham khảo; hero hiện dùng video nền ban đầu.

Nguồn: [Mai anh đào Măng Đen nở rộ sát Tết – VnExpress, 23/01/2025](https://vnexpress.net/mai-anh-dao-mang-den-no-ro-sat-tet-4842109.html),
ảnh hồ Đăk Ke có tên gốc `DSCF9578-1737532373.jpg`.
Giữ nguyên file ảnh đã chọn, không chỉnh màu.
