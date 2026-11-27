# Ghi chú thuyết trình

Luồng mặc định có 27 slide và 17 phút 20 giây nội dung. Ba slide thực nghiệm dành 2 phút khi bật. Dự phòng 40 giây.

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

## 06 · 2.2. SASRec — Kiến trúc mô hình

45 giây.

- Đi từ A lên C. Cộng embedding item và vị trí, rồi chỉ vào các mũi tên causal từ trái sang phải.
- FFN áp dụng cùng phép biến đổi ở từng vị trí. Paper đặt LayerNorm trước sublayer, thêm dropout và đường residual.
- Figure 1 minh họa huấn luyện với target dịch một bước. Khi suy luận, lấy trạng thái cuối hợp lệ để chấm điểm qua embedding item dùng chung.
- Dẫn sang cách chọn target và tính BCE ở slide 07.

## 07 · 2.3. SASRec — Từ chuỗi xem đến Top‑K

40 giây.

- Nhấn P từng lần để đọc input, dịch phim kế tiếp vào hàng positive và lấy mẫu negative ở từng vị trí.
- Chỉ vào BCE. Khi inference, dùng state cuối để chấm điểm 5 phim, rồi nhấn P thêm một lần để sắp theo score.
- Chuyển sang BERT4Rec để giới thiệu cách xây dựng training target khác.

## 08 · 2.4. BERT4Rec — Bidirectional và Cloze Learning

50 giây.

- Nhấn P từng bước để một item rời chuỗi đến vùng ground truth. 2 phía truyền context vào vị trí bị che và loss tính tại vị trí đó.
- Inference giữ observed history và nối mask mới. Nhấn một item để giải thích vị trí masking khác. Slide dùng một mask cho dễ nhìn, paper random mask nhiều vị trí.
- Chuyển sang bảng so sánh để tổng kết điểm khác nhau giữa 2 objective.

## 09 · 2.5. So sánh SASRec và BERT4Rec

35 giây.

- Đọc 2 hàng training target và inference. Nhấn P để đặt 2 đường context cạnh nhau.
- BERT4Rec học context 2 phía khi khôi phục item đã che. Khi dự đoán item mới, chỉ có lịch sử đã quan sát.
- Chuyển sang benchmark và ablation trong từng protocol.

## 10 · 2.6. Bằng chứng thực nghiệm của SASRec và BERT4Rec

45 giây.

- SASRec so với Caser trong Table III. Chuyển Table IV để kiểm tra shared embedding, PE, residual và dropout.
- BERT4Rec tăng NDCG@10 trên Beauty từ one-mask sang Cloze. Dùng zoom theo nhóm dataset khi được hỏi.
- Candidate negatives khác nhau. Sau nhánh biểu diễn chuỗi, đặt câu hỏi đổi biểu diễn của item có giúp truy hồi hay không.

## 11 · 3.1. Từ Item ID đến Semantic ID

25 giây.

- Giới thiệu Batman Begins và The Dark Knight. Nhấn P để căn các token chung 12 và 41.
- Prefix tương đồng được học từ mô tả phim. Dẫn sang RQ-VAE để giải thích cách tạo mã.

## 12 · 3.2. TIGER — RQ-VAE và Semantic ID

45 giây.

- Sentence-T5 nhận văn bản ghép từ thông tin item như tiêu đề, thương hiệu, giá và danh mục. DNN Encoder xử lý embedding đó.
- Bấm codebook 1, 2 rồi 3. Ở mỗi mức, chọn vector gần residual hiện tại nhất rồi trừ vector vừa chọn. Hình đánh chỉ số mức từ 0.
- Tổng 3 vector quay về decoder để tái tạo embedding. 3 chỉ số tạo bộ mã. Sau khi huấn luyện, TIGER nối token phân giải những bộ mã trùng nhau.
- Dùng bộ mã vừa tạo để dẫn sang sinh Semantic ID ở slide 13.

## 13 · 3.3. TIGER — Generative Retrieval

45 giây.

- Nhấn P từng lần. 2 phim đã xem đi vào encoder dưới dạng mã. Decoder chấm token tiếp theo theo prefix đã sinh.
- Điểm cả nhánh là tích xác suất token. Mã thắng (12,41,55) tra ra The Dark Knight Rises trong danh mục minh họa.
- Chuyển sang ablation cách tạo ID.

