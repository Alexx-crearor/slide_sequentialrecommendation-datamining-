# Sequential Recommendation · Pilot

Mở [sequential-recommendation-pilot.html](sequential-recommendation-pilot.html) trong Chrome hoặc Edge. Tệp HTML có sẵn ảnh, font Be Vietnam Pro, KaTeX và mã tương tác. Có thể mở trực tiếp bằng `file://`. Chạy bản trình chiếu từ bất kỳ thư mục nào. Giữ thư mục `pilot/` cạnh `papers/` và `reference/` để mở PDF qua mục nguồn.

Pilot đi theo số slide trong đề cương. Sáu slide có tổng thời lượng dự kiến 4 phút 15 giây.

| Slide | Thao tác |
| --- | --- |
| 02 | Kéo thả hoặc chọn hai sản phẩm để đổi chỗ. Nút **Đổi thứ tự** xoay chuỗi một bước. |
| 06 | Bấm vào một tầng trên Figure 1 hoặc tên tầng bên cạnh. Dùng **Phóng to** để xem vùng đã chọn hoặc toàn hình. |
| 12 | Bấm codebook 1, 2 và 3 trên Figure 3 để theo dõi các mã 7, 1 và 4. |
| 16 | Chuyển Hard Labels / Soft Labels. Ở Soft Labels, kéo hệ số γ để thay đổi phân phối. |
| 19 | Chuyển History-only / Request-aware để so sánh Top-3 trên cùng lịch sử xem. |
| 21 | Bật hoặc tắt các gate hàng và cột cạnh ma trận gốc để tính lại mask và trọng số hiệu dụng. |

## Phím trình chiếu

| Phím | Thao tác |
| --- | --- |
| ← / → | Slide trước / sau |
| Space | Slide sau. Khi focus vào nút, kích hoạt nút. |
| F | Bật / tắt toàn màn hình |
| N | Ghi chú, thời lượng và gợi ý diễn giải |
| S | Nguồn paper, V2 Final, Google Docs và ảnh trên slide |
| R | Đặt lại tương tác của slide hiện tại |
| O | Tổng quan và chuyển đến slide |
| Esc | Đóng lớp chi tiết đang mở |

Trong slider γ, phím mũi tên thay đổi giá trị. Đưa con trỏ xuống mép dưới canvas để hiện thanh điều khiển. Có thể mở trực tiếp một slide bằng fragment, ví dụ `sequential-recommendation-pilot.html#12`.

## Sửa và kiểm thử

- Mở `src/index.html` khi phát triển. Cấu trúc slide nằm trong HTML, bố cục trong `src/slides.css`, nội dung nguồn và vùng tương tác trong `src/content.js`, hành vi trong `src/slides.js`.
- Chạy `python pilot/tools/build.py` từ thư mục workspace để tạo lại HTML độc lập. Quá trình build dùng Python chuẩn và tài nguyên local.
- Chạy `python pilot/tools/verify.py` để kiểm thử bằng Playwright và tạo lại ảnh. Script dùng Edge đã cài hoặc Chromium của Playwright. Cần `playwright` và `Pillow`.
- Chạy `python pilot/tools/prepare_media.py --figures-only` để trích figure từ PDF gốc bằng PyMuPDF. Bỏ tùy chọn này khi cần tải lại ảnh sản phẩm và poster từ nguồn.

[Contact sheet](qa/contact-sheet.jpg) · [Ảnh 1920 × 1080](qa/screenshots/) · [Đối chiếu nguồn](qa/source-audit.md) · [Kiểm thử](qa/interaction-test-report.md)
