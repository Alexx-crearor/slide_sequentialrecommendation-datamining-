# Ghi chú thuyết trình

Luồng mặc định có 26 slide và 17 phút 10 giây nội dung. Ba slide thực nghiệm dành 2 phút khi bật. Dự phòng 50 giây.

## 01 · Sequential Recommendation

15 giây.

- Giới thiệu Nhóm 1 môn Khai phá dữ liệu. Chỉ vào 3 phim đã xem và hỏi phim nào có thể xuất hiện tiếp theo.
- Chuyển sang slide 02 để thử đảo thứ tự lịch sử.

## 02 · 1.1. Gợi ý tuần tự khác gì gợi ý thông thường?

35 giây.

- Chỉ vào các phim đã chọn. Đảo thứ tự để thứ hạng thay đổi dù tập phim đã xem giữ nguyên.
- Ở lần nhấn P tiếp theo, thêm một phim. Nhấn P thêm lần nữa để bỏ phim đầu tiên.
- Chuyển sang công thức ở slide 03 với chính lịch sử đang hiển thị.
- Chuyển sang ký hiệu lịch sử và target ở slide 03.

## 03 · 1.2. Phát biểu bài toán gợi ý tuần tự

35 giây.

- Định nghĩa tập người dùng và danh mục phim. Chỉ vào từng phim khi đọc i₁, i₂, …, iₜ. Nhấn P từng lần để nối lịch sử, danh mục và kết quả.
- Argmax chọn phim đứng đầu. Top-K lấy K phim có xác suất dự đoán cao nhất. Demo dùng cùng lịch sử và bảng điểm minh họa ở slide 02.

## 04 · 1.3. Thách thức và hướng tiếp cận

35 giây.

- Mỗi hàng nối 1 thách thức trong mục 1.3 với RQ trong mục 1.4, rồi đến hướng tiếp cận và bài báo từ mục 2.5.
- Nhấn P từng lần để làm nổi từng hàng. FENRec ghi năm xuất bản AAAI 2025, bản preprint ra năm 2024.
- Dẫn sang attention để giải thích mối liên hệ giữa các phim trong chuỗi.

## 05 · 2.1. Self-Attention

40 giây.

- Nói về Q, K và V. Nhấn P lần lượt để tính tích vô hướng, chia tỉ lệ, mask, softmax, nhân với Value và cộng thành vector mới.
- Chỉ vào hàng query 3. Causal gán vị trí 4 thành −∞, rồi softmax biến thành 0. Thử Bidirectional để đối chiếu.
- Chuyển sang SASRec để nhận ra chính các cạnh causal trong Figure 1.

## 06 · 2.2. SASRec — Từ chuỗi xem đến Top‑K

75 giây.

- Bước 1. Chỉ vào bốn phim từ trái sang phải. SASRec cộng embedding phim và embedding vị trí để biết cả phim nào đã xem lẫn thứ tự xem.
- Bước 2. Theo một cột từ phim đầu vào xuống phim xem kế tiếp. Phim kế tiếp là nhãn huấn luyện. Causal attention chỉ đọc đến vị trí đang xét, còn FFN xử lý riêng từng vị trí.
- Bước 3. Đối chiếu hàng mẫu dương và mẫu âm. Binary cross-entropy tăng điểm phim thực sự được xem tiếp và giảm điểm phim lấy ngoài chuỗi.
- Bước 4. Khi suy luận, chỉ vào phim cuối của lịch sử. Dùng trạng thái của nó để tính điểm cho từng ứng viên.
- Bước 5. Sắp điểm giảm dần. Chốt rằng thứ hạng dựa trên trạng thái cuối đã tổng hợp lịch sử xem.

## 07 · 2.3. BERT4Rec — Bidirectional và Cloze Learning

50 giây.

- Nhấn P từng bước để một item rời chuỗi đến vùng ground truth. 2 phía truyền context vào vị trí bị che và loss tính tại vị trí đó.
- Inference giữ observed history và nối mask mới. Nhấn một item để giải thích vị trí masking khác. Slide dùng một mask cho dễ nhìn, paper random mask nhiều vị trí.
- Chuyển sang bảng so sánh để tổng kết điểm khác nhau giữa 2 objective.

## 08 · 2.4. So sánh SASRec và BERT4Rec

35 giây.

- Nhấn P để làm nổi từng hàng. Đọc ngang qua SASRec và BERT4Rec, bắt đầu từ ngữ cảnh rồi đến nhãn huấn luyện.
- BERT4Rec học context 2 phía khi khôi phục item đã che. Khi dự đoán item mới, chỉ có lịch sử đã quan sát.
- Chuyển sang benchmark và ablation trong từng protocol.

## 09 · 2.5. Kết quả chính của SASRec và BERT4Rec

45 giây.

- Đọc hai hàng của SASRec. Trên Beauty, NDCG@10 tăng từ 0,2547 của Caser lên 0,3219 của SASRec.
- Đọc hai hàng của BERT4Rec. Trên Beauty, NDCG@10 tăng từ 0,1769 với một mask lên 0,1862 với Cloze.
- Candidate negatives khác nhau. Sau nhánh biểu diễn chuỗi, đặt câu hỏi đổi biểu diễn của item có giúp truy hồi hay không.

