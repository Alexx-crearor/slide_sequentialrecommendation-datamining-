# Sequential Recommendation · Khai phá dữ liệu

Mở [sequential-recommendation-final.html](../sequential-recommendation-final.html) trực tiếp trong Edge hoặc Chrome. Bản HTML tự chứa ảnh, figure, font và KaTeX. Giữ cấu trúc workspace nếu muốn mở bản PDF của paper và V2 Final từ mục nguồn.

- [PDF tĩnh của 27 slide trình chiếu](sequential-recommendation-final.pdf)
- [Contact sheet 30 slide](qa/contact-sheet.jpg) và [ảnh 1920 × 1080 từng slide](qa/screenshots/)
- [Ghi chú của người thuyết trình](speaker-notes.md) và [metadata trích dẫn](source-metadata.json)
- [Google Docs xuất toàn bộ nội dung](../reference/google-docs-source.docx) và [bản tra cứu 42 tab](../reference/google-docs/all-tabs.md)
- [Đối chiếu nguồn khoa học](qa/source-audit.md) và [báo cáo kiểm thử](qa/verification.md)

## Điều khiển

| Phím | Thao tác |
| --- | --- |
| ← / → | Slide trước hoặc sau. Có thể dùng khi demo đang chạy. |
| Space | Slide sau. Khi focus vào nút, kích hoạt nút đó. |
| P | Chạy đúng một bước demo. Nhấn thêm một lần để chuyển bước. |
| R | Đặt lại tương tác của slide hiện tại. |
| F | Toàn màn hình. |
| N / S | Ghi chú / nguồn của slide. |
| O | Tổng quan hoặc nhảy đến slide bằng bàn phím hoặc chuột. |
| Esc | Đóng lớp chi tiết. |

Đưa con trỏ xuống mép dưới canvas để hiện nút điều hướng. Có thể thêm `#17` vào tên tệp hoặc URL đang mở để đến slide 17. Các phím mũi tên tác động lên slider khi slider có focus. Với tùy chọn giảm chuyển động của hệ điều hành, mỗi lần nhấn **P** hiện ngay kết quả của một bước.

Luồng mặc định đi từ slide 24 sang slide 28. Mở **O** để xem cả 30 slide, kể cả 25–27. Thời lượng nội dung mặc định là 17 phút 20 giây. 3 slide thực nghiệm dành 2 phút khi bật, cộng 40 giây dự phòng để tròn 20 phút.

## Demo gợi ý phim

Slide 2 dùng danh mục 15 phim đã cập nhật, chia 2 hàng. Bấm poster bên dưới để thêm hoặc bỏ phim. Poster đã chọn chuyển xám trong danh mục. Kéo phim trong ô xanh lá để đổi thứ tự, hoặc dùng **Alt + ← / →** khi poster có focus. Ô xanh dương hiển thị tối đa 5 gợi ý theo thể loại, phần tiếp theo và lượt xem gần nhất. Slide 3 dùng chính lịch sử và 5 kết quả đang có.

## Video demo mới

| Slide | Xem |
| --- | --- |
| Mở bài, demo phim, phát biểu và taxonomy | [01](qa/video/01.webm) · [02](qa/video/02.webm) · [03](qa/video/03.webm) · [04](qa/video/04.webm) |
| Attention, training và Cloze | [05](qa/video/05.webm) · [07](qa/video/07.webm) · [08](qa/video/08.webm) · [09](qa/video/09.webm) |
| Semantic ID và beam search | [11](qa/video/11.webm) · [13](qa/video/13.webm) |
| Hai nhánh FENRec và hard-negative mixing | [15](qa/video/15.webm) · [17](qa/video/17.webm) |
| CRAMER data flow | [20](qa/video/20.webm) |
| Metrics và protocol | [23](qa/video/23.webm) · [24](qa/video/24.webm) |
| Tổng hợp và research gaps | [28](qa/video/28.webm) · [29](qa/video/29.webm) |

Video quay từ browser ở 1280 × 720. [Video của sáu demo đã duyệt](../pilot/MOTION.md)

## Bổ sung thực nghiệm

1. Điền [experimental-data.json](experimental-data.json). Giữ `schemaVersion` bằng 1. Các trường đang để `null` hoặc mảng rỗng.
2. Chạy `python final/tools/build.py --include-experiments` từ thư mục workspace. Dữ liệu được nhúng vào HTML trong bước build, nên có thể mở kết quả trực tiếp bằng `file://`.
3. Dùng **O** để xem slide 25–27 và kiểm tra split, cutoff, đơn vị hay các số liệu theo seed. Chạy lại lệnh build bỏ flag trên để quay về luồng mặc định.

| Khóa | Trường dữ liệu |
| --- | --- |
| `setup` | `dataset`, `preprocessing`, `split`, `models`, `baselines`, `hyperparameters`, `seeds`, `compute`. Có thể dùng chuỗi, danh sách hoặc object nông. |
| `benchmark[]` | `model`, `k`, `hr`, `recall`, `ndcg`, `mrr`. Metric có thể là số hoặc object gồm `mean` và `std`. Biểu đồ sử dụng NDCG được cung cấp. |
| `efficiency[]` | `model`, `trainSeconds`, `latencyMs`, `peakVramMib`. |
| `cases[]` | `case`, `groundTruth`, `topK`, `analysis`. |
| `insights[]` | Các nhận xét có căn cứ từ thực nghiệm. |

Khung trình chiếu dành tối đa sáu hàng mỗi bảng để giữ chữ dễ đọc. Dữ liệu gốc vẫn nằm trong JSON và có thể điều chỉnh bố cục theo nhu cầu báo cáo.

## Chỉnh sửa và tạo lại bản phát hành

- [Nguồn có thể mở trong browser](src/index.html) được tạo từ `src/base.html` và ba tệp `src/chapter-*.html`. Sửa tệp chương hoặc base để thay nội dung. Bản standalone và `src/index.html` được tạo lại cùng lúc.
- `src/content.js` và `src/full-data.js` chứa ghi chú, nguồn và vị trí figure. `src/full-layout.css` và `src/film-layout.css` chứa kiểu trình bày. Danh mục phim nằm trong [movie-catalogue.json](movie-catalogue.json).
- `src/motion.js`, `src/motion-scenarios.js` và `src/motion-models.js` là nền tảng motion. Các tệp `src/full-*.js` mở rộng điều hướng, evidence và demo.
- Chạy `python final/tools/build.py` để build offline. Chạy `python final/tools/verify_final.py --previews` để kiểm thử và xuất lại ảnh, PDF và video. Bước kiểm thử dùng Playwright, Pillow và PyMuPDF.