## 14 · 3.4. TIGER — Thực nghiệm và vai trò Semantic ID

45 giây.

- Nêu chênh lệch Beauty và đổi tập dữ liệu để đọc đúng cột. Table 2 giữ kiến trúc và thay cách tạo ID.
- Mở Figures 5–6 khi hỏi về cold-start hoặc invalid IDs. Beam search phụ thuộc kích thước beam và danh mục mã hợp lệ.
- Chuyển từ cách biểu diễn item sang cách tận dụng tín hiệu huấn luyện.

## 15 · 4.1. FENRec — 2 nguồn tín hiệu huấn luyện

35 giây.

- Một người dùng chỉ có ít tương tác. Nhấn P từng bước để thấy prefix đi vào encoder và 2 hướng đóng góp vào loss.
- Nhánh trên dùng thêm các tương tác tiếp theo trong tập train. Nhánh dưới mix các negative để tạo tín hiệu khó hơn.
- Dẫn sang phân phối nhãn mềm trước khi giải thích cách tạo hard negative.

## 16 · 4.2. FENRec — Time-Dependent Soft Labeling

45 giây.

- Dùng lịch sử The Dark Knight và Inception để dẫn vào 3 phim kế tiếp trong tập train.
- Chuyển sang Hard Labels để thấy toàn bộ xác suất tập trung vào target đầu. Quay về Soft Labels và đặt gamma 0,5 để đọc đúng 4/7, 2/7, 1/7.
- Kéo gamma lên để phân phối phẳng hơn. Window dùng tối đa 3 target sau prefix, chỉ trong tập train. Loss lấy cross-entropy trên phân phối nhãn đã chuẩn hóa.
- Chuyển từ mở rộng nhãn sang tổng hợp negative khó ở slide 17.

## 17 · 4.3. FENRec — Enduring Hard Negatives

50 giây.

- Giải thích 3 histogram Beauty ở epoch 5, 25, 50. Đây là inner product đo được sau các giai đoạn train; hard negatives được thêm sau warm-up 20 epoch.
- Nhấn P hoặc kéo λ. Chuẩn hóa 2 vector, mix, chuẩn hóa lại và nhân norm của negative. So sánh tích vô hướng với anchor.
- Stop-gradient chặn nhánh negative tổng hợp. Eq. (16) ghép soft CE và contrastive loss 2 chiều. Chuyển sang ablation S/N.

## 18 · 4.4. FENRec — Benchmark và Ablation

40 giây.

- Chỉ benchmark Beauty, sau đó chọn Beauty hoặc Yelp trong ablation. S bỏ soft labels. N bỏ enduring negatives.
- Mức giảm phụ thuộc dataset. Figure 4 phân tầng theo độ dài chuỗi và Table 2 kiểm tra phối hợp với CL4SRec/DuoRec.
- Đặt câu hỏi liệu lịch sử một mình có đủ khi người dùng vừa thay đổi mục đích.

## 19 · 5.1. Khi yêu cầu tức thời khác với lịch sử

35 giây.

- Đọc yêu cầu hiện tại và chỉ vào 3 phim người dùng từng xem. Giữ chuỗi lịch sử trên màn hình.
- Chuyển History-only → Request-aware. Cùng lịch sử, yêu cầu bổ sung tín hiệu về mục đích của lượt gợi ý hiện tại.
- Công thức chọn item có điểm cao nhất. Top-3 trên slide là kịch bản minh họa.
- Giữ nguyên câu yêu cầu khi chuyển sang kiến trúc CRAMER ở slide 20.

## 20 · 5.2. CRAMER — Kiến trúc tổng thể

45 giây.

- Nhắc lại yêu cầu phim ở slide trước. Nhấn P từng bước để truyền tín hiệu qua encoder, projection, vector gate, mask và backbone.
- Chỉ các tham số được điều khiển. Trọng số hiệu dụng theo request là kết quả áp mask lên trọng số gốc cố định.
- Chuyển sang ma trận 3 × 3 để phân biệt ngân sách gate và mật độ phần tử.

## 21 · 5.3. CRAMER — Request-Aware Masking

50 giây.