## 10 · 3.1. Từ Item ID đến Semantic ID

25 giây.

- Giới thiệu The Matrix và Inception. Nhấn P để thấy cùng token đầu tiên 5.
- Prefix tương đồng được học từ mô tả phim. Dẫn sang RQ-VAE để giải thích cách tạo mã.

## 11 · 3.2. TIGER — RQ-VAE và Semantic ID

45 giây.

- Luồng trên slide dùng tiêu đề, thể loại và mô tả phim. Các kích thước Sentence-T5, encoder và codebook lấy từ bài báo TIGER.
- Bấm codebook 1, 2 rồi 3. Ở mỗi mức, chọn vector gần residual hiện tại nhất rồi trừ vector vừa chọn. Hình đánh chỉ số mức từ 0.
- Tổng 3 vector quay về decoder để tái tạo embedding. 3 chỉ số tạo bộ mã. Sau khi huấn luyện, TIGER nối token phân giải những bộ mã trùng nhau.
- Dùng bộ mã vừa tạo để dẫn sang sinh Semantic ID ở slide 12.

## 12 · 3.3. TIGER — Generative Retrieval

45 giây.

- Nhấn P từng lần. Token User_5 qua Hashing Trick và 2 Semantic ID phim đã xem đi vào encoder. Decoder chấm token tiếp theo theo prefix đã sinh.
- Điểm nhánh là tích xác suất token. Mã (5,25,55) có điểm 0.273 và tra ra Interstellar. Nhánh (5,23,42) đứng thứ 2.
- Invalid IDs chiếm khoảng 0.1%–1.6% ở Top‑10. Tăng beam size và lọc hoặc nghiên cứu Prefix Matching.

## 13 · 3.4. TIGER — Thực nghiệm và vai trò Semantic ID

45 giây.

- Đọc Table 1 theo 3 nhóm dataset. Các ô gạch chân là baseline được đánh dấu trong bài báo.
- Table 2 giữ kiến trúc và thay cách tạo ID. Hàng RQ-VAE SID có điểm cao nhất trên cả 3 dataset.
- Chuyển từ cách biểu diễn item sang cách tận dụng tín hiệu huấn luyện.

## 14 · 4.1. FENRec — 2 nguồn tín hiệu huấn luyện

35 giây.

- Một người dùng chỉ có ít tương tác. Nhấn P từng bước để thấy prefix đi vào encoder và 2 hướng đóng góp vào loss.
- Nhánh trên dùng thêm các tương tác tiếp theo trong tập train. Nhánh dưới mix các negative để tạo tín hiệu khó hơn.
- Dẫn sang phân phối nhãn mềm trước khi giải thích cách tạo hard negative.

## 15 · 4.2. FENRec — Time-Dependent Soft Labeling

45 giây.

- Chỉ User 1 trong Figure 1 gốc. 3 tương tác kế tiếp là băng keo, bút chì đỏ và cọ vẽ.
- Chuyển sang Hard Labels để thấy toàn bộ xác suất tập trung vào target đầu. Quay về Soft Labels và đặt gamma 0,5 để đọc đúng 4/7, 2/7, 1/7.
- Kéo γ trong khoảng 0.10–0.50. γ càng lớn, phân phối càng phẳng. Window dùng tối đa 3 target sau prefix, chỉ trong tập train. Loss lấy cross-entropy trên phân phối nhãn đã chuẩn hóa.
- Chuyển từ mở rộng nhãn sang tổng hợp negative khó ở slide 16.

## 16 · 4.3. FENRec — Enduring Hard Negatives

50 giây.

- Chỉ lịch sử xem của A và B. Encoder tạo Anchor từ A và Negative từ chuỗi khác trong cùng batch.
- Nhấn P qua 3 bước. Mixing đưa mẫu âm tổng hợp gần Anchor hơn mẫu âm ban đầu.
- Contrastive Learning kéo Positive View gần Anchor và tách mẫu âm khó. Stop Gradient chặn truyền ngược qua nhánh tạo mẫu âm tổng hợp.

## 17 · 4.4. FENRec — Thực nghiệm và phân tích

40 giây.

- Đọc NDCG@10 trên 4 dataset. Các mức trung bình +6.34% HIT và +5.99% NDCG là kết quả tổng hợp của tác giả.
- Mở Compatibility để so sánh 2 mô hình trên Toys. Mở Ablation để thấy NDCG@10 giảm khi bỏ từng thành phần. Figure 4 so sánh theo độ dài lịch sử.
- Đặt câu hỏi liệu lịch sử một mình có đủ khi người dùng vừa thay đổi mục đích.

## 18 · 5.1. Khi yêu cầu tức thời khác với lịch sử

35 giây.

