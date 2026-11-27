# Đối chiếu nguồn khoa học · Pilot

Đọc bản V2 Final ở các trang 2, 7, 13, 17, 20 và 22, cùng các phần liên quan trong sáu PDF nguồn. Google Docs mở được qua kết nối Drive và trả về 42 tab, gồm 8 tab cấp đầu và 34 tab con. Ưu tiên định nghĩa, ký hiệu và số liệu từ paper khi viết nội dung. Bố cục cùng hệ màu trắng, navy và teal dựa trên V2 Final. MicroGround là tham chiếu cho trải nghiệm trình chiếu. HTML cũ hỗ trợ xác định vùng cắt trước khi render lại figure từ PDF gốc.

| Pilot / V2 Final | Nguồn và điểm đối chiếu | Nội dung trình chiếu |
| --- | --- | --- |
| 02 / 02 | [Pan và cộng sự, Survey v2, §3.1](../../papers/survey.pdf#page=4) | Giữ phân biệt tập và chuỗi tương tác. Chuỗi máy ảnh, ống kính và thẻ nhớ là ví dụ. Thứ hạng phụ kiện được đặt theo item cuối và được gắn nhãn minh họa. |
| 06 / 07 | [Kang và McAuley, ICDM 2018, Figure 1](../../papers/sas4rec.pdf#page=1), [§III-A–D và Eq. (6)](../../papers/sas4rec.pdf#page=3) | Dùng ký hiệu `F_t^(b)` và `M_i` theo paper cho biến thể shared embedding. Mask cộng được viết tường minh để diễn giải causal attention. LayerNorm nằm trước biến đổi, dropout nằm trên đầu ra và residual cộng lại input. Phân biệt target dịch một bước trong figure với trạng thái cuối hợp lệ khi inference. |
| 12 / 13 | [Rajput và cộng sự, NeurIPS 2023, Figure 3 và §3.1–4](../../papers/tiger.pdf#page=4) | Ba mức chọn codeword bằng khoảng cách Euclid, truyền residual, cộng ba embedding để decoder tái tạo input. Figure ghi mã `(7,1,4)`. Token `0` được dùng làm ví dụ khi minh họa bước phân giải bộ mã trùng. |
| 16 / 17 | [Huang và cộng sự, AAAI 2025, Figure 1](../../papers/fen4rec.pdf#page=1), [arXiv v4, Eqs. (6)–(8)](../../papers/fen4rec.pdf#page=4) | Với các target phân biệt, trọng số theo offset là lũy thừa của γ rồi chuẩn hóa theo số target sẵn có, tối đa ba. Dùng target trong tập train. γ = 0,5 cho `4/7, 2/7, 1/7`. Loss lấy cross-entropy giữa nhãn mềm và phân phối mô hình. |
| 19 / 20 | [Su và cộng sự, CRAMER v2, §3.1 Eq. (1)](../../papers/cramer.pdf#page=3) | Giữ lịch sử xem cố định để minh họa tác động của yêu cầu lên điểm gợi ý. Hai danh sách do nhóm chọn cho tình huống. |
| 21 / 22 | [Su và cộng sự, CRAMER v2, §3.2–3.4, Eqs. (6)–(8)](../../papers/cramer.pdf#page=4), [Appendix A](../../papers/cramer.pdf#page=14) | Ngân sách Top-k áp dụng lên toàn bộ vector gate. Forward khi train cộng nhiễu Gumbel trước Top-k. Inference chọn trực tiếp theo logits. Gate hàng và cột tạo tích ngoài, áp dụng từng phần tử lên trọng số đóng băng. KL là regularization tính từ xấp xỉ Bernoulli. Ví dụ 3 × 3 cho phép bật tắt tự do để minh họa riêng phép nhân mask. |

Định nghĩa bài toán nằm ở §3.1 của Survey v2. Hàm mục tiêu CRAMER nằm ở Eq. (6) và được triển khai chi tiết tại Eq. (A.6) trong PDF v2. Pilot dùng các vị trí nguồn này, ký hiệu scoring SASRec sát Eq. (6), bổ sung thứ tự LayerNorm và diễn giải ngân sách toàn cục của CRAMER.

## Figure và tài nguyên

Figure 1 của SASRec, Figure 3 của TIGER và Figure 1 của FENRec được render ở 9 px/pt từ PDF. Phần caption dài được thay bằng dòng caption ngắn và vị trí nguồn trong lớp **S**. Giữ panel, nhãn, màu, mũi tên và legend. SVG trong suốt hiển thị phần nhấn và vùng tương tác bên trên ảnh gốc.

- V2 Final và hai HTML tham chiếu nằm trong [thư mục reference](../../reference/). [Google Docs của nhóm](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.0)
- Ảnh sản phẩm lấy từ Canon, Manfrotto và Wikimedia Commons. Tác giả, giấy phép của ảnh Commons và nguồn trực tiếp nằm trong [metadata ảnh](../src/assets/media-credits.js).
- Poster phim dùng ảnh phát hành được lưu trên IMP Awards, với link từng poster trong metadata ảnh. [IMP Awards](https://www.impawards.com/)
- Năm và venue của FENRec được đối chiếu với ấn bản hội nghị. [AAAI 2025](https://ojs.aaai.org/index.php/AAAI/article/view/33287)