- Controller chiếu embedding của yêu cầu thành logits. Ngân sách k áp dụng cho vector gate của toàn bộ tập ma trận được điều khiển.
- Từ mặc định 4/6 gate và 4/9 phần tử được giữ, bật hàng 2 rồi quan sát 5/6 gate và 6/9 phần tử. Mỗi ô hoạt động khi cả gate hàng và cột đều bật.
- Trong huấn luyện, Gumbel–Top-k tạo mask cứng ở forward. Ở inference, dùng Top-k xác định. Backbone đóng băng. KL dùng Bernoulli xấp xỉ cho regularization.
- Sau khi hiểu phép mask, đánh giá chất lượng và chi phí qua các bảng gốc ở slide 22.

## 22 · 5.4. CRAMER — Chất lượng và chi phí điều khiển

40 giây.

- Chỉ Table 1 và nêu 41/48 so sánh với baseline mạnh nhất sau hiệu chỉnh BH. Con số đếm số thiết lập có ý nghĩa thống kê.
- Table 2 báo baseline SASRec và phần tăng thêm của controller. Table 6 báo chi phí cho BERT4Rec. Có thể mở hình drop ratio khi được hỏi.
- Dẫn sang cách đọc các metric và vì sao số liệu giữa paper cần cùng protocol.

## 23 · 6.1. Evaluation Metrics

40 giây.

- Ở rank 3, K=5, đọc lần lượt 1, 1, 0,5 và 1/3. RR áp dụng cho một mẫu, MRR là trung bình trên tập đánh giá.
- Nhấn P từng lần để so sánh rank 5 với 1 rồi hạ cutoff. Có thể kéo trực tiếp Titanic.
- Dẫn sang dataset và protocol để giải thích candidate set.

## 24 · 6.2. Dataset và Evaluation Protocol

30 giây.

- Giới thiệu thống kê TIGER sau lọc. Nhấn P hoặc đổi Full/Sampled để minh họa train, validation, test theo thời gian và tập ứng viên.
- Beauty là tên danh mục. Phiên bản, lọc và candidate set thay đổi cách đọc metric. Nếu có thực nghiệm nhóm, dẫn sang 25. Nếu chưa, chuyển sang 28.

## 25 · 6.3. Thiết lập thực nghiệm nhóm

30 giây.

- Khi có dữ liệu, nêu dataset, split, baselines, hyperparameters, seeds và môi trường. Dẫn sang kết quả của chính protocol này.

## 26 · 6.4. Kết quả thực nghiệm nhóm

50 giây.

- Khi có dữ liệu, nêu benchmark cùng cutoff và biến động theo seed. Chuyển sang chi phí và lỗi.

## 27 · 6.5. Efficiency và Error Analysis

40 giây.

- Khi có dữ liệu, đọc chi phí và một case cụ thể với ground truth. Chuyển sang tổng hợp 5 phương pháp.

## 28 · 7.1. So sánh 5 phương pháp và các đánh đổi

40 giây.

- Chọn tên từng model nếu muốn chỉ điểm can thiệp. Biểu diễn, sequence modeling, tín hiệu học và inference/control có thể phối hợp.
- SASRec và BERT4Rec đổi cách học ngữ cảnh, TIGER đổi mã và retrieval, FENRec đổi tín hiệu học, CRAMER đổi cách điều khiển.
- Bằng chứng gốc nằm sau liên kết của từng model. Dẫn sang câu hỏi nghiên cứu và đề xuất của nhóm.

## 29 · 7.2. Research Gaps và Conclusion

40 giây.

- Kết nối 4 trục với các khoảng trống: chuỗi dài, multimodal/cold-start, sparse data và kiểm soát ý định với chi phí.
- Nêu ý tưởng của nhóm như giả thuyết. Đề xuất ablation trên cùng split và metric, có đo chất lượng, độ bám request và hiệu quả.
- Kết luận rằng lựa chọn cơ chế tùy yêu cầu và dữ liệu. Mời câu hỏi.

## 30 · Tài liệu tham khảo & Q&A

15 giây.

- Kết thúc và mời câu hỏi. Dùng liên kết đến kiến trúc, cơ chế, bằng chứng, protocol hoặc so sánh theo câu hỏi.