- Đọc yêu cầu hiện tại và chỉ vào 3 phim người dùng từng xem. Giữ chuỗi lịch sử trên màn hình.
- Chuyển History-only → Request-aware. Cùng lịch sử, yêu cầu bổ sung tín hiệu về mục đích của lượt gợi ý hiện tại.
- Giữ nguyên câu yêu cầu khi chuyển sang kiến trúc CRAMER ở slide 19.

## 19 · 5.2. CRAMER — Kiến trúc tổng thể

45 giây.

- Nhắc lại yêu cầu phim ở slide trước. Nhấn P từng bước để truyền tín hiệu qua encoder, projection, vector gate, mask và backbone.
- Mở Projection để xem cách tính gate logits từ embedding yêu cầu. Mở Row–Column Vector để xem Top-k chọn các gate hàng và cột.
- Chỉ các tham số được điều khiển. Trọng số hiệu dụng theo request là kết quả áp mask lên trọng số gốc cố định.
- Chuyển sang ma trận 3 × 3 để phân biệt ngân sách gate và mật độ phần tử.

## 20 · 5.3. CRAMER mang lại điều gì?

50 giây.

- Một backbone đã huấn luyện được dùng lại cho nhiều yêu cầu. Controller tạo mask riêng theo yêu cầu, còn trọng số gốc được giữ cố định.
- Từ mặc định 4/6 gate và 4/9 phần tử được giữ, bật hàng 2 rồi quan sát 5/6 gate và 6/9 phần tử. Mỗi ô hoạt động khi cả gate hàng và cột đều bật.
- Top-k giới hạn số gate được giữ. Một gate có thể điều khiển cả hàng hoặc cả cột, nên tỷ lệ gate bật và tỷ lệ phần tử mask bật có thể khác nhau.
- Sau khi hiểu phép mask, đánh giá chất lượng và chi phí qua các bảng gốc ở slide 21.

## 21 · 5.4. CRAMER — Chất lượng và chi phí điều khiển

40 giây.

- Chỉ Table 1 và nêu 41/48 so sánh với baseline mạnh nhất sau hiệu chỉnh BH. Con số đếm số thiết lập có ý nghĩa thống kê.
- Table 2 báo chi phí với SASRec, Table 6 báo chi phí với BERT4Rec. Table 3 minh họa phản ứng với yêu cầu về thể loại phim.
- Dẫn sang cách đọc các metric và vì sao số liệu giữa paper cần cùng protocol.

## 22 · 6.1. Evaluation Metrics

40 giây.

- Ở rank 3, K=5, đọc lần lượt 1, 1, 0,5 và 1/3. RR áp dụng cho một mẫu, MRR là trung bình trên tập đánh giá.
- Nhấn P từng lần để so sánh rank 5 với 1 rồi hạ cutoff. Có thể kéo trực tiếp Titanic.
- Dẫn sang dataset và protocol để giải thích candidate set.

## 23 · 6.2. Dataset và Evaluation Protocol

30 giây.

- Giới thiệu thống kê TIGER sau lọc. Nhấn P hoặc đổi Full/Sampled để minh họa train, validation, test theo thời gian và tập ứng viên.
- Beauty là tên danh mục. Phiên bản, lọc và candidate set thay đổi cách đọc metric. Nếu có thực nghiệm nhóm, dẫn sang 25. Nếu chưa, chuyển sang 28.

## 24 · 7.1. So sánh 5 phương pháp và các đánh đổi

40 giây.

- Chọn tên từng model nếu muốn chỉ điểm can thiệp. Biểu diễn, sequence modeling, tín hiệu học và inference/control có thể phối hợp.
- SASRec và BERT4Rec đổi cách học ngữ cảnh, TIGER đổi mã và retrieval, FENRec đổi tín hiệu học, CRAMER đổi cách điều khiển.
- Bằng chứng gốc nằm sau liên kết của từng model. Dẫn sang câu hỏi nghiên cứu và đề xuất của nhóm.

## 25 · 7.2. Research Gaps và Conclusion

40 giây.

- Kết nối 4 trục với các khoảng trống: chuỗi dài, multimodal/cold-start, sparse data và kiểm soát ý định với chi phí.
- Nêu ý tưởng của nhóm như giả thuyết. Đề xuất ablation trên cùng split và metric, có đo chất lượng, độ bám request và hiệu quả.
- Kết luận rằng lựa chọn cơ chế tùy yêu cầu và dữ liệu. Mời câu hỏi.

## 26 · Tài liệu tham khảo & Q&A

15 giây.

- Mời câu hỏi.

## 27 · 6.3. Thiết lập thực nghiệm nhóm

30 giây.

- Khi có dữ liệu, nêu dataset, split, baselines, hyperparameters, seeds và môi trường. Dẫn sang kết quả của chính protocol này.

## 28 · 6.4. Kết quả thực nghiệm nhóm

50 giây.

- Khi có dữ liệu, nêu benchmark cùng cutoff và biến động theo seed. Chuyển sang chi phí và lỗi.

## 29 · 6.5. Efficiency và Error Analysis

40 giây.

- Khi có dữ liệu, đọc chi phí và một case cụ thể với ground truth. Chuyển sang tổng hợp 5 phương pháp.
