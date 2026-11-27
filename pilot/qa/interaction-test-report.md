# Kiểm thử tương tác · Pilot

**Kết quả đạt.** Playwright chạy Microsoft Edge (Chromium 158.0.4370.33) ở chế độ offline và mở bản độc lập qua `file://`. Trong lượt kiểm thử, trình duyệt ghi nhận 0 lỗi JavaScript, 0 lỗi console và 0 yêu cầu HTTP/HTTPS. Bản nguồn `src/index.html` cũng mở offline và hotspot SASRec hoạt động.

| Slide | Kịch bản đã kiểm tra | Ảnh |
| --- | --- | --- |
| 02 | Đổi chỗ bằng hai lần bấm, kéo thả và xoay chuỗi. Đầu đọc thẻ, chân máy và pin lần lượt đứng đầu theo tương tác cuối. Hoạt ảnh di chuyển được kích hoạt khi cho phép chuyển động. | [Mặc định](screenshots/02-default.png) · [Sau tương tác](screenshots/02-interacted.png) |
| 06 | Ba hotspot đồng bộ với phần giải thích. Phóng vùng đã chọn và chuyển về toàn figure. Đặt lại trả figure về trạng thái ban đầu. | [Mặc định](screenshots/06-default.png) · [Sau tương tác](screenshots/06-interacted.png) |
| 12 | Ba hotspot nhận đúng click. Mã hiện lần lượt 7, rồi 7 và 1, sau cùng là (7, 1, 4). Tọa độ của hotspot và dialog phóng to được kiểm tra khi đổi kích thước. | [Mặc định](screenshots/12-default.png) · [Sau tương tác](screenshots/12-interacted.png) |
| 16 | γ = 0,5 cho 4/7, 2/7, 1/7. Kiểm tra thêm γ = 0, 0,8 và 1. Các xác suất có tổng bằng 1. Hard Labels cho (1, 0, 0). Phím mũi tên tác động lên slider khi slider có focus. | [Mặc định](screenshots/16-default.png) · [Sau tương tác](screenshots/16-interacted.png) |
| 19 | Top-3 thay toàn bộ khi chuyển Request-aware. Ba poster trong lịch sử giữ nguyên. Space trên nút đổi chế độ và hoạt ảnh Top-3 được kiểm tra. | [Mặc định](screenshots/19-default.png) · [Sau tương tác](screenshots/19-interacted.png) |
| 21 | Mặc định giữ 4/6 gate và 4/9 phần tử. Bật hàng 2 cho 5/6 gate và 6/9 phần tử. Kiểm tra tích ngoài và các giá trị hiệu dụng cho đủ 64 cấu hình gate. Công thức trong lớp chi tiết hiển thị bằng KaTeX. | [Mặc định](screenshots/21-default.png) · [Sau tương tác](screenshots/21-interacted.png) |

Đã kiểm tra chuyển slide, toàn màn hình, tổng quan, nhảy slide, ghi chú, nguồn, reset, Esc và thanh điều khiển tự ẩn. Kiểm tra thêm canvas 16:9 ở 1280 × 720, 1366 × 768 và 390 × 844. Đã xem lại [contact sheet](contact-sheet.jpg) để kiểm tra ảnh, phần chữ tiếng Việt, tỷ lệ figure và lề an toàn. Mỗi ảnh chụp có kích thước 1920 × 1080.
