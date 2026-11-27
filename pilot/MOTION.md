# Sequential Recommendation · Pilot Motion

Mở [bản motion](sequential-recommendation-pilot-motion.html) trong Edge hoặc Chrome. Tệp HTML gồm figure, ảnh, font và KaTeX local. Để mở paper từ mục nguồn, giữ thư mục `pilot/` cạnh `papers/` và `reference/`.

## Điều khiển khi thuyết trình

| Phím | Thao tác |
| --- | --- |
| **P** | Chạy, tạm dừng hoặc tiếp tục demo của slide hiện tại |
| **.** | Hoàn tất bước hiện tại và dừng ở đầu bước kế tiếp |
| **R** | Hủy demo và trở về trạng thái mặc định của slide |
| **← / →** | Chuyển slide ngay, kể cả khi demo đang chạy |
| **F / O / N / S** | Toàn màn hình / tổng quan / ghi chú / nguồn |
| **Esc** | Đóng lớp chi tiết |

Nút **Chạy demo** trên mỗi slide tương ứng với phím **P**. Hộp nguồn, ghi chú và zoom tạm dừng demo đang chạy. Người thuyết trình có thể nhấn **P** để tiếp tục sau khi đóng hộp. Khi focus vào slider γ, phím mũi tên điều chỉnh γ. Với thiết lập giảm chuyển động của hệ điều hành, demo chuyển thẳng đến kết quả. Phím **.** vẫn cho phép quan sát từng bước.

## Xem chuyển động

| Slide | Nội dung clip | Video | Ảnh 1920 × 1080 |
| --- | --- | --- | --- |
| 02 | Kéo ống kính qua thẻ nhớ, theo dõi sản phẩm trượt nhường chỗ, tín hiệu Scoring và Top-3 đổi hạng. | [02.webm](qa/motion/video/02.webm) | [Trạng thái cuối](qa/motion/02-final.png) |
| 06 | Theo ba vị trí đầu qua embedding, sáu cạnh causal, FFN và tầng dự đoán. | [06.webm](qa/motion/video/06.webm) | [Trạng thái cuối](qa/motion/06-final.png) |
| 12 | Theo residual qua ba codebook, xem 7, 1 và 4 ghép thành mã rồi gắn token 0 sau bước tái tạo. | [12.webm](qa/motion/video/12.webm) | [Trạng thái cuối](qa/motion/12-final.png) |
| 16 | Quan sát xác suất chuyển từ hard label sang ba target train với γ = 0,5. | [16.webm](qa/motion/video/16.webm) | [Trạng thái cuối](qa/motion/16-final.png) |
| 19 | Theo tín hiệu yêu cầu, poster rời Top-3 và poster hành động vào từng hạng. | [19.webm](qa/motion/video/19.webm) | [Trạng thái cuối](qa/motion/19-final.png) |
| 21 | Bắt đầu với mask toàn 1 rồi che hàng 2 và cột 2. Xem các trọng số đổi khi dải mask đi qua. | [21.webm](qa/motion/video/21.webm) | [Trạng thái cuối](qa/motion/21-final.png) |

Video quay trực tiếp từ Edge ở 1280 × 720. Các danh sách gợi ý và ma trận 3 × 3 dùng dữ liệu minh họa.

## Mã nguồn và build

- `src/motion.js` điều phối timeline, phím và nút điều khiển, SVG tracing, FLIP, zoom và chuyển phần tử giữa slide.
- `src/motion-scenarios.js` xử lý demo sản phẩm và poster. `src/motion-models.js` chứa bốn demo cơ chế.
- Chạy `python pilot/tools/build.py --motion` từ workspace để tạo lại HTML motion.
- Chạy `python pilot/tools/verify_motion.py` để kiểm thử và chụp ảnh bằng Playwright. Thêm `--previews` để quay lại các clip bằng trình ghi video của Playwright.
