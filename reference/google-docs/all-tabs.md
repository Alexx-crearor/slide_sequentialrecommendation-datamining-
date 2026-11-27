# DATA MINING | Phân công, đề cương LaTeX & kế hoạch slide (11–30.11.2026)

Bản lưu nội dung 42 tab đọc qua Google Docs API. Markdown giữ cấu trúc tab, văn bản, bảng và liên kết. Công thức nhúng được đánh dấu. Mở [bản Word tải từ Google Docs](../google-docs-source.docx) để xem công thức và hình trong bố cục của tài liệu.

## 1. 00. Hướng dẫn điền nội dung

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.0)

HƯỚNG DẪN ĐIỀN NỘI DUNG

Mỗi tab lớn là một chương và mỗi tab con là một tiểu mục. Phân công, deadline, đầu ra LaTeX và slide nằm trong Google Sheets[TIMELINE DATA MINING](https://docs.google.com/spreadsheets/d/1rJlMAfptj6DVr7NLo6jovWjfHVdHYX9xfsuLmjZ5KvU/edit?gid=0#gid=0).

Điền phần nội dung bên dưới hướng dẫn trong mỗi tab con. Mọi phần cần có lập luận, ví dụ/công thức phù hợp, trích dẫn nguồn và ghi rõ bảng/hình của paper. Không tự bịa kết quả, không trình bày như 5 bản tóm tắt độc lập.

### KẾ HOẠCH SLIDE CHÍNH THỨC — SEQUENTIAL RECOMMENDATION

33 slide: 30 slide nội dung đã thống nhất + 3 slide placeholder thực nghiệm nhóm (26–28). Thuyết trình 20 phút, Q&A 10 phút. Khi chưa có kết quả, bỏ qua 3 slide placeholder lúc trình bày; khi có kết quả, rút gọn phần lý thuyết để giữ đúng 20 phút.

Ngôn ngữ: tiếng Việt, thuật ngữ kỹ thuật tiếng Anh. Khổ 16:9; phong cách research presentation, ưu tiên hình gốc, sơ đồ vector, công thức và bảng/biểu đồ chỉnh sửa được. Không trình bày như 5 bản tóm tắt độc lập. Mỗi slide có một thông điệp và citation ở chân trang.

#### I. Introduction & Background — 5 slide

##### Slide 01. Title

Tên chủ đề, trường, môn học, giảng viên, thành viên; minh họa chuỗi tương tác.

##### Slide 02. Sequential Recommendation

So sánh gợi ý thông thường và tuần tự; ví dụ lịch sử → next item → Top-K. Nguồn 1.1–1.2.

##### Slide 03. Problem Formulation & Challenges

S_u=(i_1,…,i_t), argmax P(i|S_u); 4 thách thức: dependencies, semantics/retrieval, sparsity, intent. Nguồn 1.2–1.4.

##### Slide 04. Taxonomy & Evolution

CF/MF, Markov/FPMC, GRU4Rec, Caser, Transformer; taxonomy của Survey, phân biệt taxonomy gốc và phân loại nhóm. Nguồn 2.1, 2.4.

##### Slide 05. Research Landscape

Timeline 2018–2026; 4 trục: SASRec/BERT4Rec – representation; TIGER – retrieval; FENRec – training signals; CRAMER – control. Không hàm ý kế thừa tuyến tính. Nguồn 2.5.

#### II. Sequence Representation Learning — 6 slide

##### Slide 06. From Traditional Models to Self-Attention

Động lực attention, Q/K/V, scaled dot-product attention và causal/bidirectional mask. Nguồn 2.2, 3.1.

##### Slide 07. SASRec — Architecture

Figure 1; embedding, position, causal attention, FFN, residual/LayerNorm, shared embedding và prediction. Nguồn 3.2.

##### Slide 08. SASRec — Training & Inference

Next-item tại từng vị trí, positive/negative sampling, dot-product score, BCE; inference từ vị trí cuối. Ví dụ chuỗi.

##### Slide 09. BERT4Rec — Bidirectional & Cloze

Figure 1; random masking, bidirectional encoder, masked CE; inference nối [MASK] cuối lịch sử; không dùng tương lai thực tế. Nguồn 3.3–3.4.

##### Slide 10. SASRec vs. BERT4Rec

Bảng causal/bidirectional, BCE/CE, training targets, inference và mismatch. Nguồn 3.5.

##### Slide 11. Empirical Evidence — SASRec & BERT4Rec

SASRec Table III và BERT4Rec Tables 2–3; chọn benchmark và ablation, ghi rõ baseline/protocol. Không so trực tiếp % từ hai paper. Nguồn 3.2, 3.4, 6.3.

#### III. Semantic Representation & Generative Retrieval — 4 slide

##### Slide 12. From Item ID to Semantic ID

Hạn chế ID, low-interaction/cold-start, ANN; ví dụ hai sản phẩm tương tự chia sẻ semantic prefix. Nguồn 4.1.

##### Slide 13. TIGER — RQ-VAE

Figure 3; Sentence-T5 → encoder → residual codebooks → decoder; residual quantization, collision handling. Nguồn 4.2.

##### Slide 14. TIGER — Generative Retrieval

Figures 1–2; semantic-token sequence, encoder–decoder, autoregressive CE, beam search, lookup table.

##### Slide 15. TIGER — Evidence & Trade-offs

Tables 1–2, Figures 5–6; Beauty NDCG@5, ID ablation, cold-start, invalid IDs, tokenizer/decoding cost. Kiểm tra baseline và số liệu gốc.

#### IV. Data-Efficient Learning — 4 slide

##### Slide 16. FENRec — Motivation & Framework

Figure 3; sparsity, hard labels, easy negatives; hai nhánh recommendation và contrastive learning. Nguồn 4.3–4.4.

##### Slide 17. Time-Dependent Soft Labeling

Figure 1; ví dụ prefix và ba target/subsequent items, trọng số giảm theo vị trí, công thức gốc và soft CE. Chỉ dùng training interactions.

##### Slide 18. Enduring Hard Negatives & Multi-Task Loss

Figure 2; anchor/positive/negative, synthetic hard negatives, upweighting, stop-gradient, warm-up; loss chính xác theo Eq. 16.

##### Slide 19. FENRec — Empirical Evidence

Tables 1–3, Figure 4; benchmark, ablation S/N, sequence length, compatibility CL4SRec/DuoRec; false negatives và chi phí train.

#### V. Request-Aware & Controllable Recommendation — 4 slide

##### Slide 20. Beyond History-Only Recommendation

Ví dụ lịch sử và yêu cầu tức thời mâu thuẫn; formulation f(i|S_u,q_u). Nguồn 5.1–5.2.

##### Slide 21. CRAMER — Architecture

Figure 1; request encoder, lightweight controller, frozen SASRec/BERT4Rec backbone; phân biệt trainable/frozen. Nguồn 5.3.

##### Slide 22. CRAMER — Masking Mechanism

Gate logits, Gumbel-Top-k, sparse row–column masks, predictive loss và KL; ma trận minh họa, không sửa trọng số gốc.

##### Slide 23. CRAMER — Evidence & Overhead

Tables 1–3, 7, Figures 2–3; 41/48 trường hợp có ý nghĩa thống kê, runtime/VRAM và drop ratio. Phân biệt multi-domain evaluation với zero-shot transfer. Nguồn 5.4–5.5.

#### VI. Evaluation & Group Experiment — 5 slide

##### Slide 24. Evaluation Metrics & Protocol

HR/Recall/NDCG/MRR@K; ví dụ item đúng rank 3; chronological/leave-one-out và full/sampled ranking. Nguồn 6.1.

##### Slide 25. Datasets & Fair Comparison

Thống kê dataset, preprocessing, candidate sets và khác biệt protocol. Nguồn 6.2–6.3. Không xếp hạng chéo paper.

##### Slide 26. Group Experiment — Experimental Setup

PLACEHOLDER. Chỉ tạo tiêu đề và khung bố cục cho dataset, preprocessing, split, models, hyperparameters, compute. Để trống giá trị và nội dung thực tế.

##### Slide 27. Group Experiment — Reproduction Results

PLACEHOLDER. Chỉ tạo bảng/khung biểu đồ có thể chỉnh sửa; không điền số liệu, không tạo cột giả, không kết luận.

##### Slide 28. Group Experiment — Efficiency & Error Analysis

PLACEHOLDER. Chỉ tạo khung cho training/inference time, memory, error/case analysis. Không tự suy đoán kết quả.

#### VII. Comparative Analysis & Conclusion — 5 slide

##### Slide 29. Comparative Analysis

Bảng 5 mô hình: problem, representation, encoder/objective, inference/output. Nguồn 3.5, 4.5, 5.5, 6.5; tổng hợp có căn cứ.

##### Slide 30. Experimental Evidence & Trade-offs

Tổng hợp evidence gốc: SASRec component ablation, BERT4Rec Cloze, TIGER ID ablation, FENRec S/N, CRAMER sensitivity/efficiency. Nêu giới hạn; không dùng kết quả nhóm chưa có.

##### Slide 31. Research Gaps & Future Directions

Multimodal, data efficiency, long sequences, controllable generation; phân biệt research gap có nguồn và ý tưởng chưa kiểm chứng. Nguồn chương 7.

##### Slide 32. Conclusion

Tổng kết 4 trục: sequence representation, semantic retrieval, training signals, controllability; không kết luận model nào tốt nhất tuyệt đối.

##### Slide 33. References & Q&A

6 paper chính, citation đầy đủ; QR/repository chỉ khi có URL thật.

#### Quy tắc hoàn thiện và kiểm tra

Giữ kết quả thực nghiệm từ paper gốc trên slide 11, 15, 19, 23 và 30; chỉ để trống thực nghiệm do nhóm thực hiện trên slide 26–28. Các mục 4.5, 6.5–6.6 và chương 7 chưa hoàn chỉnh: tổng hợp từ nguồn gốc, không bịa số liệu hay nhận định. Kiểm tra công thức, hình/bảng, tác giả, venue và evaluation protocol. Dùng speaker notes cho chi tiết và Q&A. Xuất PPTX chỉnh sửa được, PDF preview và source tái tạo; render kiểm tra từng slide, không tràn chữ.

Nguồn chính: Survey https://arxiv.org/pdf/2412.12770 ; SASRec https://arxiv.org/pdf/1808.09781 ; BERT4Rec https://arxiv.org/pdf/1904.06690 ; TIGER https://arxiv.org/pdf/2305.05065 ; FENRec https://arxiv.org/pdf/2412.11589 ; CRAMER https://arxiv.org/pdf/2608.25370 .

[BLT KPDL](https://docs.google.com/document/d/1uIi71u2jV41U7B3B03N7B4BDJ5U89-cvbUdlaacbGYo/edit?tab=t.0)

---

## 2. 01. Giới thiệu

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.8meo5gk7w4hz)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 3. 1.1 Bối cảnh nghiên cứu

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.4m8f4vvxrat)

ĐẦU MỤC CẦN VIẾT

1.1 Bối cảnh nghiên cứu: Giới thiệu recommender systems, ví dụ ứng dụng; giải thích tại sao thứ tự tương tác có thông tin về sở thích người dùng. Cần 1 ví dụ minh họa và dẫn nguồn.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Các hệ thống gợi ý (Recommender Systems) được sử dụng phổ biến trên Shopee, Netflix, YouTube hay Spotify để đề xuất nội dung phù hợp với sở thích người dùng.

Các phương pháp gợi ý truyền thống thường dựa trên lịch sử tương tác để học người dùng thích những gì. Tuy nhiên, sở thích không cố định mà có thể thay đổi theo thứ tự và ngữ cảnh tương tác.

Ví dụ, xét một người dùng mua sắm trên Shopee:

![Hình từ tab 1.1 Bối cảnh nghiên cứu](images/t.4m8f4vvxrat-1.png)

Từ ví dụ này, việc biết người dùng đã mua máy ảnh trước đó giúp hệ thống hiểu rõ hơn vì sao họ tiếp tục quan tâm đến phụ kiện liên quan.

Sequential Recommendation (SR) ra đời nhằm khai thác thứ tự các tương tác để dự đoán sản phẩm hoặc nội dung tiếp theo mà người dùng có thể quan tâm.

---

## 4. 1.2 Phát biểu bài toán

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.gwre259lohv4)

ĐẦU MỤC CẦN VIẾT

1.2 Phát biểu bài toán: Định nghĩa User, Item, chuỗi S_u, bài toán next-item prediction và Top-K, công thức xác suất dự đoán. Cần 1 ví dụ chuỗi cụ thể.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Cho tập người dùng 〔công thức gốc trong Google Docs〕, tập sản phẩm 〔công thức gốc trong Google Docs〕, và lịch sử tương tác của người dùng 〔công thức gốc trong Google Docs〕:

〔công thức gốc trong Google Docs〕

Trong đó:

- 〔công thức gốc trong Google Docs〕: người dùng.

- 〔công thức gốc trong Google Docs〕: sản phẩm tương tác ở bước 〔công thức gốc trong Google Docs〕.

- 〔công thức gốc trong Google Docs〕: chuỗi tương tác theo thứ tự.

Mục tiêu: Dự đoán item tiếp theo 〔công thức gốc trong Google Docs〕 dựa trên lịch sử 〔công thức gốc trong Google Docs〕.

〔công thức gốc trong Google Docs〕〔công thức gốc trong Google Docs〕

Trong thực tế, hệ thống thường xếp hạng các item ứng viên và trả về Top-K sản phẩm có điểm dự đoán cao nhất.

![Hình từ tab 1.2 Phát biểu bài toán](images/t.gwre259lohv4-2.png)

---

## 5. 1.3 Thách thức chính

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.v7zu05gfj8wg)

ĐẦU MỤC CẦN VIẾT

1.3 Thách thức chính: Trình bày long/short-term dependencies, sparsity, semantic item ID, catalogue lớn, yêu cầu tức thời; có bảng thách thức → các hướng giải quyết.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Sequential Recommendation không đơn giản là chọn sản phẩm giống sản phẩm vừa xem. Mô hình cần giải quyết đồng thời nhiều thách thức.

| Thách thức | Vấn đề | Hướng giải quyết |
| --- | --- | --- |
| Short/Long-term Dependencies | Item quan trọng có thể xuất hiện rất xa trong lịch sử | RNN, Self-Attention |
| Data Sparsity / Cold-start | Người dùng hoặc sản phẩm có ít tương tác | Side Information, Multimodal |
| Item Representation | Item ID không tự mang thông tin ngữ nghĩa | Content Embedding, Semantic ID |
| Large Catalogue | Khó truy hồi nhanh từ hàng triệu item | Efficient Retrieval, Generative Models |
| Dynamic Interests | Sở thích có thể thay đổi theo ngữ cảnh | Attention, Context-aware Models |

Ví dụ, trong chuỗi:

![Hình từ tab 1.3 Thách thức chính](images/t.v7zu05gfj8wg-3.png)

Vấn đề đặt ra: Làm thế nào để mô hình xác định những tương tác thực sự quan trọng trong lịch sử, thay vì chỉ tập trung vào các item gần nhất?

Đây là một trong những động lực của SASRec, mô hình sử dụng Self-Attention để học mức độ liên quan giữa các item trong chuỗi.

---

## 6. 1.4 Mục tiêu & phạm vi

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.k1xpat6yc545)

ĐẦU MỤC CẦN VIẾT

1.4 Mục tiêu & phạm vi: Research questions, phạm vi, tiêu chí chọn Survey/SASRec/BERT4Rec/TIGER/FENRec/CRAMER; lý do không coi các paper là một chuỗi kế thừa trực tiếp.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Báo cáo tập trung tìm hiểu sự phát triển của Sequential Recommendation, từ các phương pháp truyền thống đến những hướng nghiên cứu hiện đại.

Các câu hỏi nghiên cứu chính:

- RQ1: Làm thế nào mô hình học được phụ thuộc ngắn hạn và dài hạn trong chuỗi?

- RQ2: Các phương pháp biểu diễn item và mục tiêu huấn luyện ảnh hưởng đến khả năng gợi ý như thế nào?

- RQ3: Những nghiên cứu mới giải quyết hạn chế của Sequential Recommendation theo các hướng nào?

![Hình từ tab 1.4 Mục tiêu & phạm vi](images/t.k1xpat6yc545-4.png)

---

## 7. 02. Cơ sở & taxonomy

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.hxoy2dx7ubqz)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 8. 2.1 Phương pháp truyền thống

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.5b7du91cgt9j)

ĐẦU MỤC CẦN VIẾT

2.1 Phương pháp truyền thống: CF và Matrix Factorization; Markov Chain/FPMC; GRU4Rec; Caser. Mỗi phương pháp: core idea, ưu nhược điểm và lý do cần attention.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Các phương pháp Sequential Recommendation phát triển theo hướng ngày càng khai thác tốt hơn những mối quan hệ trong lịch sử người dùng.![Hình từ tab 2.1 Phương pháp truyền thống](images/t.5b7du91cgt9j-5.png)

So sánh các phương pháp

| Phương pháp | Ý tưởng chính | Hạn chế |
| --- | --- | --- |
| CF / MF | Học sở thích từ tương tác user–item, thường không xét thứ tự trong dạng cơ bản | Không trực tiếp mô hình hóa chuỗi |
| Markov / FPMC | Dự đoán từ các tương tác gần nhất; FPMC bổ sung cá nhân hóa | Khó khai thác phụ thuộc xa |
| RNN / GRU4Rec | Tích lũy thông tin lịch sử qua hidden state | Tính toán tuần tự, khó song song hóa |
| CNN / Caser | Dùng convolution để phát hiện mẫu tương tác | Khó kết nối các vị trí xa nếu receptive field hạn chế |
| Transformer / SASRec | Dùng Self-Attention để học quan hệ giữa các vị trí | Chi phí attention tăng theo bình phương độ dài chuỗi |

##### Ví dụ trực quan

Người dùng có lịch sử:

![Hình từ tab 2.1 Phương pháp truyền thống](images/t.5b7du91cgt9j-6.png)

Giả sử cần dự đoán sản phẩm tiếp theo:

- Markov Chain bậc một tập trung vào thẻ nhớ.

- RNN tổng hợp những tương tác trước đó trong một hidden state.

- SASRec có thể học cách chú ý đồng thời đến máy ảnh và thẻ nhớ, dù chúng không nằm cạnh nhau.

Động lực của SASRec: Kết hợp khả năng khai thác lịch sử dài với khả năng tập trung vào một số item liên quan, không cần xử lý tuần tự như RNN.

---

## 9. 2.2 Transformer & Attention

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.dcfvvai3ok9)

ĐẦU MỤC CẦN VIẾT

2.2 Transformer & Attention: Item/position embeddings, scaled dot-product attention QKV, causal/bidirectional masks, FFN, residual, LayerNorm, nhiều head/block; có hình mask.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

##### A. Self-Attention hoạt động như thế nào?

Thay vì coi tất cả tương tác quá khứ quan trọng như nhau, mô hình học mức độ liên quan giữa các item trong chuỗi.

![Hình từ tab 2.2 Transformer & Attention](images/t.dcfvvai3ok9-7.png)

B. Kiến trúc cơ bản của SASRec

![Hình từ tab 2.2 Transformer & Attention](images/t.dcfvvai3ok9-8.png)

Các thành phần cần hiểu:

| Thành phần | Chức năng |
| --- | --- |
| Item Embedding | Chuyển Item ID thành vector |
| Positional Embedding | Giúp mô hình nhận biết thứ tự |
| Self-Attention | Tính mức độ liên quan giữa các vị trí |
| FFN | Biến đổi biểu diễn sau attention |
| Residual + LayerNorm | Giữ thông tin và hỗ trợ huấn luyện ổn định |
| Prediction | Tính điểm cho các item ứng viên |

C. Công thức Self-Attention

〔công thức gốc trong Google Docs〕

Có thể hiểu đơn giản:

- Query (Q): Vị trí hiện tại đang tìm thông tin gì?

- Key (K): Vị trí quá khứ phù hợp đến mức nào?

- Value (V): Thông tin nào được lấy để tổng hợp?

- Mask (M): Vị trí nào được phép sử dụng?

Trong đó 〔công thức gốc trong Google Docs〕 tính độ liên quan giữa các vị trí; chia 〔công thức gốc trong Google Docs〕 giúp kiểm soát độ lớn của điểm; softmax biến chúng thành trọng số attention.

D. Causal Mask và Bidirectional Attention

Đây là khác biệt quan trọng giữa SASRec và BERT4Rec.

![Hình từ tab 2.2 Transformer & Attention](images/t.dcfvvai3ok9-9.png)

SASRec: Khi dự đoán sau vị trí 〔công thức gốc trong Google Docs〕, không được sử dụng thông tin tại vị trí 〔công thức gốc trong Google Docs〕 trở đi.

BERT4Rec: Trong lúc huấn luyện, mô hình che một item và dự đoán nó từ những item xung quanh. Item cần dự đoán vẫn bị ẩn, tránh lộ nhãn.

Lưu ý thêm: Multi-head Attention là sử dụng nhiều head song song trong một lớp, còn Multi-block là xếp chồng nhiều lớp attention. Đây là hai khái niệm khác nhau.

---

## 10. 2.3 Learning objectives

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.jd871tbx1ye5)

ĐẦU MỤC CẦN VIẾT

2.3 Learning objectives: Các mục tiêu next-item/BCE, masked item/CE, autoregressive semantic token/CE, contrastive learning; có bảng đối chiếu output và loss.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Các mô hình có thể sử dụng kiến trúc tương tự nhau nhưng được huấn luyện bằng những mục tiêu khác nhau.

Xét một chuỗi:

![Hình từ tab 2.3 Learning objectives](images/t.jd871tbx1ye5-10.png)

1. Next-item Prediction — SASRec

![Hình từ tab 2.3 Learning objectives](images/t.jd871tbx1ye5-11.png)

Dự đoán item tiếp theo từ các item trước đó. SASRec gốc sử dụng Binary Cross-Entropy (BCE) với positive và sampled negative items.

2. Masked Item Prediction — BERT4Rec![Hình từ tab 2.3 Learning objectives](images/t.jd871tbx1ye5-12.png)

Che một số item rồi yêu cầu mô hình khôi phục chúng từ ngữ cảnh. Thường sử dụng Cross-Entropy (CE) trên các item bị mask.

3. Generative Retrieval — TIGER

![Hình từ tab 2.3 Learning objectives](images/t.jd871tbx1ye5-13.png)

Dự đoán lần lượt các token tạo thành Semantic ID của item tiếp theo, sử dụng autoregressive token-level Cross-Entropy. Mã số chỉ là ví dụ minh họa.

4. Contrastive Learning — Ví dụ FENRec

![Hình từ tab 2.3 Learning objectives](images/t.jd871tbx1ye5-14.png)

Học cách phân biệt những biểu diễn phù hợp và không phù hợp. FENRec bổ sung time-dependent soft labels và enduring hard negatives để khai thác thông tin huấn luyện tốt hơn.

##### Bảng tổng kết

| Mục tiêu | Dự đoán | Loss tiêu biểu |
| --- | --- | --- |
| Next-item | Item kế tiếp | BCE |
| Masked Item | Item bị che | CE |
| Generative | Token của Semantic ID | Autoregressive CE |
| Contrastive | Mức tương đồng giữa các biểu diễn | InfoNCE / Contrastive loss |

---

## 11. 2.4 Taxonomy từ Survey

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.88ixjwmr553k)

ĐẦU MỤC CẦN VIẾT

2.4 Taxonomy từ Survey: Taxonomy từ Survey: ID-based, side-information, multimodal, generative, data-centric. Cần sơ đồ taxonomy có trích dẫn chính xác.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

A. Bốn nhóm dựa trên Item Representation

![Hình từ tab 2.4 Taxonomy từ Survey](images/t.88ixjwmr553k-15.png)

Sự khác biệt quan trọng nhất:

- ID Embedding giúp học collaborative signals, tức những mẫu quan hệ được thể hiện qua hành vi của nhiều người dùng.

- Content Embedding giúp biểu diễn ngữ nghĩa của item, hỗ trợ cold-start và transfer learning.

Ví dụ, hai đôi giày có thể giống nhau về hình ảnh nhưng được những nhóm khách hàng khác nhau yêu thích. Ngược lại, giày chạy bộ và đồng hồ thể thao khác nhau về nội dung nhưng thường được cùng một nhóm người dùng mua.

Đó là lý do kết hợp ID và Multimodal có thể mang lại lợi ích.

##### B. Taxonomy tổng quan của Survey

![Hình từ tab 2.4 Taxonomy từ Survey](images/t.88ixjwmr553k-16.png)Ngoài ra, tác giả thảo luận Data-centric SR như một hướng nghiên cứu tương lai, chú trọng cải thiện dữ liệu thông qua generation, denoising và debiasing.

Lưu ý: Cách biểu diễn item và kỹ thuật mô hình hóa là hai góc nhìn khác nhau. Ví dụ, một mô hình Generative Recommendation vẫn có thể sử dụng Transformer.

---

## 12. 2.5 Định vị các paper

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.45rm8idjo8kl)

ĐẦU MỤC CẦN VIẾT

2.5 Định vị các paper: Định vị 5 mô hình theo sequence representation, semantic retrieval, training signals và controllability; có bảng mapping và phần nối mạch nghiên cứu.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

Thay vì xem các paper là một chuỗi cải tiến trực tiếp, có thể đặt chúng trên những hướng nghiên cứu khác nhau.

| Paper | Vấn đề tập trung | Ý tưởng nổi bật |
| --- | --- | --- |
| SASRec (2018) | Sequence Representation | Causal Self-Attention |
| BERT4Rec (2019) | Context Modeling | Bidirectional Attention và Masked Item |
| TIGER (2023) | Semantic Retrieval | Generative Semantic IDs |
| FENRec (2024) | Training Signals | Time-dependent Soft Labels và Hard Negatives |
| CRAMER (2026) | Controllability | Request-aware Masking |

![Hình từ tab 2.5 Định vị các paper](images/t.45rm8idjo8kl-17.png)

SASRec và BERT4Rec chủ yếu tập trung vào cách học biểu diễn chuỗi; TIGER thay đổi cơ chế biểu diễn và truy hồi item; FENRec cải thiện tín hiệu huấn luyện; trong khi CRAMER nghiên cứu việc điều khiển gợi ý theo yêu cầu ngôn ngữ tự nhiên trên backbone được giữ cố định.

---

## 13. 03. SASRec và BERT4Rec

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.8ot0wg4kfw5q)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 14. 3.1 Động lực sequence modeling

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.q5qyp6fbsrsw)

ĐẦU MỤC CẦN VIẾT

3.1 Động lực sequence modeling: Giới hạn của Markov/RNN khi mô hình hóa phụ thuộc chuỗi; động lực causal self-attention của SASRec, dẫn chứng từ paper gốc.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

3.1.1. Tại sao cần mô hình hóa chuỗi tương tác?

- Trong hệ thống gợi ý, thứ tự các hành vi của người dùng rất quan trọng, vì hành vi hiện tại thường có liên quan đến những hành vi trước đó.

- Ví dụ: Người dùng mua máy ảnh → thẻ nhớ → túi đựng máy ảnh. Việc biết người dùng đã mua máy ảnh giúp hệ thống hiểu tại sao họ quan tâm đến các phụ kiện.

- Sequential Recommendation sử dụng lịch sử tương tác theo thứ tự để dự đoán item tiếp theo.

=> Vấn đề đặt ra: Làm thế nào để xác định những item nào trong lịch sử thực sự quan trọng cho dự đoán tiếp theo?

Theo paper SASRec, trước khi Self-Attention được áp dụng, hai hướng phổ biến để giải quyết vấn đề này là Markov Chain (MC) và Recurrent Neural Network (RNN).

3.1.2. Markov Chain (MC) và hạn chế:

Ý tưởng chính:

- Markov Chain dự đoán item tiếp theo dựa vào item gần nhất hoặc một số ít item gần nhất.

- Với Markov Chain bậc một (First-Order MC), mô hình chỉ xem xét item ngay trước đó.

Công thức:

![Hình từ tab 3.1 Động lực sequence modeling](images/t.q5qyp6fbsrsw-18.png)

Ưu điểm:

- Đơn giản, dễ tính toán.

- Hoạt động tốt trên dữ liệu thưa (sparse data), khi mỗi người dùng có ít tương tác.

Hạn chế:

- Chỉ tập trung vào các tương tác gần nhất.

- Có thể bỏ qua các item quan trọng xuất hiện xa hơn trong lịch sử.

- Higher-Order Markov Chain có thể xét thêm nhiều item nhưng làm tăng độ phức tạp.

Ví dụ:

Người dùng mua máy ảnh → áo thun → thẻ nhớ. Nếu chỉ xét item gần nhất là áo thun, Markov Chain bậc một khó khai thác trực tiếp mối liên hệ giữa máy ảnh và thẻ nhớ.

Kết luận: MC hiệu quả với phụ thuộc ngắn hạn nhưng thiếu linh hoạt khi mô hình hóa phụ thuộc dài hạn.

3.1.3. Recurrent Neural Network (RNN) và hạn chế

Ý tưởng chính:

- RNN xử lý các item lần lượt theo thứ tự thời gian.

- Sử dụng Hidden State để lưu trữ và tổng hợp thông tin từ những tương tác trước đó.

- Nhờ đó, RNN có thể học những phụ thuộc dài hơn so với Markov Chain bậc thấp.

- Một mô hình tiêu biểu trong Sequential Recommendation là GRU4Rec.

![Hình từ tab 3.1 Động lực sequence modeling](images/t.q5qyp6fbsrsw-19.png)

Ưu điểm:

- Có thể khai thác lịch sử tương tác dài hơn.

- Không giới hạn số lượng item được xét bằng một bậc Markov cố định.

Hạn chế:

- Khó song song hóa theo thời gian: Phải tính 〔công thức gốc trong Google Docs〕 trước khi tính 〔công thức gốc trong Google Docs〕.

- Khó học phụ thuộc rất xa: Thông tin phải truyền qua nhiều Hidden States.

- Phụ thuộc vào dữ liệu: Theo SASRec, RNN thường phát huy lợi thế tốt hơn khi dữ liệu đủ dày (dense data).

Kết luận: RNN có thể học phụ thuộc dài hạn nhưng phải đánh đổi bằng quá trình tính toán tuần tự và độ phức tạp lớn hơn.

3.1.4. Động lực đề xuất SASRec

Từ những hạn chế của MC và RNN, tác giả đề xuất SASRec (Self-Attentive Sequential Recommendation).

Mục tiêu:

- Khai thác được những phụ thuộc dài hạn như RNN.

- Tập trung vào các item quan trọng như MC.

- Không phải xử lý chuỗi tuần tự bằng Hidden State.

- Sử dụng Self-Attention để tự động xác định mức độ quan trọng của từng item trong lịch sử.

![Hình từ tab 3.1 Động lực sequence modeling](images/t.q5qyp6fbsrsw-20.png)

- Training Action Sequence: Chuỗi item người dùng đã tương tác.

- Embedding Layer: Chuyển từng item thành vector.

- Self-Attention Layer: Xác định những item trước đó có liên quan đến dự đoán.

- Feed-Forward Network: Xử lý tiếp biểu diễn thu được.

- Prediction Layer: Dự đoán item tiếp theo.

Công thức Self-Attention

![Hình từ tab 3.1 Động lực sequence modeling](images/t.q5qyp6fbsrsw-21.png)

Ý nghĩa: Thay vì coi mọi item quá khứ quan trọng như nhau, Self-Attention học trọng số để quyết định cần chú ý nhiều hay ít tới từng item.

Ví dụ:

Với chuỗi 〔công thức gốc trong Google Docs〕, khi dự đoán item sau 〔công thức gốc trong Google Docs〕, mô hình chỉ được sử dụng 〔công thức gốc trong Google Docs〕, không được nhìn thấy 〔công thức gốc trong Google Docs〕.

Cơ chế này bảo đảm việc học phù hợp với bài toán dự đoán tuần tự.

3.1.5. Bằng chứng từ paper gốc

![Hình từ tab 3.1 Động lực sequence modeling](images/t.q5qyp6fbsrsw-22.png)

Nhận xét quan trọng của tác giả:

- Beauty (dữ liệu thưa): Attention có xu hướng tập trung nhiều vào những item gần đây.

- MovieLens-1M (dữ liệu dày hơn): Attention có thể phân bổ tới những item xa hơn trong lịch sử.

- Điều đó cho thấy SASRec có thể tự điều chỉnh phạm vi phụ thuộc tùy theo đặc điểm dữ liệu, thay vì luôn sử dụng một số lượng item quá khứ cố định.

#### 3.1.6. So sánh tổng kết

| Tiêu chí | Markov Chain | RNN | SASRec |
| --- | --- | --- | --- |
| Phụ thuộc ngắn hạn | Tốt | Có | Có |
| Phụ thuộc dài hạn | Hạn chế khi bậc thấp | Có khả năng học | Có khả năng học |
| Cách xử lý lịch sử | Xét vài item gần nhất | Hidden State | Self-Attention |
| Song song hóa theo thời gian | Không cần recurrence | Khó | Thuận lợi hơn |
| Hạn chế chính | Phạm vi phụ thuộc cố định | Tính toán tuần tự | Chi phí Attention tăng theo độ dài chuỗi |

Kết luận mục 3.1:

- Markov Chain hiệu quả với các phụ thuộc ngắn hạn nhưng khó khai thác lịch sử dài.

- RNN mô hình hóa được lịch sử dài hơn nhưng xử lý tuần tự và khó song song hóa.

- SASRec sử dụng Causal Self-Attention để vừa khai thác các tương tác xa, vừa tập trung vào những item quan trọng và hỗ trợ tính toán song song.

---

## 15. 3.2 SASRec — Kiến trúc

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.jo6ojdtn5m6w)

ĐẦU MỤC CẦN VIẾT

3.2 SASRec — Kiến trúc: SASRec: item/position embedding, causal self-attention, FFN, scoring item, BCE + negative sampling, training/inference; kiến trúc, kết quả và ablation.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

SASRec (Self-Attentive Sequential Recommendation) là mô hình sử dụng Self-Attention để học thông tin từ lịch sử tương tác và dự đoán item tiếp theo của người dùng.

- Input: Chuỗi các item người dùng đã tương tác.

- Output: Điểm dự đoán cho các item ứng viên, từ đó chọn Top-K item để gợi ý.

- Ý tưởng chính: Dùng Self-Attention để xác định những item trong quá khứ quan trọng nhất đối với dự đoán tiếp theo.

3.2.1. Kiến trúc tổng quan SASRec

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-23.png)

Kiến trúc SASRec gồm các thành phần chính:

- Embedding Layer: Chuyển Item ID và vị trí của item thành vector.

- Self-Attention Layer: Tính mức độ liên quan giữa các item trong lịch sử.

- Point-Wise Feed-Forward Network (FFN): Biến đổi và học thêm thông tin từ biểu diễn attention.

- Prediction Layer: Tính điểm phù hợp của các item ứng viên để dự đoán item tiếp theo.

- Self-Attention và FFN tạo thành một Self-Attention Block.

- Có thể xếp chồng nhiều block để học các mối quan hệ phức tạp hơn.

- Bản mặc định trong paper dùng 2 Self-Attention Blocks và Single-Head Attention.

#### 3.2.2. Embedding Layer — Biểu diễn item và vị trí

##### a. Item Embedding

- Mỗi item ban đầu chỉ có một ID, chẳng hạn 〔công thức gốc trong Google Docs〕.

- Item ID không trực tiếp biểu diễn được mối quan hệ giữa các item.

- Vì vậy, SASRec sử dụng Item Embedding để chuyển mỗi item thành một vector 〔công thức gốc trong Google Docs〕 chiều.

- Các vector này được học trong quá trình huấn luyện.

Xử lý độ dài chuỗi:

- SASRec sử dụng độ dài tối đa 〔công thức gốc trong Google Docs〕.

- Nếu chuỗi dài hơn 〔công thức gốc trong Google Docs〕: chỉ giữ lại 〔công thức gốc trong Google Docs〕 tương tác gần nhất.

- Nếu chuỗi ngắn hơn 〔công thức gốc trong Google Docs〕: thêm các padding item vào đầu chuỗi.

- Padding item có embedding là vector 0.

##### b. Positional Embedding

Vấn đề:

- Self-Attention thông thường không tự nhận biết thứ tự các item.

- Trong Sequential Recommendation, thứ tự tương tác lại là thông tin quan trọng.

Giải pháp:

- SASRec tạo một vector Positional Embedding cho mỗi vị trí.

- Cộng Item Embedding và Positional Embedding để tạo biểu diễn đầu vào.

- Positional Embedding trong SASRec là các vector được học (learnable).

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-24.png)

Ý nghĩa: Mô hình biết được cả item nào xuất hiện và item đó xuất hiện ở vị trí nào.

#### 3.2.3. Causal Self-Attention

Đây là thành phần quan trọng nhất của SASRec.

##### a. Self-Attention hoạt động như thế nào?

- ##### Mỗi item có thể tổng hợp thông tin từ các item xuất hiện trước nó.

- ##### Không phải tất cả item trong lịch sử đều quan trọng như nhau.

- ##### Attention học trọng số để quyết định mức độ chú ý đến từng item.

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-25.png)

SASRec tạo Q, K, V bằng cách chiếu tuyến tính từ cùng một ma trận embedding:

〔công thức gốc trong Google Docs〕

Sau đó dùng các ma trận này để tính Self-Attention.

##### b. Tại sao cần Causal Mask?

- SASRec dự đoán item tiếp theo nên không được sử dụng thông tin tương lai.

- Khi dự đoán tại vị trí 〔công thức gốc trong Google Docs〕, mô hình chỉ được chú ý đến các vị trí 〔công thức gốc trong Google Docs〕.

- Causal Mask chặn việc chú ý đến các item xuất hiện sau vị trí hiện tại.

Ví dụ với chuỗi 〔công thức gốc trong Google Docs〕:

| Vị trí | Các item được phép Attention |
| --- | --- |
| A | A |
| B | A, B |
| C | A, B, C |
| D | A, B, C, D |

Cách viết Causal Attention bằng ma trận mask:

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-26.png)

Với 〔công thức gốc trong Google Docs〕 nếu 〔công thức gốc trong Google Docs〕, và 〔công thức gốc trong Google Docs〕 nếu 〔công thức gốc trong Google Docs〕.

Lưu ý: Công thức có ma trận 〔công thức gốc trong Google Docs〕 là cách viết tường minh để giải thích Causal Mask. Paper gốc mô tả cơ chế này bằng việc chặn các kết nối từ vị trí hiện tại đến vị trí tương lai.

Kết luận: Causal Self-Attention vừa học được mức độ quan trọng của lịch sử, vừa tránh việc sử dụng thông tin tương lai (information leakage).

#### 3.2.4. Point-Wise Feed-Forward Network (FFN)

Sau Self-Attention, các vector đã tổng hợp thông tin từ lịch sử nhưng cần tiếp tục được biến đổi.

Vai trò của FFN:

- Bổ sung khả năng học quan hệ phi tuyến (non-linearity).

- Học tương tác giữa các chiều của vector biểu diễn.

- Giúp mô hình biểu diễn các mẫu chuyển tiếp item phức tạp hơn.

- Áp dụng cùng một FFN cho từng vị trí trong chuỗi.

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-27.png)

Điểm cần nhớ:

- Self-Attention tổng hợp thông tin giữa các item.

- FFN xử lý thông tin bên trong vector của từng vị trí.

##### Stacking, Residual Connection và Layer Normalization

Một Self-Attention Block gồm Self-Attention và FFN. SASRec có thể xếp chồng nhiều block.

Để giúp huấn luyện ổn định hơn, tác giả bổ sung:

- Residual Connection: Giữ lại và truyền thông tin từ lớp trước.

- Layer Normalization: Ổn định các giá trị đặc trưng.

- Dropout: Giảm nguy cơ overfitting.

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-28.png)

Trong đó 〔công thức gốc trong Google Docs〕 ở nhánh biến đổi đại diện cho Self-Attention hoặc FFN.

3.2.5. Prediction Layer — Tính điểm item

Sau khi đi qua các Self-Attention Blocks, SASRec tạo ra vector 〔công thức gốc trong Google Docs〕, biểu diễn thông tin lịch sử đến vị trí 〔công thức gốc trong Google Docs〕.

Cách dự đoán:

- Lấy biểu diễn lịch sử tại vị trí cần dự đoán.

- Tính tích vô hướng với embedding của từng item ứng viên.

- Item có điểm càng cao được xem là càng phù hợp.

- Sắp xếp các điểm để đưa ra Top-K recommendation.

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-29.png)

Trong đó:

- 〔công thức gốc trong Google Docs〕: Vector biểu diễn lịch sử sau 〔công thức gốc trong Google Docs〕 blocks.

- 〔công thức gốc trong Google Docs〕: Embedding của item ứng viên 〔công thức gốc trong Google Docs〕.

- 〔công thức gốc trong Google Docs〕: Điểm phù hợp của item 〔công thức gốc trong Google Docs〕 sau lịch sử đến thời điểm 〔công thức gốc trong Google Docs〕.

##### Shared Item Embedding

- SASRec mặc định sử dụng cùng một bảng Item Embedding cho đầu vào và Prediction Layer.

- Nhờ đó giảm số lượng tham số cần học.

- Tác giả cho thấy Shared Item Embedding đem lại kết quả tốt hơn so với sử dụng hai bảng embedding riêng.

3.2.6. Training — BCE Loss và Negative Sampling

a. Chuẩn bị dữ liệu huấn luyện

SASRec học dự đoán item tiếp theo tại nhiều vị trí trong cùng một chuỗi.

| Input | Target |
| --- | --- |
| A | B |
| A → B | C |
| A → B → C | D |

- Tại mỗi vị trí, item tiếp theo thực sự xảy ra là Positive Item.

- Mô hình còn lấy mẫu những item chưa được người dùng tương tác làm Negative Items.

- Mục tiêu là tăng điểm của Positive Item và giảm điểm của Negative Item.

b. Binary Cross-Entropy Loss (BCE)

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-30.png)

- 〔công thức gốc trong Google Docs〕: Positive Item tại bước 〔công thức gốc trong Google Docs〕.

- 〔công thức gốc trong Google Docs〕: Negative Item được lấy mẫu.

- 〔công thức gốc trong Google Docs〕: Điểm của Positive Item.

- 〔công thức gốc trong Google Docs〕: Điểm của Negative Item.

- 〔công thức gốc trong Google Docs〕: Hàm Sigmoid, chuyển score thành giá trị trong khoảng 0–1.

Các vị trí padding không được tính vào loss.

Hiểu đơn giản:

- 〔công thức gốc trong Google Docs〕: Phạt mô hình khi chấm điểm item đúng quá thấp.

- 〔công thức gốc trong Google Docs〕: Phạt mô hình khi chấm điểm item không được chọn quá cao.

##### c. Negative Sampling

- Không cần tính loss trên toàn bộ item chưa tương tác.

- Trong thực nghiệm gốc, tác giả lấy ngẫu nhiên 1 negative item cho mỗi bước thời gian trong mỗi epoch.

- Điều này giúp giảm lượng phép tính khi số lượng item lớn.

- Mô hình được tối ưu bằng Adam Optimizer.

Phân biệt: BCE là hàm mất mát; Negative Sampling là cách chọn những item âm để tính loss hiệu quả hơn.

#### 3.2.7. Training và Inference khác nhau thế nào?

| Training | Inference |
| --- | --- |
| Dùng lịch sử trong tập training | Dùng lịch sử đã quan sát của người dùng |
| Dự đoán item tiếp theo tại nhiều vị trí | Dự đoán item kế tiếp sau toàn bộ lịch sử hiện có |
| Sử dụng positive và sampled negative items | Tính điểm các item ứng viên |
| Tính BCE Loss và cập nhật tham số | Không tính loss hoặc cập nhật tham số |
| Mục tiêu: học cách phân biệt item đúng/sai | Mục tiêu: tạo danh sách Top-K |

Luồng Inference:

- Nhận lịch sử tương tác.

- Chuyển thành Item + Positional Embeddings.

- Đưa qua các Self-Attention Blocks.

- Lấy vector biểu diễn tại vị trí cuối.

- Tính score với các item ứng viên.

- Chọn Top-K item có điểm cao nhất.

Lưu ý: SASRec không cần học một User Embedding riêng trong kiến trúc mặc định. Thông tin sở thích của người dùng được tổng hợp từ chính lịch sử tương tác của họ.

#### 3.2.8. Kết quả thực nghiệm của SASRec

##### a. Thiết lập thực nghiệm

Tác giả đánh giá trên 4 bộ dữ liệu:

- Amazon Beauty: Dữ liệu mua sắm thưa.

- Amazon Games: Dữ liệu mua sắm thưa.

- Steam: Dữ liệu tương tác trò chơi.

- MovieLens-1M: Dữ liệu đánh giá phim, có lịch sử tương tác dài và dày hơn.

Metrics: Hit@10 và NDCG@10.

Evaluation Protocol:

- Tương tác cuối cùng của mỗi người dùng dùng để test.

- Tương tác áp cuối dùng để validation.

- Các tương tác còn lại dùng để training.

- Khi test, xếp hạng 1 positive item cùng 100 negative items được lấy mẫu.

##### b. Kết quả chính — Table III

| Dataset | Hit@10 | NDCG@10 |
| --- | --- | --- |
| Beauty | 0.4854 | 0.3219 |
| Games | 0.7410 | 0.5360 |
| Steam | 0.8729 | 0.6306 |
| MovieLens-1M | 0.8245 | 0.5905 |

Nhận xét:

- SASRec đạt kết quả tốt nhất trong các phương pháp được so sánh ở cả bốn dataset theo Hit@10 và NDCG@10.

- Vượt các phương pháp dựa trên Markov Chain như FPMC và TransRec.

- Vượt các phương pháp deep learning như GRU4Rec, GRU4Rec+ và Caser.

- Theo tác giả, trung bình SASRec cải thiện 6.9% Hit Rate và 9.6% NDCG so với baseline mạnh nhất trên mỗi dataset.

Chú ý khi Q&A: Các kết quả trên sử dụng sampled ranking với 101 candidates, không phải full-catalog ranking, nên không nên so trực tiếp với kết quả sử dụng giao thức khác.

c. Hiệu quả huấn luyện — Figure 3

![Hình từ tab 3.2 SASRec — Kiến trúc](images/t.jo6ojdtn5m6w-31.png)

Nhận xét:

- SASRec nhanh hơn khoảng 11 lần so với Caser và 18 lần so với GRU4Rec+ trong phép đo này.

- Trên ML-1M, SASRec đạt mức hiệu quả ổn định sau khoảng 350 giây theo báo cáo của tác giả.

- Khả năng song song hóa Self-Attention trên GPU là một nguyên nhân quan trọng.

#### 3.2.9. Ablation Study — Vai trò từng thành phần

Ablation Study là gì?

- Loại bỏ hoặc thay đổi một thành phần trong mô hình.

- So sánh kết quả với mô hình mặc định.

- Mục tiêu: xác định thành phần đó đóng góp như thế nào.

| Biến thể | Beauty | Games | Steam | ML-1M |
| --- | --- | --- | --- | --- |
| Default (2 blocks) | 0.3142 | 0.5360 | 0.6306 | 0.5905 |
| Remove PE | 0.3183 | 0.5301 | 0.6036 | 0.5772 |
| Unshared Item Embedding | 0.2437 | 0.4266 | 0.4472 | 0.4557 |
| Remove Residual Connections | 0.2591 | 0.4303 | 0.5693 | 0.5535 |
| Remove Dropout | 0.2436 | 0.4375 | 0.5959 | 0.5801 |
| 0 Block | 0.2620 | 0.4745 | 0.5588 | 0.4830 |
| 1 Block | 0.3066 | 0.5408 | 0.6202 | 0.5653 |
| 3 Blocks | 0.3078 | 0.5312 | 0.6275 | 0.5931 |
| Multi-Head (2 heads) | 0.3080 | 0.5311 | 0.6272 | 0.5885 |

Các kết luận quan trọng:

- Remove Positional Embedding: Kết quả giảm trên Games, Steam và ML-1M, nhưng tăng nhẹ trên Beauty. Điều này cho thấy thứ tự item quan trọng hơn trên một số tập dữ liệu, đặc biệt khi lịch sử dài hơn.

- Unshared Item Embedding: Chất lượng giảm mạnh trên cả 4 datasets. Shared Embedding giúp giảm tham số và hạn chế overfitting.

- Remove Residual Connections: Hiệu quả giảm, cho thấy việc giữ lại thông tin từ các lớp trước là hữu ích.

- Remove Dropout: Chất lượng giảm mạnh nhất trên các dataset thưa như Beauty và Games.

- 0 Block: Hiệu quả giảm rõ rệt. Đây là bằng chứng cho thấy các Self-Attention Blocks có đóng góp vào khả năng dự đoán.

- Số lượng blocks: Một block đã hoạt động tương đối tốt, hai block là cấu hình mặc định, còn ba block không luôn tốt hơn.

- Multi-Head Attention: Hai attention heads cho kết quả hơi thấp hơn single-head ở cả bốn datasets trong thí nghiệm này.

Kết luận Ablation: Các thành phần quan trọng của SASRec không chỉ có Self-Attention mà còn gồm Shared Item Embedding, Residual Connections, Dropout và Positional Embedding. Tuy nhiên, vai trò của mỗi thành phần có thể khác nhau tùy đặc điểm dữ liệu.

#### 3.2.10. Ưu điểm và hạn chế của SASRec

Ưu điểm:

- Học được phụ thuộc giữa các item gần và xa trong lịch sử.

- Attention tự điều chỉnh mức độ quan trọng của từng tương tác.

- Có thể huấn luyện song song các vị trí trong chuỗi.

- Kiến trúc không cần explicit user embeddings.

- Đạt kết quả tốt trên cả dữ liệu thưa và dày trong các benchmark của paper.

Hạn chế:

- Self-Attention có độ phức tạp theo độ dài chuỗi khoảng:

〔công thức gốc trong Google Docs〕

- Khi chuỗi quá dài, chi phí tính toán và bộ nhớ attention tăng.

- Mô hình sử dụng item ID embeddings nên chưa khai thác trực tiếp nội dung ngữ nghĩa như văn bản hoặc hình ảnh của item.

- Causal Self-Attention chỉ cho phép mỗi vị trí sử dụng ngữ cảnh phía trước.

- Hiệu quả còn phụ thuộc vào độ dài chuỗi, mức độ sparsity và các hyperparameters.

---

## 16. 3.3 Hạn chế biểu diễn một chiều

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.chirosr3fsqn)

ĐẦU MỤC CẦN VIẾT

3.3 Hạn chế biểu diễn một chiều: Giải thích hạn chế unidirectional representation trong SASRec; làm rõ ngữ cảnh hai chiều khi học và không dùng tương lai thực tế lúc inference.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

1, Hai hạn chế chính của biểu diễn một chiều:

- Giới hạn năng lực biểu diễn của vector ẩn: Do bị ràng buộc bởi mặt nạ nhân quả, mỗi mục trong chuỗi lịch sử chỉ có thể mã hóa ngữ cảnh từ phía bên trái (các mục xuất hiện trước nó) mà không thể tích hợp thông tin từ các mục xuất hiện sau nó trong cùng chuỗi lịch sử. Điều này làm suy giảm độ giàu ngữ nghĩa của biểu diễn ẩn đối với từng mục cũng như toàn bộ sở thích động của người dùng.

- Giả định thứ tự nghiêm ngặt không phù hợp với hành vi thực tế: Các mô hình một chiều vốn được thiết kế cho dữ liệu có trật tự tự nhiên chặt chẽ như ngôn ngữ tự nhiên hoặc chuỗi thời gian. Ngược lại, chuỗi tương tác người dùng trong hệ thống gợi ý thực tế thường không tuân theo một thứ tự cứng nhắc do chịu tác động của nhiều yếu tố khác không quan sát được (chẳng hạn người dùng có thể mua các sản phẩm dựa trên cảm hứng). Khi thứ tự tương tác mang tính linh hoạt, việc chỉ nhìn một chiều từ trái sang phải là chưa đủ để nắm bắt mối liên hệ ngữ cảnh giữa các mục.

2, Ngữ cảnh 2 chiều khi học:

- Để khắc phục hạn chế trên trong quá trình huấn luyện, BERT4Rec thay thế kiến trúc một chiều bằng phương pháp tự chú ý hai chiều sâu (deep bidirectional self-attention), cho phép mỗi vị trí trao đổi thông tin với tất cả các vị trí ở cả bên trái và bên phải trong chuỗi lịch sử. Nếu vẫn giữ mục tiêu huấn luyện truyền thống là dự đoán mục kế tiếp, việc kết hợp ngữ cảnh hai chiều sẽ gây ra hiện tượng rò rỉ thông tin (information leakage) mỗi mục có thể gián tiếp "nhìn thấy" chính mục đích cần dự đoán (vd: [a, b, c, d] và muốn dự đoán e, thì ở các item a, b, c, d có thể nhìn 2 chiều nên có thể thấy trước e), khiến bài toán trở nên tầm thường và mô hình không học được quy luật hữu ích.

- BERT4Rec sử dụng Cloze objective ([mask]): ở mỗi bước huấn luyện, mô hình che ngẫu nhiên một tỷ lệ p các mục trong chuỗi tương tác bằng token đặc biệt [mask], sau đó dự đoán lại ID gốc của các Item bị che dựa đồng thời vào ngữ cảnh bên trái và bên phải xung quanh chúng. Giúp thông tin không bị rò rỉ mà còn tạo ra nhiều mẫu huấn luyện hơn, lên tới tổ hợp chập k của n mẫu huấn luyện (khi che k mục trong chuỗi độ dài n, so với chỉ n mẫu ở mô hình dự đoán tuần tự một chiều.

3,  Không dùng tương lai thực tế lúc inference

- Mục tiêu của bước predict là dự đoán item tiếp theo dựa vào n item trước đó, ở bước này BERT4Rec nối thêm một token [mask] vào vị trí cuối cùng (v1, v2,...v_n, [mask]).

- Ngoài ra, BERT4Rec còn bổ sung các mẫu huấn luyện chỉ che duy nhất mục cuối cùng của chuỗi lịch sử, đóng vai trò như bước tinh chỉnh cho tác vụ suy luận thực tế.

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 17. 3.4 BERT4Rec — Cloze learning

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.k5946wsdnp2s)

ĐẦU MỤC CẦN VIẾT

3.4 BERT4Rec — Cloze learning: BERT4Rec: Cloze/random masking, bidirectional Transformer, masked-item CE, training vs inference, ví dụ masking, bảng kết quả và ablation.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

###### 1, Kiến trúc Bidirectional Transformer

BERT4Rec - kiến trúc mã hóa hai chiều sâu (deep bidirectional self-attention) được xây dựng bằng cách xếp chồng 〔công thức gốc trong Google Docs〕 tầng Transformer Encoder. Khác với SASRec sử dụng mặt nạ nhân quả (causal attention mask) để chặn các liên kết từ phía sau, BERT4Rec cho phép mỗi vị trí trong chuỗi lịch sử trao đổi thông tin song song với tất cả các vị trí ở cả bên trái lẫn bên phải qua mọi tầng

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-32.png)

Kiến trúc mô hình gồm ba thành phần chính:

- Tầng nhúng đầu vào (Embedding Layer): Biểu diễn đầu vào tại vị trí 〔công thức gốc trong Google Docs〕 được tạo bằng tổng vector item embedding và vector nhúng vị trí học được (learnable positional embedding): 〔công thức gốc trong Google Docs〕. Chuỗi có độ dài lớn hơn ngưỡng tối đa N sẽ được cắt chỉ giữ lại N tương tác gần nhất, nếu chuỗi có độ dài bé hơn N thì ta thêm các <padding> vào bên trái cùng.

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-33.png)

- Các tầng Transformer hai chiều (Stacked Transformer Layers): Xếp chồng biểu diễn các item embedding h_i thành ma trận 〔công thức gốc trong Google Docs〕, mỗi tầng TRM gồm hai tầng con là Multi-Head Self-Attention (MH) và Position-wise Feed-Forward Network (PFFN) sử dụng hàm kích hoạt mượt GELU thay cho ReLU nhằm tăng tính phi tuyến. Xung quanh mỗi tầng con đều áp dụng kết nối tắt (Residual Connection), Dropout và chuẩn hóa tầng (Layer Normalization).

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-34.png)

trong đó A^(l-1) là kết quả sau khi đi qua tầng MH.

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-35.png)

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-36.png)

- Tầng đầu ra (Output Layer): Sau 〔công thức gốc trong Google Docs〕 tầng, từ vector ẩn cuối 〔công thức gốc trong Google Docs〕 (h_t là một vector biểu diễn độ tương quan của các item khác với item thứ t)  tại vị trí bị che t, mô hình đi qua tầng chiếu với kích hoạt GELU và tích vô hướng với chuyển vị ma trận nhúng dùng chung 〔công thức gốc trong Google Docs〕 để sinh phân phối xác suất trên toàn bộ tập mục 〔công thức gốc trong Google Docs〕![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-37.png)

###### 2, Cơ chế học Cloze (Random Masking) và Ví dụ minh họa

BERT4Rec áp dụng bài toán Cloze: ở mỗi bước huấn luyện, mô hình che ngẫu nhiên một tỷ lệ 〔công thức gốc trong Google Docs〕 các mục trong chuỗi hành vi 〔công thức gốc trong Google Docs〕 bằng cách thay thế chúng bằng token đặc biệt [mask] sau đó khôi phục ID gốc của các mục bị che dựa hoàn toàn vào ngữ cảnh bên trái và bên phải xung quanh.

- Ví dụ masking lúc huấn luyện: Giả sử chuỗi lịch sử gốc có độ dài 5 là 〔công thức gốc trong Google Docs〕. Sau khi che ngẫu nhiên 2 vị trí, đầu vào đưa vào mô hình trở thành 〔công thức gốc trong Google Docs〕, với nhãn cần dự đoán tương ứng là 〔công thức gốc trong Google Docs〕 và 〔công thức gốc trong Google Docs〕.

- Ưu thế tăng cường mẫu học: Với một chuỗi độ dài 〔công thức gốc trong Google Docs〕, các mô hình dự đoán tuần tự một chiều chỉ tạo ra tối đa 〔công thức gốc trong Google Docs〕 mẫu huấn luyện duy nhất, trong khi cơ chế che ngẫu nhiên 〔công thức gốc trong Google Docs〕 mục của BERT4Rec có thể sinh ra tới tổ hợp chập k của n (k là số token [mask] và n là số item tối đa) mẫu khác nhau qua nhiều epoch, giúp học biểu diễn hai chiều mạnh mẽ hơn.

- Tác động của tỷ lệ che 〔công thức gốc trong Google Docs〕: Giá trị 〔công thức gốc trong Google Docs〕 quá nhỏ (ít token [mask]) không đủ tín hiệu học, còn p quá to (nhiều [mask]) khiến ngữ cảnh còn lại quá ít. Tỷ lệ 〔công thức gốc trong Google Docs〕 tối ưu phụ thuộc chặt chẽ vào độ thưa và dày của tập dữ liệu: các tập chuỗi thưa đạt kết quả tốt nhất với p lớn hơn (Beauty: p = 0.6, Steam: p = 0.4), trong khi các tập chuỗi dài ưu tiên 〔công thức gốc trong Google Docs〕 nhỏ (ML-1m và ML-20m: p = 0.2).

###### Hàm mất mát Masked-item Cross-Entropy

![Hình từ tab 3.4 BERT4Rec — Cloze learning](images/t.k5946wsdnp2s-38.png)

trong đó 〔công thức gốc trong Google Docs〕 là mục thật tương ứng với vị trí bị che 〔công thức gốc trong Google Docs〕, và xác suất 〔công thức gốc trong Google Docs〕 được xác định bởi tầng đầu ra softmax.

###### Sự khác biệt giữa Huấn luyện (Training) và Suy luận (Inference)

Việc dùng mục tiêu Cloze tạo ra sự lệch pha (mismatch) giữa giai đoạn huấn luyện và tác vụ gợi ý tuần tự thực tế: trong khi lúc huấn luyện mô hình dự đoán các mục bị che nằm rải rác trong chuỗi lịch sử nhờ ngữ cảnh hai phía, thì lúc kiểm thử (inference) mô hình phải dự đoán mục tương lai 〔công thức gốc trong Google Docs〕 hoàn toàn chưa xảy ra. BERT4Rec giải quyết sự lệch pha này bằng hai cơ chế kết hợp:

- Lúc suy luận (Inference/Test): Nối thêm duy nhất một token [mask] vào cuối chuỗi lịch sử quan sát được, tạo thành đầu vào $[v_1, v_2, \dots, v_{n_u}, \text{[mask]}]$ (ví dụ minh họa trong Hình 1b của bài báo). Toàn bộ các mục lịch sử $v_1, \dots, v_{n_u}$ vẫn tương tác hai chiều với nhau qua 〔công thức gốc trong Google Docs〕 tầng Transformer để tinh lọc ngữ nghĩa, sau đó mô hình trích vector ẩn tầng cuối 〔công thức gốc trong Google Docs〕 tại đúng vị trí [mask] cuối chuỗi để xếp hạng ứng viên tiếp theo mà tuyệt đối không cần dữ liệu tương lai.

- Điều chỉnh lúc huấn luyện (Training alignment): Song song với các mẫu che ngẫu nhiên, quá trình huấn luyện còn bổ sung các mẫu chỉ che duy nhất mục cuối cùng của chuỗi đầu vào. Cơ chế này hoạt động như bước tinh chỉnh (fine-tuning) giúp phân phối biểu diễn lúc học tương thích sát với bài toán dự đoán mục kế tiếp lúc kiểm thử.

---

## 18. 3.5 SASRec vs BERT4Rec

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.z6y8y08higjh)

ĐẦU MỤC CẦN VIẾT

3.5 SASRec vs BERT4Rec: Bảng SASRec vs BERT4Rec về causal/bidirectional, loss, mục tiêu training, inference, training/inference consistency và evidence công bằng.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

(a) Hai mô hình giống nhau ở đâu.

- Dựa trên khối self-attention của Transformer

- Dùng positional embedding học được

- Dùng chung ma trận embedding item ở tầng đầu vào và tầng đầu ra.

- Đánh giá đều theo giao thức leave-one-out, xếp hạng item đúng giữa 100 item âm.

(b) Khác biệt cốt lõi.

- SASRec:

- BERT4Rec bỏ causal mask, nên mọi item được ngữ cảnh hóa bởi cả hai phía. Cái giá phải trả là không thể dùng mục tiêu dự đoán item kế tiếp vì sẽ bị rò rỉ đáp án. Mô hình chuyển sang mục tiêu Cloze: che ngẫu nhiên tỉ lệ 〔công thức gốc trong Google Docs〕 item rồi khôi phục chúng.

(c) Độ nhất quán giữa training và inference. Đây là điểm đánh đổi quan trọng nhất giữa hai mô hình.

- SASRec nhất quán hoàn toàn. Lúc huấn luyện mô hình dự đoán 〔công thức gốc trong Google Docs〕 từ 〔công thức gốc trong Google Docs〕. Lúc suy luận nó làm đúng việc đó ở vị trí cuối cùng.

- BERT4Rec có độ lệch vốn có. Lúc huấn luyện mô hình “điền chỗ trống ở giữa”, có ngữ cảnh ở cả hai phía. Lúc suy luận nó phải “đoán item tương lai”, với token [mask] nằm ở cuối chuỗi và không có ngữ cảnh phải. Các tác giả thừa nhận độ lệch này và giảm nó bằng cách thêm các mẫu huấn luyện chỉ che item cuối [sun2019bert4rec, §3.6]. Số lượng các mẫu này không được báo cáo chi tiết.

Tóm lại, BERT4Rec đổi một phần tính nhất quán để lấy biểu diễn hai chiều và nhiều mẫu huấn luyện hơn (〔công thức gốc trong Google Docs〕 cách che qua các epoch).

(d) Bằng chứng và mức độ công bằng của so sánh.

Những điểm làm so sánh công bằng:

- Trong bài BERT4Rec, SASRec được chạy lại bằng code gốc của tác giả, dưới cùng giao thức đánh giá (100 mẫu âm theo độ phổ biến). Các siêu tham số chung (〔công thức gốc trong Google Docs〕, ℓ2, dropout) được tinh chỉnh, và kết quả báo cáo ở cấu hình tốt nhất.

- BERT4Rec dùng cùng số tầng 〔công thức gốc trong Google Docs〕 và cùng độ dài tối đa 〔công thức gốc trong Google Docs〕 (200 cho ML, 50 cho Beauty/Steam) như SASRec.

- Bảng 3 có biến thể “BERT4Rec (1 mask)” để tách riêng tác động của tính hai chiều khỏi tác động của việc che nhiều item.

| Tiêu chí | SASRec | BERT4Rec |
| --- | --- | --- |
| Hướng attention | Một chiều (causal): không được học từ các hoạt động trong tương lai | Hai chiều: chú ý 2 chiều tương lai và quá khứ |
| Kiến trúc mặc định | 〔công thức gốc trong Google Docs〕 khối, 1 head | 〔công thức gốc trong Google Docs〕 tầng, 〔công thức gốc trong Google Docs〕 head |
| Mục tiêu training | Dự đoán item kế tiếp ở mọi vị trí | Cloze: che tỉ lệ 〔công thức gốc trong Google Docs〕 item, khôi phục id gốc |
| Hàm mất mát | mọi vị trí đều đóng góp vào loss, dự đoán kém thì phạt nặng, dự đoán tốt phạt nhẹ. | Softmax CE trên toàn bộ V, chỉ tại vị trí [mask] mới đóng góp vào hàm loss |
| Inference | Dùng 〔công thức gốc trong Google Docs〕 tại vị trí cuối, xếp hạng bằng 〔công thức gốc trong Google Docs〕 | Nối [mask] vào cuối chuỗi, dùng 〔công thức gốc trong Google Docs〕 của [mask] |
| Dùng thông tin tương lai lúc inference? | Không | Không ([mask] ở cuối, bên phải trống) |
| Nhất quán training/inference | Cao: sự nhất quán giữa train và test, cùng dự đoán item tiếp theo thông qua các item trước đó | Có độ lệch mismatch: train là đoán [mask] có thể ở giữa, test thì [mask] ở cuối |
| Ưu điểm chính | Đơn giản, huấn luyện hiệu quả, nhất quán | Biểu diễn giàu hơn, không giả định thứ tự cứng nhắc, nhiều mẫu học hơn |

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 19. 04. TIGER và FENRec

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.a9jy8c6xntz5)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 20. 4.1 Hạn chế Item ID

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.u1sgo8ayy10z)

ĐẦU MỤC CẦN VIẾT

4.1 Hạn chế Item ID: Item ID không chứa nghĩa, cold/low-interaction item, hạn chế ANN retrieval; dùng ví dụ hai sản phẩm tương tự nhưng ID khác nhau.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

### 4.1. Hạn chế của các phương pháp dựa trên Item ID

#### 4.1.1. Item ID không chứa thông tin ngữ nghĩa

Item ID là gì?

- Trong các hệ thống gợi ý như SASRec và BERT4Rec, mỗi sản phẩm (item) thường được gán một ID duy nhất.

- Ví dụ:

- Giày thể thao màu cam → ID = 233.

- Giày thể thao màu đỏ → ID = 515.

- Giày thể thao màu cam của hãng khác → ID = 64.

- Các ID này chỉ dùng để phân biệt sản phẩm, bản thân các con số không thể hiện đặc điểm hay ý nghĩa của sản phẩm.

Vấn đề:

- Hai sản phẩm có nội dung rất giống nhau vẫn có thể có ID hoàn toàn khác nhau.

- Ví dụ, ID 233 và ID 64 đều là giày màu cam nhưng các con số không phản ánh sự tương đồng đó.

- Với mô hình dựa trên Item ID, mối quan hệ giữa các sản phẩm phải được học gián tiếp thông qua dữ liệu tương tác.

- Nếu hai sản phẩm chưa có đủ dữ liệu tương tác, mô hình có thể gặp khó khăn khi học được sự tương đồng giữa chúng.

![Hình từ tab 4.1 Hạn chế Item ID](images/t.u1sgo8ayy10z-39.png)

Kết luận: Item ID giúp phân biệt sản phẩm nhưng không trực tiếp chứa thông tin về sự tương đồng ngữ nghĩa giữa các sản phẩm.

#### 4.1.2. Vấn đề Cold-Start và Low-Interaction Items

##### a. Cold-Start Item

Cold-Start là gì?

- Một sản phẩm mới được thêm vào hệ thống.

- Sản phẩm chưa có lịch sử tương tác hoặc xuất hiện rất ít trong dữ liệu huấn luyện.

=> mô hình khó xác định sản phẩm phù hợp với những người dùng nào.

Ví dụ:

- Hệ thống có nhiều tương tác với giày Nike Air Max.

- Một mẫu giày Nike Air Max mới vừa được thêm vào.

- Mặc dù có nhiều đặc điểm tương tự những mẫu cũ, mô hình chỉ dựa vào Item ID không tự biết được điều đó.

- Nếu ID mới chưa xuất hiện trong training, mô hình cũng chưa học được embedding đáng tin cậy cho sản phẩm này.

##### b. Low-Interaction Item

- Là sản phẩm đã có trong hệ thống nhưng chỉ có rất ít lượt tương tác.

- Vì dữ liệu ít, Item Embedding có thể chưa được học tốt.

- Dẫn đến việc mô hình khó đánh giá chính xác mức độ phù hợp của sản phẩm.

Vấn đề chung:

- Item phổ biến có nhiều tương tác → dễ học embedding hơn.

- Item mới hoặc ít phổ biến có ít tương tác → khó học embedding đáng tin cậy.

- Mô hình có thể thiên về các sản phẩm phổ biến, làm giảm cơ hội được gợi ý của những sản phẩm mới.

Hướng giải quyết: Khai thác thông tin nội dung sản phẩm như tên, mô tả, danh mục hoặc thương hiệu, thay vì chỉ dựa vào Item ID.

#### 4.1.3. Hạn chế của Embedding-Based Retrieval và ANN

##### a. Embedding-Based Retrieval hoạt động như thế nào?

Các phương pháp gợi ý truyền thống thường sử dụng vector embedding để tìm các item phù hợp với người dùng.

Quy trình cơ bản:

- Chuyển lịch sử người dùng thành vector biểu diễn 〔công thức gốc trong Google Docs〕.

- Biểu diễn mỗi item bằng một vector 〔công thức gốc trong Google Docs〕.

- Tính điểm tương đồng giữa vector người dùng và vector item.

- Truy xuất những item có điểm cao nhất để đưa vào danh sách gợi ý.

![Hình từ tab 4.1 Hạn chế Item ID](images/t.u1sgo8ayy10z-40.png)

##### b. ANN Retrieval là gì?

ANN (Approximate Nearest Neighbor) là phương pháp tìm nhanh những vector gần với vector truy vấn.

- Khi hệ thống có hàng triệu item, việc so sánh trực tiếp với toàn bộ item có thể tốn nhiều phép tính.

- ANN sử dụng cấu trúc chỉ mục (index) để tìm những item có embedding gần vector truy vấn.

- Do là tìm kiếm xấp xỉ, ANN có thể bỏ sót một số item thuộc Top-K chính xác.

- Đổi lại, ANN thường giúp tăng tốc quá trình retrieval.

##### c. Những hạn chế cần xem xét

1. Phụ thuộc vào chất lượng Item Embedding

- ANN tìm các item dựa trên độ gần giữa các vector.

- Nếu embedding của item chưa được học tốt thì kết quả retrieval cũng có thể không tốt.

- ANN không tự bổ sung thông tin ngữ nghĩa còn thiếu trong embedding.

2. Chi phí lưu trữ và quản lý Index

- Hệ thống cần lưu các vector item và cấu trúc ANN Index.

- Khi số lượng item rất lớn, chi phí bộ nhớ có thể đáng kể.

- Khi catalogue thay đổi, các embedding và index cũng cần được cập nhật hoặc đồng bộ.

3. Retrieval và Recommendation thường được chia thành các bước riêng

- Mô hình học cách biểu diễn người dùng và item.

- Sau đó hệ thống thực hiện tìm kiếm ANN để lấy các ứng viên.

- Chất lượng gợi ý cuối cùng phụ thuộc vào cả chất lượng embedding và quá trình truy xuất.

Lưu ý quan trọng: ANN không phải phương pháp kém hiệu quả. ANN là kỹ thuật truy xuất rất hữu ích ở quy mô lớn. TIGER đề xuất một hướng tiếp cận khác, chứ không chứng minh rằng Generative Retrieval luôn nhanh hơn ANN. Chính tác giả TIGER cũng thừa nhận quá trình suy luận bằng Beam Search có thể tốn nhiều tính toán hơn các mô hình ANN-based.

#### 4.1.4. Tổng hợp những hạn chế

| Vấn đề | Nguyên nhân | Hệ quả |
| --- | --- | --- |
| Item ID không chứa nghĩa | ID chỉ là mã định danh | Khó khai thác trực tiếp sự tương đồng sản phẩm |
| Cold-Start | Item mới chưa có tương tác | Khó học biểu diễn từ hành vi |
| Low-Interaction | Dữ liệu tương tác quá ít | Item Embedding có thể không chính xác |
| ANN Retrieval | Dựa vào vector và chỉ mục tìm kiếm | Phụ thuộc embedding, có chi phí index và sai số xấp xỉ |

#### 4.1.5. Động lực dẫn đến TIGER

Từ những hạn chế trên, paper TIGER đề xuất một hướng tiếp cận mới:

- Thay đổi cách biểu diễn item: Sử dụng Semantic ID được tạo từ nội dung sản phẩm thay vì chỉ sử dụng Atomic Item ID.

- Chia sẻ thông tin giữa các item tương tự: Các sản phẩm có nội dung gần nhau có thể có những token ngữ nghĩa chung.

- Hỗ trợ Cold-Start: Tận dụng ngữ nghĩa sản phẩm để cải thiện khả năng truy xuất item mới hoặc ít tương tác.

- Thay đổi cách Retrieval: Thay vì tìm item bằng ANN trên không gian embedding, mô hình Transformer trực tiếp sinh Semantic ID của item tiếp theo.

Kết luận mục 4.1:

- Item ID không trực tiếp phản ánh ý nghĩa hoặc sự tương đồng giữa các sản phẩm.

- Việc học Item Embedding chỉ từ tương tác gặp khó khăn với item mới và item ít tương tác.

- Embedding-Based Retrieval kết hợp ANN hoạt động hiệu quả nhưng phụ thuộc vào chất lượng biểu diễn và cần quản lý chỉ mục.

- TIGER đưa ra Semantic ID và Generative Retrieval để giải quyết những vấn đề về biểu diễn item, khả năng khái quát hóa và cách truy xuất ứng viê

---

## 21. 4.2 TIGER — Semantic retrieval

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.eiyg0a1z3mkp)

ĐẦU MỤC CẦN VIẾT

4.2 TIGER — Semantic retrieval: TIGER: embedding từ content → RQ-VAE/residual codebooks → semantic IDs → encoder-decoder → autoregressive prediction → beam search; kết quả, ablation, collisions.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

### 4.2. TIGER — Semantic ID và Generative Retrieval

TIGER (Transformer Index for GEnerative Recommenders) là mô hình đề xuất chuyển bài toán gợi ý từ tìm kiếm item bằng vector (Embedding-Based Retrieval) sang sinh trực tiếp mã ngữ nghĩa của item (Generative Retrieval).

- Input: Lịch sử tương tác của người dùng, được chuyển thành chuỗi Semantic ID.

- Output: Semantic ID của item tiếp theo, sau đó ánh xạ về sản phẩm thực tế.

- Ý tưởng chính: Thay vì học một embedding riêng cho từng Item ID và dùng ANN để tìm kiếm, TIGER biểu diễn item bằng các mã ngữ nghĩa và sử dụng Transformer để sinh mã của item cần gợi ý.

#### 4.2.1. Kiến trúc tổng quan của TIGER

TIGER được chia thành 2 giai đoạn chính:

Giai đoạn 1 — Semantic ID Generation

- Lấy thông tin nội dung của từng sản phẩm (Content Features).

- Chuyển nội dung thành vector embedding.

- Sử dụng RQ-VAE để lượng tử hóa embedding.

- Tạo ra Semantic ID cho từng item.

Giai đoạn 2 — Generative Retrieval

- Chuyển lịch sử tương tác của người dùng thành chuỗi Semantic ID.

- Đưa chuỗi vào Transformer Encoder–Decoder.

- Decoder dự đoán từng token của Semantic ID tiếp theo.

- Sử dụng Beam Search để tạo nhiều ứng viên.

- Tra bảng ánh xạ Semantic ID → Item ID để lấy sản phẩm thực tế.

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-41.png)

- Item Content Information: Tên, mô tả, thương hiệu, danh mục của sản phẩm.

- Content Encoder: Chuyển nội dung thành vector.

- Embedding: Biểu diễn số liên tục chứa thông tin ngữ nghĩa.

- Quantization: Chuyển vector thành các mã rời rạc.

- Semantic ID: Kết quả cuối cùng dùng để biểu diễn sản phẩm.

#### 4.2.2. Content Embedding — Biểu diễn sản phẩm từ nội dung

Vấn đề:

- Item ID thông thường không trực tiếp chứa thông tin về nội dung sản phẩm.

- TIGER cần một biểu diễn có thể phản ánh sự tương đồng giữa các sản phẩm.

Giải pháp:

- TIGER sử dụng Sentence-T5, một mô hình mã hóa văn bản đã được huấn luyện trước.

- Thông tin sản phẩm như title, price, brand, category được ghép thành một câu để đưa vào Sentence-T5.

- Sentence-T5 tạo ra một vector embedding 768 chiều cho mỗi sản phẩm.

Ví dụ:

- Item A: "Nike Running Shoes, màu đen".

- Item B: "Adidas Running Shoes, màu đen".

- Item C: "Samsung Smartphone".

Hai item A và B có nội dung gần nhau nên kỳ vọng embedding của chúng gần nhau hơn so với C.

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-42.png)

Lưu ý:

- Sentence-T5 tạo continuous embeddings (vector liên tục).

- Các vector này chưa phải Semantic ID.

- RQ-VAE sẽ chuyển chúng thành các mã rời rạc.

#### 4.2.3. RQ-VAE — Residual Quantization

Đây là thành phần quan trọng nhất trong quá trình tạo Semantic ID của TIGER.

##### a. RQ-VAE dùng để làm gì?

- Chuyển vector embedding liên tục thành một chuỗi các mã rời rạc.

- Giúp item có thể được biểu diễn bằng một số token ngắn gọn.

- Các item có nội dung tương tự có thể chia sẻ một phần Semantic ID.

- Tạo biểu diễn theo nhiều mức độ, từ ngữ nghĩa tổng quát đến chi tiết hơn.

##### b. RQ-VAE gồm những thành phần nào?

- ##### DNN Encoder: Nén content embedding thành latent vector.

- ##### Residual Quantizer: Lần lượt chọn các vector gần nhất từ nhiều codebooks.

- ##### DNN Decoder: Khôi phục embedding ban đầu từ biểu diễn đã lượng tử hóa.

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-43.png)

##### c. RQ-VAE hoạt động như thế nào?

Bước 1 — Encode embedding

- Vector nội dung 〔công thức gốc trong Google Docs〕 được đưa qua DNN Encoder.

- Thu được latent representation:

〔công thức gốc trong Google Docs〕

Bước 2 — Chọn codeword gần nhất

- Ban đầu đặt 〔công thức gốc trong Google Docs〕.

- Codebook đầu tiên chứa nhiều vector có thể lựa chọn.

- Tìm vector gần 〔công thức gốc trong Google Docs〕 nhất.

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-44.png)

Trong đó:

- 〔công thức gốc trong Google Docs〕: Vector cần lượng tử hóa.

- 〔công thức gốc trong Google Docs〕: Vector thứ 〔công thức gốc trong Google Docs〕 của codebook đầu tiên.

- 〔công thức gốc trong Google Docs〕: Chỉ số của vector được chọn.

Bước 3 — Tính phần sai số còn lại (Residual)

Sau khi chọn một vector, tính phần chưa được biểu diễn:

〔công thức gốc trong Google Docs〕

- Đưa 〔công thức gốc trong Google Docs〕 vào codebook thứ hai.

- Chọn vector gần nhất để biểu diễn phần sai số còn lại.

- Tiếp tục lặp lại với codebook thứ ba.

Công thức tổng quát:

〔công thức gốc trong Google Docs〕

Bước 4 — Tạo Semantic ID

Ví dụ trong Figure 3:

- Codebook 1 chọn mã 7.

- Codebook 2 chọn mã 1.

- Codebook 3 chọn mã 4.

Kết quả:

SemanticID = (7,1,4)

Ý nghĩa: Ba mã này cùng biểu diễn sản phẩm. Codebook sau bổ sung thông tin để biểu diễn chính xác hơn phần mà codebook trước chưa thể hiện được.

##### d. Khôi phục embedding và huấn luyện RQ-VAE

Các vector được chọn được cộng lại:

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-45.png)

- 〔công thức gốc trong Google Docs〕: Biểu diễn lượng tử hóa.

- DNN Decoder dùng 〔công thức gốc trong Google Docs〕 để tái tạo embedding ban đầu thành 〔công thức gốc trong Google Docs〕.

- Quá trình huấn luyện cố gắng giảm sai khác giữa 〔công thức gốc trong Google Docs〕 và 〔công thức gốc trong Google Docs〕.

Hàm mất mát RQ-VAE trong Section 3.1: ![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-46.png)

Giải thích ngắn:

- Reconstruction Loss: Giữ thông tin của embedding gốc sau lượng tử hóa.

- Codebook Loss: Giúp các vector trong codebook học phù hợp với dữ liệu.

- Commitment Loss: Khuyến khích encoder tạo biểu diễn gần các codeword.

- sg(Stop-Gradient): Ngăn gradient cập nhật một nhánh nhất định.

- 〔công thức gốc trong Google Docs〕: Trọng số điều chỉnh Commitment Loss; paper sử dụng 〔công thức gốc trong Google Docs〕.

Cấu hình RQ-VAE trong thực nghiệm gốc:

| Thành phần | Giá trị |
| --- | --- |
| Content Embedding | 768 chiều |
| Latent Representation | 32 chiều |
| Số mức Residual Quantization | 3 |
| Codebook Size mỗi mức | 256 |
| Commitment Weight | 0.25 |
| Số Semantic Tokens từ RQ-VAE | 3 |

Tác giả còn sử dụng khởi tạo codebook bằng K-Means nhằm giảm nguy cơ codebook collapse, tức quá nhiều item bị ánh xạ vào chỉ một vài codeword.

#### 4.2.4. Semantic ID — Mã định danh ngữ nghĩa

Sau khi RQ-VAE huấn luyện xong, mỗi item được gán một chuỗi các mã rời rạc.

| Sản phẩm | Atomic Item ID | Semantic ID |
| --- | --- | --- |
| Giày cam, hãng X | 233 | (5, 23, 55) |
| Giày đỏ, hãng Y | 515 | (5, 25, 78) |
| Giày cam, hãng Y | 64 | (5, 25, 55) |

Đặc điểm của Semantic ID:

- Những item có nội dung tương tự có thể chia sẻ các token.

- Các token đầu có xu hướng biểu diễn đặc điểm ngữ nghĩa tổng quát.

- Các token tiếp theo giúp phân biệt những đặc điểm chi tiết hơn.

- Mô hình có thể chia sẻ thông tin học được giữa các item có chung token.

##### Bằng chứng về tính phân cấp của Semantic ID

Figure 4 — Qualitative Study of RQ-VAE Semantic IDs

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-47.png)

- Tác giả trực quan hóa các Semantic IDs trên Amazon Beauty.

- Token đầu tiên có xu hướng phân chia các nhóm sản phẩm lớn, chẳng hạn sản phẩm tóc và sản phẩm trang điểm.

- Token thứ hai tiếp tục phân chia thành những nhóm chi tiết hơn.

- Điều này cho thấy các mã được RQ-VAE học có mang thông tin ngữ nghĩa chứ không đơn thuần là những số ngẫu nhiên.

#### 4.2.5. Semantic ID Collision — Trùng mã ngữ nghĩa

##### a. Collision là gì?

- RQ-VAE chuyển nhiều item thành các chuỗi mã có độ dài cố định.

- Vì các item có thể có nội dung rất giống nhau, hai item khác nhau có thể nhận cùng Semantic ID.

- Khi đó, hệ thống không thể xác định duy nhất sản phẩm cần truy xuất.

Ví dụ trong paper:

Hai sản phẩm được gán cùng mã:

{SID}(A)=(12,24,52)

{SID}(B)=(12,24,52)

Đây là một Semantic ID Collision.

##### b. TIGER giải quyết như thế nào?

Tác giả bổ sung một token thứ tư để phân biệt những item có cùng ba mã ban đầu.

{SID}(A)=(12,24,52,0)

{SID}(B)=(12,24,52,1)

- Ba token đầu được học thông qua RQ-VAE.

- Token thứ tư dùng để phân biệt các item bị trùng mã.

- Nếu không có collision, token thứ tư vẫn được gán giá trị 0.

- Hệ thống dùng lookup table để kiểm tra và bảo đảm mỗi item có một Semantic ID duy nhất.

Điểm quan trọng:

- 3 token đầu: Mang thông tin ngữ nghĩa từ RQ-VAE.

- Token thứ tư: Chủ yếu dùng để định danh duy nhất, không nhất thiết có ý nghĩa ngữ nghĩa.

Vì vậy, Semantic ID có độ dài 4 token trong cấu hình thực nghiệm chính của TIGER.

#### 4.2.6. Transformer Encoder–Decoder

Sau khi tạo Semantic ID cho tất cả item, TIGER sử dụng chúng để huấn luyện mô hình gợi ý.

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-48.png)

##### a. Chuẩn bị Input

- Sắp xếp lịch sử tương tác của người dùng theo thời gian.

- Thay các Atomic Item IDs bằng Semantic IDs tương ứng.

- Trải phẳng các Semantic IDs thành một chuỗi token.

- Bổ sung User ID Token để cá nhân hóa kết quả.

Ví dụ từ Figure 2(b):

Người dùng đã tương tác với:

- Item 233 có Semantic ID (5, 23, 55).

- Item 515 có Semantic ID (5, 25, 78).

Chuỗi đầu vào của Encoder:

〔công thức gốc trong Google Docs〕

Trong đó 〔công thức gốc trong Google Docs〕 là token đại diện cho người dùng.

##### b. Transformer Encoder

- Encoder nhận toàn bộ chuỗi lịch sử.

- Sử dụng Bidirectional Self-Attention để học mối quan hệ giữa các token trong lịch sử đã quan sát.

- Tạo biểu diễn ngữ cảnh tổng hợp (Encoded Context) cho Decoder.

##### c. Transformer Decoder

- Decoder nhận biểu diễn ngữ cảnh từ Encoder.

- Bắt đầu dự đoán từ token đặc biệt <BOS>.

- Sinh từng token của Semantic ID tiếp theo.

- Dừng khi sinh token <EOS>.

Ví dụ Decoder sinh:

{BOS} → 5→ 25→ 55\→{EOS}

Kết quả là Semantic ID (5, 25, 55).

Khác biệt với SASRec:

| SASRec | TIGER |
| --- | --- |
| Self-Attention dựa trên lịch sử | Transformer Encoder–Decoder |
| Tính score cho item ứng viên | Sinh Semantic ID |
| Dùng Item Embedding | Dùng Semantic Token Embedding |
| Ranking dựa trên score | Generative Retrieval |

Cấu hình Transformer trong paper:

- 4 Encoder Layers.

- 4 Decoder Layers.

- 6 Attention Heads mỗi layer.

- Khoảng 13 triệu tham số.

- Có thêm 2.000 User ID Tokens được ánh xạ bằng Hashing Trick.

#### 4.2.7. Autoregressive Prediction — Dự đoán từng token

Autoregressive là gì?

- Mô hình sinh kết quả lần lượt từng token.

- Token tiếp theo phụ thuộc vào những token đã sinh trước đó và ngữ cảnh của người dùng.

- Khác với dự đoán toàn bộ Item ID chỉ bằng một lần tính score.

Công thức phân rã xác suất:

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-49.png)

##### Hàm mất mát huấn luyện

Có thể biểu diễn mục tiêu huấn luyện bằng Negative Log-Likelihood:

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-50.png)

- Mô hình được tối ưu để tăng xác suất sinh đúng chuỗi Semantic ID của item tiếp theo.

- Có thể hiểu đây là Token-Level Cross-Entropy.

#### 4.2.8. Beam Search — Sinh nhiều ứng viên gợi ý

Vấn đề:

- Nếu mỗi bước chỉ chọn token có xác suất cao nhất (Greedy Decoding), mô hình chỉ đi theo một chuỗi duy nhất.

- Quyết định tốt nhất ở một bước chưa chắc tạo ra Semantic ID có xác suất tổng thể cao nhất.

- Hệ thống gợi ý cần nhiều item ứng viên chứ không chỉ một item.

Giải pháp: Beam Search

- Duy trì nhiều chuỗi token có xác suất cao thay vì một chuỗi duy nhất.

- Ở mỗi bước, mở rộng các chuỗi bằng những token tiếp theo có khả năng cao.

- Chỉ giữ lại một số chuỗi tốt nhất theo Beam Width.

- Khi các chuỗi hoàn thành, ánh xạ các Semantic IDs hợp lệ thành các item.

Công thức tính điểm chuỗi (cách biểu diễn tổng quát):

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-51.png)

Ưu điểm:

- Có thể tạo nhiều ứng viên Top-K.

- Không phải truy vấn ANN Index để tìm các embedding gần nhất.

- Tận dụng được cấu trúc token của Semantic ID.

Hạn chế:

- Phải giải mã qua nhiều bước.

- Beam Width càng lớn thì chi phí suy luận thường càng tăng.

- Tác giả thừa nhận TIGER có thể tốn nhiều tính toán hơn ANN-based Retrieval trong giai đoạn inference.

#### 4.2.9. Kết quả thực nghiệm của TIGER

##### a. Thiết lập thực nghiệm

TIGER được đánh giá trên ba tập dữ liệu Amazon Reviews:

- Beauty: Sản phẩm làm đẹp.

- Sports and Outdoors: Đồ thể thao và hoạt động ngoài trời.

- Toys and Games: Đồ chơi và trò chơi.

Các chỉ số đánh giá:

- Recall@5 và Recall@10.

- NDCG@5 và NDCG@10.

Baselines: GRU4Rec, Caser, HGN, SASRec, BERT4Rec, FDSA, S³-Rec và P5.

##### b. Kết quả chính — Table 1

| Dataset | Best Baseline Recall@10 | TIGER Recall@10 | Best Baseline NDCG@10 | TIGER NDCG@10 |
| --- | --- | --- | --- | --- |
| Sports | 0.0385 | 0.0400 | 0.0204 | 0.0225 |
| Beauty | 0.0647 | 0.0648 | 0.0327 | 0.0384 |
| Toys | 0.0700 | 0.0712 | 0.0376 | 0.0432 |

Nhận xét:

- TIGER đạt kết quả cao nhất trên cả ba dataset và các metric được báo cáo.

- Trên Beauty, NDCG@5 của TIGER là 0.0321, cao hơn khoảng 29% so với SASRec (0.0249).

- Trên Toys, TIGER cải thiện NDCG@10 khoảng 15% so với baseline mạnh nhất.

- Điều này cho thấy Semantic ID kết hợp Generative Retrieval có thể mang lại lợi ích so với các phương pháp được so sánh.

Lưu ý: Đây là kết quả của TIGER trong protocol của tác giả, không phải phép so sánh trực tiếp với kết quả từ paper SASRec gốc.

#### 4.2.10. Ablation Study — Thành phần nào thực sự hiệu quả?

##### a. So sánh các phương pháp tạo ID

Tác giả so sánh ba cách biểu diễn:

- Random ID: Gán các mã ngẫu nhiên cho item.

- LSH Semantic ID: Sử dụng Locality Sensitive Hashing để tạo mã.

- RQ-VAE Semantic ID: Sử dụng Residual Quantization học từ Content Embeddings.

Bảng 4.2.1. Ablation về Semantic ID — Table 2 (Beauty)

| Phương pháp | Recall@10 | NDCG@10 |
| --- | --- | --- |
| Random ID | 0.0434 | 0.0250 |
| LSH Semantic ID | 0.0533 | 0.0309 |
| RQ-VAE Semantic ID | 0.0648 | 0.0384 |

Nhận xét:

- RQ-VAE vượt cả LSH và Random ID.

- LSH tốt hơn Random ID nhưng chưa đạt hiệu quả của RQ-VAE.

- Điều này cho thấy cách tạo Semantic ID có ý nghĩa quan trọng, không phải chỉ cần thay Atomic ID bằng bất kỳ chuỗi số nào.

##### b. Thay đổi số Transformer Layers

Kết quả trên Beauty — Table 5:

| Số layers | Recall@5 | NDCG@5 | Recall@10 | NDCG@10 |
| --- | --- | --- | --- | --- |
| 3 | 0.04499 | 0.03062 | 0.06699 | 0.03768 |
| 4 | 0.04540 | 0.03210 | 0.06480 | 0.03840 |
| 5 | 0.04633 | 0.03206 | 0.06596 | 0.03834 |

Nhận xét:

- Tăng số layer có thể cải thiện một số metric.

- Tuy nhiên, kết quả không tăng đồng đều trên tất cả các chỉ số.

- Cấu hình 4 layers được tác giả chọn cho các thí nghiệm chính.

- Không thể kết luận rằng cứ tăng số layer sẽ luôn tốt hơn.

#### 4.2.11. Invalid Semantic IDs — Mã sinh ra không hợp lệ

Đây là vấn đề khác với Semantic ID Collision ở mục 4.2.5.

##### a. Invalid ID là gì?

- Decoder có thể sinh ra một chuỗi token không tương ứng với bất kỳ item thực tế nào.

- Ví dụ, mô hình sinh (5, 30, 99, 0) nhưng bảng tra cứu không chứa mã này.

- Khi đó hệ thống không thể lấy được sản phẩm tương ứng.

##### b. Kết quả từ paper

Figure 6 — Percentage of Invalid IDs

![Hình từ tab 4.2 TIGER — Semantic retrieval](images/t.eiyg0a1z3mkp-52.png)

- Với Top-10, tỷ lệ Invalid IDs trong các thí nghiệm dao động khoảng 0.1%–1.6%.

- Tỷ lệ này có xu hướng tăng khi hệ thống truy xuất nhiều item hơn.

- Dù không chiếm tỷ lệ lớn, Invalid IDs vẫn là một hạn chế thực tế.

Cách xử lý tác giả đề xuất:

- Tăng Beam Size để tạo thêm các ứng viên.

- Loại bỏ các Invalid IDs.

- Chỉ trả về những Semantic IDs khớp với item trong catalogue.

Tác giả cũng thảo luận khả năng Prefix Matching: khi một mã đầy đủ không hợp lệ, có thể tìm item có tiền tố Semantic ID tương tự. Tuy nhiên, đây là hướng mở rộng được đề xuất, không phải kết quả đã chứng minh trong thí nghiệm chính.

##### Phân biệt Collision và Invalid ID

| Vấn đề | Semantic ID Collision | Invalid Semantic ID |
| --- | --- | --- |
| Nguyên nhân | Nhiều item nhận cùng mã | Decoder sinh mã không tồn tại |
| Xảy ra khi nào? | Giai đoạn tạo Semantic ID | Giai đoạn Generative Retrieval |
| Cách xử lý | Thêm token phân biệt thứ tư | Lọc mã không hợp lệ, tăng Beam Size |
| Mục tiêu | Mỗi item có mã duy nhất | Chỉ trả về item tồn tại |

#### 4.2.12. Ưu điểm và hạn chế của TIGER

Ưu điểm:

- Semantic IDs chứa thông tin ngữ nghĩa học được từ nội dung sản phẩm.

- Những item tương tự có thể chia sẻ token, giúp mô hình chia sẻ kiến thức.

- Cải thiện khả năng truy xuất item mới hoặc ít tương tác trong các thiết lập được đánh giá.

- Không yêu cầu ANN Index cho quá trình truy xuất chính.

- Có thể tạo nhiều ứng viên bằng Generative Retrieval.

- Hỗ trợ điều chỉnh mức độ đa dạng của gợi ý bằng Temperature Sampling.

Hạn chế:

- Cần thêm bước huấn luyện RQ-VAE trước khi huấn luyện mô hình gợi ý.

- Việc tạo Semantic ID phụ thuộc vào chất lượng Content Embeddings.

- Có thể xảy ra Semantic ID Collision.

- Decoder có thể sinh Invalid Semantic IDs.

- Beam Search làm tăng chi phí suy luận.

- Semantic ID càng dài thì chuỗi input càng dài, khiến Transformer tốn nhiều tính toán hơn.

#### 4.2.13. Tổng kết mục 4.2

- TIGER chuyển bài toán gợi ý thành bài toán sinh Semantic ID.

- Sentence-T5 tạo Content Embeddings từ thông tin sản phẩm.

- RQ-VAE sử dụng nhiều Residual Codebooks để chuyển embedding thành Semantic IDs.

- Token bổ sung giúp xử lý Collision và bảo đảm item có ID duy nhất.

- Transformer Encoder học lịch sử tương tác; Decoder sinh Semantic ID tiếp theo theo cơ chế Autoregressive.

- Beam Search tạo các ứng viên và lookup table chuyển chúng về item thực tế.

- Thực nghiệm cho thấy RQ-VAE Semantic IDs hoạt động tốt hơn Random IDs và LSH Semantic IDs.

- TIGER cải thiện Recall/NDCG trong các benchmark của paper nhưng phải đánh đổi bằng chi phí sinh token và xử lý Invalid IDs.

---

## 22. 4.3 Data sparsity & labels

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.q90808jyc0dn)

4.3

### 4.3. Data Sparsity & Labels / Dữ liệu thưa và tín hiệu nhãn trong Sequential Recommendation

#### 4.3.1. Data Sparsity trong Sequential Recommendation

Data Sparsity là một trong những vấn đề quan trọng của Sequential Recommendation. Trong thực tế, người dùng thường chỉ tương tác với một tập nhỏ các sản phẩm so với tổng số Item có trong hệ thống. Điều này khiến lịch sử tương tác thu thập được từ mỗi người dùng bị hạn chế.

Mặc dù Sequential Recommendation có khả năng khai thác thứ tự tương tác và sự thay đổi hành vi người dùng theo thời gian (Temporal Dynamics), lượng dữ liệu quan sát được vẫn chưa đủ để phản ánh đầy đủ sở thích của người dùng.

Data Sparsity gây ra một số khó khăn:

•  Mô hình có ít thông tin tương tác để học các đặc trưng và sở thích của người dùng.

•  Khó nhận biết những mẫu hành vi chi tiết và sự thay đổi sở thích theo thời gian.

•  Việc học biểu diễn người dùng có thể bị hạn chế, từ đó ảnh hưởng đến độ chính xác và mức độ phù hợp của các đề xuất.

Để giải quyết vấn đề này, nhiều nghiên cứu đã sử dụng Contrastive Learning nhằm bổ sung Self-supervised Signals, giúp mô hình khai thác tốt hơn cấu trúc và thông tin có sẵn trong dữ liệu tương tác.

Tuy nhiên, theo phân tích của tác giả FENRec, các phương pháp trước đây vẫn còn hai hạn chế chính: chỉ sử dụng nhãn nhị phân cho Item tiếp theo và phụ thuộc vào Random Sampling để lựa chọn Negative Samples.

#### 4.3.2. Hạn chế của Hard Next-item Targets và Binary Labels

Trong Sequential Recommendation, chuỗi tương tác của người dùng thường được chia thành nhiều Subsequence để tạo ra các mẫu huấn luyện.

DS(Sᵘ) = {[v₁ᵘ, v₂ᵘ, …, vₜᵘ] | 1 ≤ t ≤ |Sᵘ|}

Với mỗi Subsequence, Item xuất hiện ngay sau nó được chọn làm Target Item để mô hình dự đoán.

Các phương pháp truyền thống thường sử dụng One-hot Label (Binary Label), trong đó:

•  Target Item nhận nhãn 1.

•  Các Item còn lại nhận nhãn 0.

Cách biểu diễn này chỉ cung cấp một tín hiệu giám sát tập trung vào duy nhất Item tiếp theo. Vì vậy, những tương tác khác xuất hiện sau Target Item chưa được tận dụng đầy đủ, mặc dù chúng có thể cung cấp thêm thông tin về sở thích và hành vi tiếp theo của người dùng.

Vấn đề này có thể được giải thích qua hai điểm:

•  Hard Next-item Target: Mô hình chỉ tập trung vào một Item mục tiêu được quan sát ngay sau Subsequence, trong khi các tương tác tiếp theo không được thể hiện trong nhãn huấn luyện ban đầu.

•  Binary Labels: Các Item chỉ được phân thành hai trạng thái 0 và 1, không phản ánh được các mức độ liên quan khác nhau giữa những Item mà người dùng có thể quan tâm.

Do đó, cách gán nhãn One-hot có thể làm mất đi những thông tin về Finer-grained User Preferences (sở thích người dùng ở mức độ chi tiết hơn).

![Hình từ tab 4.3 Data sparsity & labels](images/t.q90808jyc0dn-53.png)

Figure 1: Minh họa sự khác biệt giữa Binary Labels và Time-Dependent Soft Labeling

Hình 1 trong bài báo so sánh cách biểu diễn nhãn nhị phân của các phương pháp trước đây với phương pháp Time-Dependent Soft Labeling do FENRec đề xuất. Tác giả chỉ ra rằng hai chuỗi tương tác có thể nhận cùng một Binary Label,

trong khi những hành vi xuất hiện tiếp theo có thể cung cấp thêm thông tin để phân biệt sở thích của người dùng.

#### 4.3.3. Hạn chế của Random Negative Sampling trong Contrastive Learning

Bên cạnh vấn đề Binary Labels, các phương pháp Contrastive Learning trước đây còn sử dụng Random Sampling để lựa chọn Negative Samples.

Trong Contrastive Learning, quá trình huấn luyện thường bao gồm ba thành phần:

•  Anchor: Mẫu biểu diễn được sử dụng làm đối tượng tham chiếu.

•  Positive View: Biểu diễn có liên quan đến Anchor, thường được tạo ra thông qua Data Augmentation.

•  Negative Views: Các biểu diễn khác được xem là mẫu âm đối với Anchor đang xét.

Các Negative Samples thường được lấy từ những mẫu khác trong cùng Batch. Tuy nhiên, việc lựa chọn ngẫu nhiên không đảm bảo rằng các mẫu âm được chọn có đủ độ khó để tạo ra thử thách cho mô hình.

Khi quá trình huấn luyện diễn ra lâu hơn, mô hình dần học được cách phân biệt những Negative Samples thông thường. Khi đó, các mẫu âm có thể trở nên quá dễ phân biệt với Anchor, khiến tín hiệu học tương phản từ chúng giảm đi.

Điều này làm hạn chế khả năng học các đặc trưng phân biệt (Discriminative Features), đặc biệt khi cần phân biệt những biểu diễn có đặc điểm tương đồng.

Figure 2: Phân bố Similarity giữa Anchor và các mẫu tại những Epoch khác nhau

Theo Figure 2 trong bài báo, tác giả khảo sát phân bố độ tương đồng giữa Anchor và các mẫu trên tập dữ liệu Beauty tại Epoch 5, 25 và 50.

Kết quả cho thấy:

•  Negative Samples thông thường có xu hướng giảm độ tương đồng với Anchor khi quá trình huấn luyện tiếp tục.

•  Ngược lại, Enduring Hard Negatives được đề xuất trong FENRec duy trì độ tương đồng cao hơn với Anchor.

•  Điều này giúp mô hình tiếp tục gặp những mẫu âm có tính thử thách trong quá trình huấn luyện.

Như vậy, Random Negative Sampling có thể chưa cung cấp đủ các mẫu âm khó, đặc biệt ở những giai đoạn huấn luyện sau.

![Hình từ tab 4.3 Data sparsity & labels](images/t.q90808jyc0dn-54.png)

#### 4.3.4. Subsequent Interactions trong Training và Information Leakage khi Inference

Một điểm quan trọng trong phương pháp FENRec là việc sử dụng các Subsequent Interactions (những tương tác xảy ra sau Subsequence đang xét) để tạo thêm tín hiệu huấn luyện.

Tuy nhiên, cần phân biệt rõ giữa tương tác xuất hiện sau trong chuỗi dữ liệu huấn luyện và những sự kiện thực sự chưa xảy ra tại thời điểm Inference.

1. Subsequent Interactions trong Training

Trong quá trình Training, mô hình có thể truy ngược các Subsequence trước đó để xác định những Item xuất hiện tiếp theo trong chuỗi tương tác đã được ghi nhận.

Ví dụ, giả sử chuỗi tương tác thuộc phần dữ liệu Training là:

Sᵘ = [A, B, C, D, E, F]

Subsequence đang xét:

Sᵘₛ = [A, B, C]

Các tương tác xuất hiện tiếp theo là:

[D,E,F]

Trong đó:

•  D là Item tiếp theo.

•  E là Item thứ hai tiếp theo.

•  F là Item thứ ba tiếp theo.

Các tương tác này đã tồn tại trong lịch sử dữ liệu được ghi nhận, nhưng được xem là tương tác tương lai nếu xét từ vị trí của Subsequence [A,B,C].

FENRec tận dụng thông tin này để xây dựng Time-Dependent Soft Labels, giúp mô hình học thêm các mẫu hành vi và sở thích của người dùng.

Vì vậy, Future Interactions trong FENRec là tương lai xét theo vị trí của Subsequence, chứ không phải dữ liệu chưa được ghi nhận trong thực tế.

2. Information Leakage khi Inference

Ngược lại, tại thời điểm Inference, hệ thống chỉ có thể sử dụng những tương tác đã quan sát được của người dùng tại thời điểm đưa ra dự đoán.

Ví dụ, nếu tại thời điểm dự đoán hệ thống chỉ quan sát được:

S_input = [A, B, C]

thì mô hình phải dự đoán Item tiếp theo dựa trên chuỗi này.

Các Item D, E, F chưa được cung cấp cho mô hình và không thể được sử dụng để tạo Soft Labels trong quá trình Inference.

Information Leakage xảy ra nếu mô hình vô tình sử dụng thông tin từ những tương tác chưa được phép quan sát, chẳng hạn như đưa các Item thuộc Validation hoặc Test vào quá trình xây dựng nhãn huấn luyện hoặc làm đầu vào dự đoán.

Để tránh hiện tượng này, cần đảm bảo:

•  Phân chia dữ liệu Training, Validation và Test theo thứ tự thời gian trước khi xây dựng các mẫu huấn luyện.

•  Khi tạo Subsequences và Time-Dependent Soft Labels cho Training, chỉ sử dụng những tương tác thuộc phạm vi dữ liệu Training.

•  Tại Inference, chỉ sử dụng lịch sử tương tác đã quan sát được trước thời điểm dự đoán.

•  Những tương tác thuộc Validation hoặc Test chỉ được sử dụng làm dữ liệu đánh giá theo thiết lập thực nghiệm, không được đưa ngược vào tín hiệu huấn luyện.

3. Sự khác biệt giữa hai trường hợp

| Tiêu chí | Training | Inference |
| --- | --- | --- |
| Dữ liệu sử dụng | Chuỗi tương tác thuộc phần Training | Lịch sử tương tác đã quan sát |
| Subsequent Interactions | Có thể được sử dụng làm tín hiệu huấn luyện | Không được sử dụng nếu chưa được quan sát |
| Soft Labels | Được xây dựng từ các tương tác tiếp theo trong dữ liệu Training | Không cần xây dựng lại |
| Mục tiêu | Học biểu diễn và tối ưu các hàm Loss | Dự đoán Item tiếp theo |
| Rủi ro | Leakage nếu sử dụng sự kiện ngoài phạm vi Training | Leakage nếu sử dụng thông tin tương lai chưa được quan sát |

#### 4.3.4. Tổng kết vấn đề và khoảng trống nghiên cứu

Từ những phân tích trên, có thể thấy các phương pháp Sequential Recommendation kết hợp Contrastive Learning trước đây vẫn còn những hạn chế:

•  Data Sparsity khiến lượng thông tin tương tác quan sát được từ người dùng bị hạn chế.

•  One-hot Labels chỉ tập trung vào Item tiếp theo, chưa tận dụng đầy đủ những Subsequent Interactions.

•  Random Negative Sampling có thể tạo ra những Negative Samples quá dễ phân biệt trong các giai đoạn huấn luyện sau.

Để giải quyết những hạn chế này, FENRec đề xuất kết hợp hai thành phần chính:

•  Time-Dependent Soft Labeling: Tận dụng các tương tác tiếp theo trong chuỗi dữ liệu huấn luyện để xây dựng nhãn mềm, bổ sung thông tin về sở thích người dùng.

•  Enduring Hard Negatives Incorporation: Tạo và tích hợp các mẫu âm khó bền vững nhằm duy trì tính thử thách trong Contrastive Learning.

---

## 23. 4.4 FENRec — Framework & loss

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.ru0szrhuy3op)

4.4

4.4 FENRec-Framework and Loss

FENRec

- FENRec (Future data utilization with Enduring Negatives for contrastive learning in sequential Recommendation): Là một phương pháp nhằm cải thiện Contrastive Learning trong hệ thống Sequential Recommendation, đặc biệt hướng đến giải quyết vấn đề Data Sparsity. FENRec kết hợp việc tận dụng các tương tác tiếp theo thông qua Time-Dependent Soft Labeling và tạo các mẫu âm khó bền vững (Enduring Hard Negatives) trong Contrastive Learning.

- FENRec đưa ra hai hướng tiếp cận chính để cải thiện:

Ý tưởng 1: Tận dụng Future Data

Thay vì chỉ sử dụng Item xuất hiện ngay sau mỗi Subsequence làm Target Item như các phương pháp thông thường, FENRec khai thác thêm các tương tác xuất hiện tiếp theo trong chuỗi lịch sử của người dùng.

Cụ thể, mô hình sử dụng tối đa ba Item tiếp theo, bao gồm Target Item và hai Item xuất hiện sau đó. Các Item này được gán trọng số khác nhau dựa trên vị trí tương tác: Item càng gần thời điểm dự đoán thì có trọng số càng cao.

Thông qua Time-Dependent Soft Labeling, mô hình có thể khai thác thêm thông tin về sở thích và hành vi người dùng ở mức độ chi tiết hơn.

Ý tưởng 2: Tạo Hard Negatives

FENRec cải thiện cách sử dụng Negative Samples trong Contrastive Learning bằng cách kết hợp Anchor với các Negative Samples để tạo ra Enduring Hard Negatives.

Các mẫu âm khó này có độ tương đồng cao hơn với Anchor so với Negative Samples ban đầu, qua đó duy trì tính thử thách trong quá trình huấn luyện và giúp mô hình học cách phân biệt những biểu diễn có đặc điểm tương tự nhau.

Ngoài ra, FENRec còn sử dụng cơ chế Hard Negative Upweighting để tăng trọng số cho các mẫu âm khó trong Contrastive Loss.

Kết quả thực nghiệm:

Tác giả tiến hành đánh giá FENRec trên bốn bộ dữ liệu chuẩn gồm Amazon Sports, Amazon Beauty, Amazon Toys và Yelp. Kết quả cho thấy FENRec đạt hiệu năng tốt nhất trong số các phương pháp được so sánh trên các chỉ số đánh giá.

Theo Abstract của bài báo, FENRec đạt mức cải thiện trung bình 6,16% trên tất cả các chỉ số. Trong phần thực nghiệm, tác giả báo cáo mức cải thiện trung bình 6,34% đối với HIT và 5,99% đối với NDCG so với kết quả tốt thứ hai.

4.4.1. Tổng quan Framework của FENRec

Tổng quan Framework FENRec

Về tổng thể, FENRec hoạt động thông qua việc kết hợp hai thành phần chính vào quá trình huấn luyện Sequential Recommendation.

Đầu tiên, chuỗi tương tác của người dùng được chia thành nhiều Subsequence và đưa qua Sequence Encoder để tạo ra các vector biểu diễn tương ứng.

Sau đó, mô hình triển khai hai hướng xử lý song song:

- Time-Dependent Soft Labeling: Khai thác các tương tác xuất hiện tiếp theo của mỗi Subsequence để xây dựng Soft Labels, từ đó tính Recommendation Loss (L′rec).

- Enduring Hard Negatives Incorporation: Sử dụng các vector biểu diễn để tạo ra những mẫu âm khó bền vững, sau đó tích hợp chúng vào Contrastive Learning để tính Contrastive Loss (L′cl).

Cuối cùng, FENRec sử dụng Multi-Task Learning để kết hợp Recommendation Loss và Contrastive Loss thành hàm mất mát tổng thể, giúp mô hình đồng thời tối ưu khả năng dự đoán Item tiếp theo và khả năng học các biểu diễn có tính phân biệt.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-55.png)

Figure 3: The framework of our method, FENRec, the user sequences will first be split into subsequences and encoded into representations, while soft labels are generated based on the subsequences. Next, the enduring hard negatives are produced and incorporated into contrastive learning framework. Finally, L′rec and L′cl are calculated.

4.1.2. Time-Dependent Soft Labeling

- Các phương pháp trước đây chủ yếu sử dụng Binary Label (nhãn nhị phân) và tập trung dự đoán duy nhất Item xuất hiện ngay sau Subsequence.

- FENRec mở rộng mục tiêu bằng cách khai thác tối đa ba Item tiếp theo của mỗi Subsequence, bao gồm Target Item và hai Item xuất hiện sau Target Item.

- Các Item không được gán trọng số giống nhau.

- Item càng gần vị trí dự đoán thì được gán trọng số càng cao.

Ví dụ:

Chuỗi lịch sử:

Sᵘ = [A, B, C, D, E, F]

Subsequence:

Sᵘˢ = [A, B, C]

Các Item tiếp theo được sử dụng:

[D, E, F]

Trong đó:

- D: Item xuất hiện ngay sau Subsequence, đồng thời là Target Item.

- E: Item xuất hiện thứ hai sau Subsequence.

- F: Item xuất hiện thứ ba sau Subsequence.

Ta có:

[p(D) > p(E) > p(F)]

Điều này thể hiện Item càng gần vị trí dự đoán thì được gán trọng số càng cao.

3. Công thức (6): Xây dựng Soft Label

FENRec xây dựng nhãn mềm dựa trên những Item xuất hiện tiếp theo trong chuỗi tương tác:

yᵢᵘˢˢ = { p(i),  vᵢ ∈ {vᵘ_|Sᵘˢ|+1, …, vᵘ_min(|Sᵘˢ|+3, |Sᵘ|+1)};  0, otherwise }

Trong đó:

- (yᵢᵘˢˢ): Giá trị Soft Label của Item i.

- (p(i)): Trọng số của Item dựa trên vị trí trong chuỗi tương tác.

- (|Sᵘˢ|): Độ dài Subsequence đang xét.

- (|Sᵘ|): Độ dài chuỗi tương tác gốc.

- Nếu Item thuộc nhóm tương tác tiếp theo được lựa chọn thì nhận trọng số (p(i)).

- Những Item còn lại nhận giá trị 0.

4. Công thức (7): Tính trọng số p(i)

Để xác định mức độ quan trọng của từng Item, FENRec sử dụng công thức:

p(i) = γ^[pos(vᵢ) − (|Sᵘˢ| + 1)] / Σⱼ₌|Sᵘˢ|₊₁ ^ min(|Sᵘˢ|+3, |Sᵘ|+1) γ^[j − (|Sᵘˢ| + 1)]

Trong đó:

- (pos(vᵢ)): Vị trí của Item (vᵢ) trong chuỗi tương tác người dùng.

- (γ): Smoothing Hyperparameter (siêu tham số làm mượt), điều khiển cách phân phối trọng số Soft Label.

- Phần tử số: Xác định trọng số ban đầu của Item dựa trên vị trí.

- Phần mẫu số: Chuẩn hóa tổng trọng số của các Item được lựa chọn.

Ý nghĩa của Gamma:

- Gamma nhỏ: Phân phối trọng số tập trung hơn vào Item gần nhất, thể hiện mức độ tự tin cao hơn vào sản phẩm tiếp theo.

- Gamma lớn: Phân phối trọng số đồng đều hơn giữa các Item, thể hiện mức độ không chắc chắn lớn hơn.

Ví dụ với Gamma = 0.5:

Các trọng số ban đầu:

[1, 0.5, 0.25]

Tổng trọng số:

[1 + 0.5 + 0.25 = 1.75]

Soft Label sau khi chuẩn hóa:

[0.5714, 0.2857, 0.1429]

Như vậy:

- D nhận trọng số 0.5714.

- E nhận trọng số 0.2857.

- F nhận trọng số 0.1429.

Tổng các trọng số bằng 1.

5. Công thức (8): Thay thế One-hot Label bằng Soft Label

Trong Sequential Recommendation thông thường, hàm Cross-Entropy Loss được tính dựa trên One-hot Label:

L_rec = − Σⱼ₌₁ᴺ yⱼᵘˢ log ŷⱼᵘˢ

Trong đó, Target Item nhận nhãn 1, còn các Item còn lại nhận nhãn 0.

FENRec thay thế One-hot Label ban đầu bằng Time-Dependent Soft Label:

L′_rec = − Σᵢ₌₁ᴺ yᵢᵘˢ′ log ŷᵢᵘˢ

Trong đó:

- (L′rec): Recommendation Loss mới.

- (yᵢᵘˢ′): Nhãn mềm được tạo từ các tương tác tiếp theo.

- (ŷᵢᵘˢ): Xác suất mô hình dự đoán Item i là mục tiếp theo.

Điểm khác biệt:

- SR thông thường: Chỉ sử dụng một Item mục tiêu có nhãn 1, các Item còn lại nhận nhãn 0.

- FENRec: Sử dụng nhiều Item tiếp theo với trọng số khác nhau.

- Item càng gần vị trí dự đoán có trọng số càng cao, Item càng xa có trọng số càng thấp.

Mục đích: Tận dụng thêm thông tin từ các tương tác tiếp theo đã có trong chuỗi lịch sử, giúp mô hình học được các mẫu hành vi và sở thích người dùng ở mức độ chi tiết hơn thay vì chỉ tập trung vào một Item mục tiêu duy nhất.

4.1.3. Enduring Hard Negatives Incorporation / Tích hợp mẫu âm khó bền vững

1. Vấn đề cần giải quyết

- Các phương pháp Contrastive Learning trước đây thường sử dụng Negative Samples được lấy từ những mẫu khác trong cùng Batch.

- Tuy nhiên, trong quá trình huấn luyện, mô hình dần học được cách phân biệt các Negative Samples thông thường, khiến chúng trở nên quá dễ và không còn cung cấp đủ thử thách cho việc học các đặc trưng phân biệt.

- Theo Figure 2, độ tương đồng (Similarity) giữa các Negative Samples thông thường và Anchor có xu hướng giảm qua các Epoch.

- Để giải quyết vấn đề này, tác giả đề xuất Enduring Hard Negatives Incorporation nhằm tạo và tích hợp các mẫu âm khó bền vững, giúp mô hình tiếp tục học từ những mẫu có độ tương đồng cao với Anchor.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-56.png)

Figure 2: The distribution of similarity between samples and the anchor sample from a random sample batch at epoch 5, 25, and 50 on the Beauty dataset. Our enduring hard negatives are incorporated following a 20-epoch warm-up period. Similarity is calculated using the inner product.

Hard Negative

- Hard Negative là những biểu diễn người dùng có độ tương đồng cao với Anchor nhưng không phải là phiên bản được tăng cường (Augmented View) của chính Anchor.

- Đây là những mẫu âm dễ gây nhầm lẫn với Anchor, khiến mô hình phải học những đặc trưng phân biệt chi tiết hơn.

2. Tạo Enduring Hard Negatives

FENRec tạo Enduring Hard Negatives bằng cách kết hợp Anchor với các Negative Samples ban đầu. Quá trình gồm hai bước chính:

Bước 1: L2 Normalization

Trước tiên, mô hình chuẩn hóa các vector biểu diễn người dùng về độ dài 1 bằng chuẩn L2.

Công thức (9):

h̃ᵤ = hᵤ / ‖hᵤ‖₂

- Chuẩn hóa vector biểu diễn người dùng về độ dài 1.

- Giúp Anchor và Negative đóng góp cân bằng hơn khi trộn.

Ý nghĩa:

- Đưa các vector biểu diễn về cùng độ dài 1.

- Giúp Anchor và Negative Sample đóng góp cân bằng hơn về hướng khi thực hiện phép trộn.

- Giảm ảnh hưởng của sự khác biệt về độ lớn vector trong quá trình kết hợp.

Bước 2: Mixing Anchor và Negative

Sau khi chuẩn hóa, FENRec kết hợp vector Anchor với từng Negative Sample theo một tỷ lệ nhất định để tạo ra Enduring Hard Negatives.

Công thức (10):

h̃ᵢ,ₙ = [(λh̃ᵢ + (1 − λ)ñ) / ‖λh̃ᵢ + (1 − λ)ñ‖₂] · ‖n‖₂

Trong đó:

- (hᵢ): Vector biểu diễn Anchor.

- (n): Vector biểu diễn Negative Sample.

- (λ): Siêu tham số điều chỉnh tỷ lệ đóng góp của Anchor.

- (1 − λ): Tỷ lệ đóng góp của Negative.

- (hᵢ,ₙ): Enduring Hard Negative được tạo ra.

Ý nghĩa:

- Trước tiên chuẩn hóa Anchor và Negative.

- Trộn hai vector theo tỷ lệ Lambda.

- Chuẩn hóa lại vector sau khi trộn.

- Nhân với chuẩn ban đầu của Negative để khôi phục độ lớn vector.

Mục đích: Tạo ra các mẫu âm mới có độ tương đồng cao hơn với Anchor nhưng vẫn giữ phân bố độ lớn phù hợp với các biểu diễn người dùng thực tế.

3. Đưa Enduring Hard Negatives vào Contrastive Loss

Sau khi tạo được Enduring Hard Negatives, FENRec đưa chúng vào hàm Contrastive Loss để tăng cường khả năng phân biệt các biểu diễn tương tự.

Công thức (11):

− log [ e^(hᵢᵀhᵢ⁺/τ₁) / (C + μ Σₙ∈Hᵢ e^(hᵢᵀ SG(hᵢ,ₙ)/τ₁)) ]

Công thức (12):

C = e^(hᵢᵀhᵢ⁺/τ₁) + Σₙ∈Nᵢ e^(hᵢᵀn/τ₁)

Trong đó:

- C: Gồm điểm số của Positive View và các Negative Samples ban đầu.

- (μ): Siêu tham số điều chỉnh mức đóng góp của Enduring Hard Negatives.

- SG: Stop Gradient, ngăn gradient lan truyền ngược qua các mẫu âm khó được tạo ra.

- (τ₁): Temperature Parameter.

- (hᵢ,ₙ): Enduring Hard Negative.

Ý nghĩa:

- Thành phần (C) giữ lại điểm số của Positive View và các Negative Samples ban đầu.

- Thành phần có hệ số (μ) bổ sung các Enduring Hard Negatives vào mẫu số của Contrastive Loss.

- Nhờ đó, mô hình không chỉ học từ những Negative Samples ban đầu mà còn phải phân biệt với các mẫu âm khó được tạo ra.

Stop Gradient:

Stop Gradient được sử dụng nhằm ngăn Gradient truyền ngược qua nhánh tạo Enduring Hard Negatives.

Có thể hiểu quá trình này qua hai giai đoạn:

- Forward: Các Enduring Hard Negatives vẫn được sử dụng để tính giá trị Contrastive Loss.

- Backward: Gradient không truyền ngược qua nhánh tạo ra Enduring Hard Negatives.

Mục đích:

- Tránh tín hiệu lan truyền ngược không phù hợp trong quá trình huấn luyện.

- Vì Enduring Hard Negatives được tạo ra từ sự kết hợp giữa Anchor và Negative Sample, nếu không sử dụng Stop Gradient, Anchor có thể nhận thêm Gradient thông qua chính biểu diễn tổng hợp có chứa một phần của nó.

- Điều này có thể khiến Anchor bị đẩy ra xa chính biểu diễn tổng hợp đó.

4. Hard Negative Upweighting Contrastive Loss

Bên cạnh việc tạo Enduring Hard Negatives, tác giả tiếp tục cải tiến Contrastive Loss bằng cách tăng trọng số cho những mẫu âm khó.

Phương pháp này lấy cảm hứng từ Focal-InfoNCE (Hou and Li, 2023).

Thay vì chỉ dựa vào Dot Product để xác định mức độ tương đồng, FENRec sử dụng thêm một hệ số điều chỉnh theo Similarity giữa hai vector.

Hàm Similarity:

s(a, b) = tanh(aᵀb / τ₂)

Trong đó:

- (s(a, b)): Hệ số điều chỉnh theo độ tương đồng giữa hai vector.

- (aᵀb): Dot Product giữa hai vector.

- (tanh): Hàm Tanh, giới hạn giá trị Similarity trong khoảng từ −1 đến 1.

- (τ₂): Tham số điều chỉnh thang đo và độ nhạy của phép tính Similarity.

Đối với Positive View:

sᵢ⁺ = s(hᵢ, hᵢ⁺)

Công thức (13):

Lₕ = −log [ e^(hᵢᵀhᵢ⁺sᵢ⁺/τ₁) / (e^(hᵢᵀhᵢ⁺sᵢ⁺/τ₁) + Σₙ∈Hᵢ e^((hᵢᵀn·s(hᵢ,n)+m)/τ₁)) ]

Trong đó:

- (sᵢ⁺): Độ tương đồng giữa Anchor và Positive View.

- (s(hᵢ, n)): Hệ số điều chỉnh theo độ tương đồng giữa Anchor và Negative Sample.

- (τ₂): Tham số điều chỉnh thang đo Similarity.

- (m): Margin Hyperparameter, được cộng vào điểm số của Negative Samples để điều chỉnh mức đóng góp của chúng.

- (τ₁): Temperature Parameter.

Ý nghĩa:

- Điểm số của Positive View được điều chỉnh theo hệ số (sᵢ⁺).

- Điểm số của Negative Samples được điều chỉnh theo Similarity giữa chúng và Anchor, đồng thời cộng thêm Margin (m).

- Nhờ đó, Contrastive Loss tập trung hơn vào những mẫu âm khó, giúp mô hình cải thiện khả năng phân biệt các biểu diễn có đặc điểm tương tự nhau.

5. Contrastive Loss hoàn chỉnh của FENRec

Sau khi xây dựng Enduring Hard Negatives và cơ chế Hard Negative Upweighting, tác giả kết hợp hai hướng cải tiến này để tạo ra Contrastive Loss hoàn chỉnh của FENRec.

Công thức (14):

L′cl = −log [ e^(hᵢᵀhᵢ⁺sᵢ⁺/τ₁) / (C′ + μ Σₙ∈Hᵢ e^(hᵢᵀSG(hᵢ,ₙ)sᵢ,ₙ⁻/τ₁)) ]

Công thức (15):

C′ = e^(hᵢᵀhᵢ⁺sᵢ⁺/τ₁) + Σₙ∈Nᵢ e^((hᵢᵀn·s(hᵢ,n)+m)/τ₁)

Trong đó:

sᵢ,ₙ⁻ = s(hᵢ, hᵢ,ₙ⁻)

Ý nghĩa:

- (L′cl): Contrastive Loss hoàn chỉnh được FENRec đề xuất.

- (C′): Bao gồm điểm số của Positive View và các Negative Samples ban đầu đã được điều chỉnh theo cơ chế Hard Negative Upweighting.

- (μ): Điều chỉnh mức đóng góp của Enduring Hard Negatives.

- (sᵢ,ₙ⁻): Hệ số Similarity giữa Anchor và Enduring Hard Negative.

- (SG(hᵢ,ₙ⁻)): Biểu diễn Hard Negative được sử dụng với cơ chế Stop Gradient.

Hàm mất mát mới kết hợp hai cơ chế:

- Hard Negative Upweighting: Điều chỉnh điểm số của Positive View và các Negative Samples ban đầu dựa trên Similarity.

- Enduring Hard Negatives Incorporation: Bổ sung các mẫu âm khó được tạo bằng cách trộn Anchor với Negative Samples vào Contrastive Loss.

Mục đích: Giúp mô hình tiếp tục học từ những mẫu âm có tính thử thách, tăng khả năng phân biệt các biểu diễn tương tự và cải thiện việc học các đặc trưng phân biệt (Discriminative Features).

6. Tổng kết thành phần thứ hai

Các công thức trong Enduring Hard Negatives Incorporation được thực hiện theo trình tự:

- Công thức (9): Chuẩn hóa các vector biểu diễn bằng L2 Normalization.

- Công thức (10): Trộn Anchor với Negative Samples để tạo Enduring Hard Negatives.

- Công thức (11), (12): Bổ sung Enduring Hard Negatives vào Contrastive Loss ban đầu.

- Công thức (13): Xây dựng cơ chế Hard Negative Upweighting để điều chỉnh điểm số theo Similarity.

- Công thức (14), (15): Kết hợp Enduring Hard Negatives và Hard Negative Upweighting thành Contrastive Loss hoàn chỉnh của FENRec.

4.3. Multi-Task Learning / Học đa nhiệm

1. Ý tưởng chính

- FENRec sử dụng Multi-Task Learning để đồng thời tối ưu hai nhiệm vụ trong quá trình huấn luyện mô hình:

- Next-item Prediction: Nhiệm vụ chính, dự đoán sản phẩm tiếp theo mà người dùng có khả năng tương tác.

- Contrastive Learning: Nhiệm vụ phụ trợ, học và cải thiện khả năng phân biệt các biểu diễn có đặc điểm tương đồng.

- Thay vì chỉ tối ưu nhiệm vụ dự đoán sản phẩm tiếp theo, FENRec kết hợp thêm nhiệm vụ Contrastive Learning để bổ sung tín hiệu huấn luyện và cải thiện khả năng học biểu diễn của mô hình.

2. Hai hàm mất mát

FENRec sử dụng hai hàm mất mát tương ứng với hai nhiệm vụ trên:

Nhiệm vụ 1: Recommendation Loss

L′rec

- Là hàm mất mát của nhiệm vụ dự đoán Item tiếp theo.

- Sử dụng Time-Dependent Soft Label thay cho One-hot Label.

- Tận dụng thêm các tương tác tiếp theo trong chuỗi lịch sử để cung cấp tín hiệu huấn luyện phong phú hơn.

- Đây là nhiệm vụ chính (Main Task) trong quá trình huấn luyện.

Nhiệm vụ 2: Contrastive Loss

L′cl

- Là hàm mất mát của nhiệm vụ Contrastive Learning.

- Sử dụng Enduring Hard Negatives để bổ sung các mẫu âm khó vào quá trình học.

- Áp dụng Hard Negative Upweighting để tăng trọng số cho những mẫu âm khó.

- Giúp mô hình cải thiện khả năng phân biệt các biểu diễn có đặc điểm tương đồng và học được các đặc trưng phân biệt tốt hơn.

- Đây là nhiệm vụ phụ trợ (Auxiliary Task), hỗ trợ cho nhiệm vụ dự đoán Item tiếp theo.

3. Hàm mất mát tổng thể

Để đồng thời tối ưu hai nhiệm vụ, FENRec kết hợp Recommendation Loss và Contrastive Loss thành một hàm mất mát tổng thể.

Công thức (16):

L_total = L′_rec + α(L′_cl(hᵢ, hᵢ⁺) + L′_cl(hᵢ⁺, hᵢ))

Trong đó:

- (L_total): Tổng hàm mất mát của mô hình.

- (L′rec): Recommendation Loss mới, sử dụng Time-Dependent Soft Labels.

- (L′cl): Contrastive Loss mới, sử dụng Enduring Hard Negatives và cơ chế Hard Negative Upweighting.

- (hᵢ): Vector biểu diễn Anchor.

- (hᵢ⁺): Vector biểu diễn Positive View.

- (α): Siêu tham số điều chỉnh mức đóng góp của Contrastive Loss so với Recommendation Loss.

Ý nghĩa của công thức:

- Thành phần (L′rec) tập trung tối ưu nhiệm vụ dự đoán Item tiếp theo.

- Hai thành phần (L′cl) được tính theo hai chiều giữa Anchor và Positive View, nhằm tối ưu nhiệm vụ học biểu diễn tương phản.

- Hệ số (α) điều chỉnh mức độ ảnh hưởng của nhiệm vụ Contrastive Learning đối với tổng hàm mất mát.

Thông qua việc tối thiểu hóa (L_total), FENRec đồng thời cải thiện khả năng dự đoán sản phẩm tiếp theo và khả năng phân biệt các biểu diễn người dùng có đặc điểm tương đồng.

4. Khả năng tích hợp

Một điểm đáng chú ý của FENRec là phương pháp không yêu cầu xây dựng một kiến trúc Sequential Recommendation hoàn toàn mới mà có thể tích hợp vào các khung Contrastive Learning hiện có.

Cụ thể:

- Thay Cross-Entropy Loss thông thường bằng Recommendation Loss mới (L′rec), sử dụng Time-Dependent Soft Labeling.

- Thay Contrastive Loss thông thường bằng Contrastive Loss mới (L′cl), sử dụng Enduring Hard Negatives và Hard Negative Upweighting.

Thực nghiệm tích hợp:

Tác giả kiểm tra khả năng tích hợp FENRec vào hai Framework:

- CL4SRec: Sử dụng các kỹ thuật Masking và Cropping để tạo Positive Views.

- DuoRec: Sử dụng các chuỗi tương tác có cùng Next Item làm Positive Views.

4.4.6. Quy trình Training và Inference

Quá trình Training của FENRec có thể được khái quát thành các bước sau:

- Lấy chuỗi tương tác lịch sử của người dùng và chia thành nhiều Subsequence.

- Đưa các Subsequence qua Sequence Encoder để tạo vector biểu diễn. Đồng thời xây dựng các Positive Views và xác định Negative Views từ những mẫu khác trong Batch.

- Truy ngược các tương tác tiếp theo của mỗi Subsequence để xây dựng Time-Dependent Soft Labels và tính Recommendation Loss (L′rec).

- Chuẩn hóa các vector biểu diễn, kết hợp Anchor với Negative Samples để tạo Enduring Hard Negatives.

- Đưa các mẫu âm khó vào Contrastive Loss, sử dụng Stop Gradient và cơ chế Hard Negative Upweighting để tính (L′cl).

- Kết hợp Recommendation Loss và hai chiều Contrastive Loss theo công thức (16), sau đó tối ưu tham số mô hình.

Theo thiết lập thực nghiệm, Enduring Hard Negatives được tích hợp sau giai đoạn Warm-up gồm 20 Epoch. Cách làm này cho phép mô hình trải qua giai đoạn huấn luyện ban đầu trước khi bổ sung các mẫu âm khó.

Implementation Details / Thông số triển khai

Trong quá trình thực nghiệm, tác giả sử dụng các thiết lập sau:

| Tham số | Giá trị |
| --- | --- |
| Embedding Dimension | 64 |
| Maximum Sequence Length | 50 |
| Batch Size | 256 |
| (τ₁) | 1 |

| Tham số | Giá trị |
| --- | --- |
| (τ₂) | {8, 10} |
| (μ) | 0.1 |
| (m) | 0.2 |
| (γ) | {0.1, 0.2, 0.3, 0.4, 0.5} |
| (λ) | {0.1, 0.2, 0.3, 0.4, 0.5} |
| Warm-up | 20 Epoch |
| Number of Runs | 3 lần, lấy kết quả trung bình |

Ngoài ra, tác giả sử dụng Noise-based Negative Sampling trên các Sentence Representations để tạo mẫu âm trong thực nghiệm. Enduring Hard Negatives được tích hợp sau giai đoạn Warm-up nhằm đảm bảo mô hình có thời gian học các biểu diễn ban đầu trước khi bổ sung những mẫu âm khó.

Đối với Inference, bài báo không trình bày một quy trình suy luận riêng thành thuật toán độc lập. Dựa trên lớp dự đoán Sequential Recommendation được mô tả ở công thức (3), mô hình mã hóa chuỗi tương tác đầu vào thành vector biểu diễn, tính điểm tương thích giữa vector chuỗi và các Item Embedding, sau đó sử dụng Softmax để tạo xác suất và xếp hạng các Item.

Vì vậy, có thể hiểu rằng Time-Dependent Soft Labels và Enduring Hard Negatives là các thành phần hỗ trợ quá trình Training; bước dự đoán Item tiếp theo dựa trên biểu diễn chuỗi và lớp Prediction. Đây là cách diễn giải từ cấu trúc mô hình trong bài báo, không phải một thuật toán Inference được tác giả trình bày riêng.

4.4.7. Benchmark và Ablation Study

Tác giả đánh giá FENRec trên bốn bộ dữ liệu chuẩn gồm Amazon Sports, Amazon Beauty, Amazon Toys và Yelp. Hai chỉ số được sử dụng là Hit Ratio@K (HR@K) và Normalized Discounted Cumulative Gain@K (NDCG@K), với (K ∈ {5, 10, 20}). Các dự đoán được đánh giá trên toàn bộ tập Item.

Các mô hình đối chứng được chia thành ba nhóm: General Sequential Models, Sequential Models with Self-supervised Learning và Sequential Models with Label Smoothness. Những phương pháp được so sánh gồm Caser, GRU4Rec, SASRec, LRURec, BSARec, BERT4Rec, MAERec, CL4SRec, CoSeRec, CBiT, DuoRec, ICLRec, ICSRec và MVS.

Kết quả trong Bảng 1 cho thấy FENRec đạt hiệu năng tốt nhất trên các chỉ số được báo cáo của cả bốn bộ dữ liệu. Mức cải thiện trung bình so với kết quả tốt

thứ hai đạt 6,34% đối với HIT và 5,99% đối với NDCG. Trong phần Abstract, tác giả báo cáo mức cải thiện trung bình 6,16% trên tất cả các chỉ số.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-57.png)

Table 1: Performance comparison of different methods on 4 datasets. The best results are in boldface and the second-best results are underlined. “Improv.” indicates the relative improvement against the best baseline. More details are in Appendix.

Ngoài ra, tác giả kiểm tra khả năng tích hợp FENRec vào hai khung Contrastive Learning là CL4SRec và DuoRec. Theo Bảng 2, việc tích hợp FENRec cải thiện hiệu năng trên phần lớn các chỉ số được đánh giá. Mức cải thiện khi kết hợp với DuoRec nhìn chung rõ rệt hơn so với khi kết hợp với CL4SRec.

| Dataset | Metric | CL4SRec | CL4SRec + FENRec | Improv. | DuoRec | DuoRec + FENRec | Improv. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sports | HIT@5 | 0.0235 | 0.0249 | 5.96% | 0.0311 | 0.0330 | 6.11% |
|  | HIT@10 | 0.0375 | 0.0389 | 3.73% | 0.0446 | 0.0473 | 6.05% |
|  | HIT@20 | 0.0575 | 0.0585 | 1.74% | 0.0640 | 0.0681 | 6.41% |
|  | NDCG@5 | 0.0156 | 0.0167 | 7.05% | 0.0220 | 0.0231 | 5.00% |
|  | NDCG@10 | 0.0201 | 0.0212 | 5.47% | 0.0263 | 0.0277 | 5.32% |
|  | NDCG@20 | 0.0251 | 0.0261 | 3.98% | 0.0312 | 0.0329 | 5.45% |
| Beauty | HIT@5 | 0.0492 | 0.0492 | 0.00% | 0.0560 | 0.0586 | 4.64% |
|  | HIT@10 | 0.0706 | 0.0718 | 1.70% | 0.0800 | 0.0834 | 4.25% |
|  | HIT@20 | 0.0990 | 0.1028 | 3.84% | 0.1088 | 0.1145 | 5.24% |
|  | NDCG@5 | 0.0348 | 0.0345 | -0.86% | 0.0406 | 0.0421 | 3.69% |
|  | NDCG@10 | 0.0417 | 0.0418 | 0.24% | 0.0483 | 0.0501 | 3.73% |
|  | NDCG@20 | 0.0488 | 0.0496 | 1.64% | 0.0555 | 0.0579 | 4.32% |
| Toys | HIT@5 | 0.0630 | 0.0641 | 1.75% | 0.0609 | 0.0648 | 6.40% |
|  | HIT@10 | 0.0863 | 0.0890 | 3.13% | 0.0816 | 0.0871 | 6.74% |
|  | HIT@20 | 0.1143 | 0.1208 | 5.69% | 0.1080 | 0.1177 | 8.98% |
|  | NDCG@5 | 0.0447 | 0.0455 | 1.79% | 0.0449 | 0.0477 | 6.24% |
|  | NDCG@10 | 0.0522 | 0.0535 | 2.49% | 0.0515 | 0.0549 | 6.60% |
|  | NDCG@20 | 0.0592 | 0.0615 | 3.89% | 0.0582 | 0.0626 | 7.56% |
| Yelp | HIT@5 | 0.0238 | 0.0243 | 2.10% | 0.0236 | 0.0246 | 4.24% |
|  | HIT@10 | 0.0404 | 0.0409 | 1.24% | 0.0402 | 0.0421 | 4.73% |
|  | HIT@20 | 0.0655 | 0.0676 | 3.21% | 0.0663 | 0.0687 | 3.62% |
|  | NDCG@5 | 0.0150 | 0.0155 | 3.33% | 0.0150 | 0.0155 | 3.33% |
|  | NDCG@10 | 0.0204 | 0.0208 | 1.96% | 0.0202 | 0.0212 | 4.95% |
|  | NDCG@20 | 0.0266 | 0.0275 | 3.38% | 0.0268 | 0.0279 | 4.10% |

Table 2: Performance improvements with our method applied to other frameworks on 4 datasets. The “+FENRec” notation indicates the integration of our method. “improv.” represents the improvement over the original methods.

Để xác định đóng góp của từng thành phần, tác giả tiến hành Ablation Study với ba phiên bản:

- FENRec: Mô hình đầy đủ.

- FENRec - S: Loại bỏ Time-Dependent Soft Labeling.

- FENRec - N: Loại bỏ Enduring Hard Negatives Incorporation.

Kết quả trong Bảng 3 cho thấy việc loại bỏ một trong hai thành phần đều làm giảm hiệu năng mô hình. Trong đó, việc loại bỏ Time-Dependent Soft Labeling gây ra mức suy giảm lớn hơn so với việc loại bỏ Enduring Hard Negatives Incorporation theo nhận xét tổng thể của tác giả.

| Dataset | Method | HR@5 | HR@10 | HR@20 | NDCG@5 | NDCG@10 | NDCG@20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sports | FENRec | 0.0431 | 0.0621 | 0.0890 | 0.0299 | 0.0361 | 0.0429 |
|  | FENRec - S | 0.0403 | 0.0578 | 0.0806 | 0.0282 | 0.0339 | 0.0396 |
|  | FENRec - N | 0.0422 | 0.0616 | 0.0869 | 0.0292 | 0.0354 | 0.0417 |
| Beauty | FENRec | 0.0728 | 0.1019 | 0.1393 | 0.0514 | 0.0608 | 0.0702 |
|  | FENRec - S | 0.0693 | 0.0968 | 0.1317 | 0.0496 | 0.0585 | 0.0673 |
|  | FENRec - N | 0.0707 | 0.0991 | 0.1363 | 0.0501 | 0.0593 | 0.0687 |
| Toys | FENRec | 0.0818 | 0.1109 | 0.1462 | 0.0592 | 0.0686 | 0.0775 |
|  | FENRec - S | 0.0789 | 0.1055 | 0.1392 | 0.0573 | 0.0659 | 0.0744 |
|  | FENRec - N | 0.0806 | 0.1092 | 0.1437 | 0.0582 | 0.0675 | 0.0762 |
| Yelp | FENRec | 0.0286 | 0.0485 | 0.0776 | 0.0182 | 0.0246 | 0.0319 |
|  | FENRec - S | 0.0275 | 0.0455 | 0.0740 | 0.0174 | 0.0233 | 0.0304 |
|  | FENRec - N | 0.0268 | 0.0454 | 0.0738 | 0.0170 | 0.0230 | 0.0301 |

Table 3: Ablation study results across all 4 datasets. S denotes Time-Dependent Soft Labeling, and N denotes Enduring Hard Negatives Incorporation. The chart shows performance drops when either S or N is removed.

… efficacy of contrastive learning frameworks for SR, particularly when augmented with our FENRec model.

Tác giả giải thích rằng Enduring Hard Negatives giúp mô hình phân biệt những biểu diễn tương tự, nhưng cũng tiềm ẩn nguy cơ False Negatives, tức các Item thực sự có liên quan lại bị xem là mẫu âm. Time-Dependent Soft Labeling bổ sung thông tin về sự không chắc chắn trong sở thích người dùng, giúp cân bằng rủi ro này. Do đó, hai thành phần có vai trò bổ trợ lẫn nhau và cần được kết hợp để đạt hiệu quả tổng thể tốt hơn.

Tóm lại, FENRec cải thiện Sequential Recommendation thông qua việc tận dụng các tương tác tiếp theo để xây dựng nhãn mềm và tạo ra các mẫu âm khó bền vững cho Contrastive Learning. Thực nghiệm trên bốn bộ dữ liệu cho thấy hai thành phần này đóng góp tích cực vào hiệu năng dự đoán và khả năng phân biệt các biểu diễn người dùng.

4.4.7.1. Robustness Across Varying Sequence Lengths / Độ ổn định trên các độ dài chuỗi khác nhau

Tác giả đánh giá khả năng hoạt động của FENRec trên các nhóm người dùng có độ dài chuỗi tương tác khác nhau, bao gồm dưới 8 tương tác, từ 8 đến dưới 20 tương tác và từ 20 tương tác trở lên.

Figure 4 thể hiện số lượng người dùng trong từng nhóm bằng biểu đồ cột và hiệu năng NDCG@20 của các mô hình bằng đường biểu diễn.

Kết quả cho thấy FENRec duy trì hiệu năng tốt hơn các phương pháp đối chứng trên những nhóm độ dài chuỗi khác nhau, bao gồm cả các trường hợp có ít dữ liệu tương tác.

Ngoài ra, tác giả nhận thấy trên các tập dữ liệu Amazon, những người dùng có chuỗi tương tác dài thường hưởng lợi nhiều hơn từ các phương pháp Contrastive Learning. Trong khi đó, trên Yelp, nhóm người dùng có chuỗi ngắn lại nhận được mức cải thiện lớn hơn.

Kết luận: FENRec thể hiện khả năng hoạt động ổn định trên nhiều nhóm độ dài chuỗi tương tác, kể cả những trường hợp có lịch sử tương tác hạn chế.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-58.png)

Figure 4: Comparison of model performance across different user interaction sequence lengths. The bar chart represents the number of users, and the line chart indicates NDCG@20. Outperforms baseline methods across all sequence lengths, including scenarios with cold start issues (i.e., Beauty), demonstrating the robustness of FENRec.

4.4.7.2. Model Discriminative Capability Analysis / Phân tích khả năng phân biệt của mô hình

Tác giả đánh giá khả năng phân biệt các Item của mô hình thông qua Item Uniformity, nhằm xem xét mức độ phân bố của các vector Item Embedding trong không gian biểu diễn.

Uniformity Loss (L_uniform) được sử dụng để đo mức độ đồng đều của phân bố này. Theo định nghĩa được sử dụng trong bài báo, giá trị (L_uniform) nhỏ hơn biểu thị phân bố đồng đều hơn.

Figure 5 thể hiện mối quan hệ giữa Uniformity Loss và hiệu năng NDCG@20 trên bốn bộ dữ liệu Sports, Beauty, Toys và Yelp.

Kết quả cho thấy có mối tương quan nghịch giữa (L_uniform) và NDCG@20. Tác giả nhận thấy FENRec cải thiện Item Uniformity đồng thời nâng cao hiệu năng dự đoán.

Theo phân tích của tác giả, hai thành phần chính của FENRec đóng góp vào kết quả này theo những cách khác nhau:

- Enduring Hard Negatives giúp mô hình phân biệt các sở thích có đặc điểm tương đồng.

- Time-Dependent Soft Labeling cung cấp tín hiệu nhãn chi tiết hơn, hỗ trợ mô hình học được các biểu diễn có khả năng phân biệt tốt hơn.

Kết luận: Sự kết hợp giữa Soft Labels và Hard Negatives giúp cải thiện khả năng học các đặc trưng phân biệt và nâng cao chất lượng biểu diễn Item của mô hình.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-59.png)

Figure 5: Comparison of L_uniform and performance.

4.4.7.3. Hyperparameter Tuning / Điều chỉnh siêu tham số

Tác giả tiến hành thực nghiệm để đánh giá ảnh hưởng của các siêu tham số đến hiệu năng FENRec, trong đó tập trung phân tích Gamma (γ) và Batch Size.

Ảnh hưởng của Gamma (γ):

Gamma điều khiển mức độ phân phối của Time-Dependent Soft Labels.

- Khi Gamma nhỏ, trọng số tập trung nhiều hơn vào Item gần nhất, khiến phân phối Soft Label trở nên tập trung hơn.

- Khi Gamma lớn, trọng số giữa các Item có xu hướng đồng đều hơn, khiến mô hình ít tập trung hơn vào Item kế tiếp.

Theo Figure 6(a), FENRec đạt hiệu năng tốt nhất khi Gamma bằng 0.2 hoặc 0.3. Tác giả giải thích rằng Gamma quá thấp có thể khiến mô hình quá tự tin vào Item gần nhất, trong khi Gamma quá cao có thể khiến mô hình thiếu chắc chắn về sản phẩm tiếp theo.

Ảnh hưởng của Batch Size:

Batch Size quyết định số lượng mẫu được sử dụng trong mỗi Batch, đồng thời ảnh hưởng đến số lượng Negative Samples trong Contrastive Learning.

Theo Figure 6(b), FENRec đạt hiệu năng tốt nhất tại Batch Size 256.

- Batch Size nhỏ: Không cung cấp đủ Negative Samples, làm hạn chế tín hiệu học tương phản.

- Batch Size lớn: Tăng nguy cơ xuất hiện False Negatives, tức những mẫu thực sự có liên quan lại bị xem là Negative Samples.

Rủi ro này có thể nghiêm trọng hơn trong FENRec vì mô hình tạo Enduring Hard Negatives bằng cách kết hợp Anchor với các Negative Samples trong Batch.

Kết luận: Việc điều chỉnh Gamma và Batch Size đóng vai trò quan trọng trong việc cân bằng tín hiệu Soft Label và Contrastive Learning. Kết quả cho thấy không phải cứ tăng Gamma hoặc Batch Size thì hiệu năng mô hình sẽ luôn được cải thiện.

![Hình từ tab 4.4 FENRec — Framework & loss](images/t.ru0szrhuy3op-60.png)

Figure 6: Performance of FENRec w.r.t. different hyperparameters.

---

## 24. 4.5 TIGER vs FENRec

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.chtl2dj5d5f4)

ĐẦU MỤC CẦN VIẾT

4.5 TIGER vs FENRec: TIGER đổi representation/retrieval; FENRec đổi tín hiệu học. Đối chiếu giả định, phạm vi và đánh đổi; không mô tả FENRec kế thừa trực tiếp TIGER.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 25. 05. CRAMER

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.jfcywl2xp43e)

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

Các chương trước đã phân tích hai trục cải tiến lớn của gợi ý tuần tự: nâng cao năng lực biểu diễn chuỗi lịch sử ([SASRec](https://arxiv.org/abs/1808.09781), [BERT4Rec](https://arxiv.org/abs/1904.06690) ở Chương 3) và cải tiến biểu diễn item/tín hiệu học (TIGER, FENRec ở Chương 4). Tuy nhiên, tất cả các hướng này vẫn vận hành theo giả định chỉ dùng lịch sử tương tác (history-only), nên thiếu linh hoạt khi người dùng bày tỏ ý định tức thời bằng ngôn ngữ tự nhiên ngay sau khi xem danh sách gợi ý. Chương 5 giới thiệu CRAMER (Control via Request-Aware Masking for Editing Recommenders — Su và cộng sự, ICML 2026) như một khung điều khiển sau huấn luyện (posterior control) nhẹ và có thể đảo ngược trên mô hình nền Transformer đã đóng băng.

---

## 26. 5.1 History-only limitations

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.col9tw8noej8)

### 5.1. History-only limitations

Các mô hình gợi ý tuần tự dựa trên Transformer như [SASRec](https://arxiv.org/abs/1808.09781) (Kang & McAuley, 2018) và [BERT4Rec](https://arxiv.org/abs/1904.06690) (Sun et al.., 2019) đạt hiệu năng cao trong việc dự đoán tương tác tiếp theo nhờ khai thác quy luật động học thời gian từ chuỗi lịch sử su = (i1, …, iT).

Tuy nhiên, cách tiếp cận chỉ dựa trên lịch sử (history-only) bộc lộ hạn chế căn bản khi người dùng đưa ra yêu cầu tức thời bằng ngôn ngữ tự nhiên (ví dụ: phản hồi sau khi xem danh sách gợi ý ban đầu như "Tôi muốn những trò chơi hấp dẫn hơn") thay vì chỉ tương tác thụ động. Cụ thể, phản hồi tức thời bằng ngôn ngữ tự nhiên đặt ra ba thách thức vượt ngoài phạm vi mô hình history-only:

- Dự đoán next-item (Phương trình 1): îT+1 = arg maxi ∈ I fθ(i | su, qu)

- Ngữ nghĩa tinh tế và ràng buộc tường minh: Yêu cầu thường chứa phủ định, ràng buộc hoặc sở thích thuộc tính chi tiết mà chuỗi ID tương tác không thể biểu diễn.

- Yêu cầu thích ứng thời gian thực trên mô hình đã triển khai: Các mô hình nền tuần tự trong thực tế vốn phức tạp, đã được huấn luyện và đóng băng; việc cập nhật liên tục toàn bộ tham số cho từng yêu cầu là bất khả thi về chi phí tính toán.

Ví dụ minh họa (dựa trên nghiên cứu tình huống ReDial, Bảng 3 trong Su et al., 2026): Xét cùng một người dùng có lịch sử xem phim cho thấy thiên hướng trung bình 28,6% phim tình cảm trong top-10 khi không có yêu cầu (No request: Avg = 0,286). Với chính chuỗi lịch sử su không đổi đó, nếu tại thời điểm hiện tại người dùng đưa ra yêu cầu khẳng định "I'd like a romantic comedy" (Tôi muốn xem một phim hài lãng mạn), hệ thống cần đẩy mạnh nhóm phim tình cảm. Ngược lại, nếu người dùng đưa ra yêu cầu phủ định "Please avoid romantic movies" (Hãy tránh phim tình cảm), hệ thống phải giảm tỉ lệ nhóm phim này. Từ ví dụ này, cần phân biệt rõ hai khái niệm:

- Cá nhân hóa (Personalization): Khai thác thụ động dữ liệu lịch sử su để học sở thích dài hạn của người dùng, tối ưu hóa xác suất dự đoán tương tác tiếp theo trong quá trình huấn luyện.

- Khả năng điều khiển (Controllability): Cho phép người dùng chủ động định hướng kết quả gợi ý theo ý định tức thời qu ngay tại thời điểm suy luận. Trong bối cảnh mô hình nền đã đóng băng, CRAMER nhấn mạnh cơ chế điều khiển sau huấn luyện (posterior control) — tức can thiệp trực tiếp nhưng không phá hủy và có thể đảo ngược vào đường tính toán nội bộ của mô hình đã triển khai để đáp ứng ràng buộc chưa từng xuất hiện lúc huấn luyện, mà không ghi đè vĩnh viễn sở thích dài hạn.

---

## 27. 5.2 Request-aware formulation

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.469frv1n7tfc)

5.2. Request-aware formulation

#### 5.2.1. Hình thức hóa toán học bài toán

Gọi U và I lần lượt là tập người dùng và tập item. Với người dùng u ∈ U, chuỗi tương tác lịch sử là su = (i1, …, iT) với it ∈ I, và item tiếp theo thực tế là iT+1 ∈ I. Tại thời điểm T + 1, người dùng cung cấp thêm yêu cầu ngôn ngữ tự nhiên qu diễn đạt ý định tức thời.

Xét mô hình gợi ý tuần tự đã huấn luyện fθ với tham số θ; khi nhận cặp (su, qu), mô hình chấm điểm mọi item ứng viên i ∈ I:

Phương trình 1 (Dự đoán next-item):îT+1 = arg maxi ∈ I fθ(i ∣ su, qu)

Gợi ý Top-K: Chọn tập K item có điểm số fθ(i ∣ su, qu) cao nhất trong I.

Mục tiêu huấn luyện tổng quát là cực đại hóa tổng log-hợp lý có điều kiện trên toàn bộ người dùng:

Phương trình 2:θ* = arg maxθ ∑u ∈ U log p(iT+1* ∣ su, qu; θ)

Để điều khiển mô hình nền đã đóng băng (với tham số θ cố định), CRAMER chuyển bài toán (2) sang tìm tham số ϕ của ánh xạ điều khiển:

Phương trình 3:ϕ* = arg maxϕ ∑u ∈ U log p(iT+1* ∣ su; θu'),  trong đó θu' = Cmu(θ),  mu = Fϕ(qu) ∈ ℝd

Trong đó mu là vector tín hiệu điều khiển và Cmu là chuỗi phép toán áp dụng mặt nạ lên tham số nền để tạo mô hình hiệu dụng fθu'.

#### 5.2.2. So sánh các hướng tiếp cận chính

| Hướng tiếp cận | Cơ chế chính | Ưu điểm | Hạn chế & Chi phí |
| --- | --- | --- | --- |
| Retraining / Full Fine-tuning | Cập nhật trực tiếp tham số θ của mô hình nền trên dữ liệu có yêu cầu. | Điều chỉnh sâu toàn bộ tham số. | Tốn kém tính toán, bất khả thi cho thích ứng thời gian thực trên mô hình đã triển khai; chỉ phù hợp cập nhật định kỳ (Mục 1, 3.1). |
| Output-level RerankingREARANK (Zhang et al., 2025) | Mô hình nền sinh danh sách ứng viên từ su, sau đó LLM suy luận trên lịch sử, yêu cầu và metadata để xếp hạng lại. | Hiểu ngữ nghĩa và suy luận danh sách tốt. | Xem backbone là hộp đen tĩnh (không cứu được item bị loại sớm); chi phí suy luận rất nặng (+9,256s và +9824,7 MiB GPU trên SASRec, Bảng 2). |
| Request-aware: Input-level / AugmentationQuery-SeqRec (He et al., 2022) | Nối hoặc áp attention giữa vector yêu cầu với biểu diễn chuỗi lịch sử. | Suy luận nhanh (+0,021s trên SASRec). | Biểu diễn nông, khó nắm bắt ý định tinh tế hay phủ định. |
| Request-aware: Language-to-item / Semantic FusionBLaIR (Hou et al., 2024); LLM-ESR (Liu et al., 2024) | Căn chỉnh văn bản – item trong không gian ngữ nghĩa chung hoặc ghép embedding LLM lưu đệm qua adapter. | Hỗ trợ bao phủ ngữ nghĩa và item đuôi dài, giữ backbone đóng băng. | Cần tiền huấn luyện/tinh chỉnh theo miền hoặc tính trước embedding cho danh mục item. |
| Request-aware: Posterior Parameter MaskingCRAMER (Su et al., 2026) | Ánh xạ yêu cầu qu thành mặt nạ cổng hàng–cột thưa điều tiết trực tiếp tham số nội bộ của backbone đóng băng. | Điều khiển chi tiết, có thể đảo ngược, vượt 4 đối sánh với chi phí nhẹ (+0,018s và +1355,6 MiB trên SASRec, Bảng 2). | Cần huấn luyện trước mô-đun điều khiển Fϕ trên dữ liệu có cặp (su, qu, iT+1*). |

#### 5.2.3. Ví dụ đầu ra cụ thể

- Ở mức phân phối Top-10 (ReDial, Table 3, trang 18–19): Trên 100 người dùng được lấy mẫu, khi giữ nguyên lịch sử tương tác (su) và thay đổi yêu cầu ngôn ngữ (qu), CRAMER điều chỉnh được phân phối thể loại phim theo ý định tức thời. Cụ thể, tỷ lệ phim liên quan đến tình cảm trong Top-10 tăng từ 0,286 (không có yêu cầu) lên 0,345 khi người dùng đưa ra yêu cầu khẳng định mơ hồ ("Something sweet and heartwarming"); ngược lại, tỷ lệ này giảm xuống 0,204 với yêu cầu phủ định mơ hồ ("Maybe something less focused on love") (Su et al., 2026, Table 3).

- Ở mức thứ hạng item đích trên từng người dùng (CRAMER, Table 9–10): Xét người dùng #3 (User ID: AG2CJZJORAG7SG32SYNTNHICMGOQ), có 8 tương tác và item đích B07RF4JVGJ theo giao thức Leave-One-Out. Thứ hạng trung bình của item đúng qua 5 lần đánh giá lần lượt là: SASRec thuần lịch sử 27,0; Query-SeqRec 18,6; REARANK 11,2; và CRAMER 4,2 (Su et al., 2026, Table 9–10). Kết quả cho thấy CRAMER cải thiện đáng kể thứ hạng của item đích so với các phương pháp đối sánh trong trường hợp người dùng cụ thể này.

---

## 28. 5.3. CRAMER-Architecture

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.pdp7psncrneg)

### 5.3 CRAMER — Architecture

Kiến trúc CRAMER đóng băng hoàn toàn mô hình nền gợi ý tuần tự Transformer fθ và chỉ huấn luyện một mô-đun điều khiển nhẹ Fϕ chuyển yêu cầu thành mặt nạ![Hình từ tab 5.3. CRAMER-Architecture](images/t.pdp7psncrneg-61.png)

#### 5.3.1 Bộ mã hóa yêu cầu (Request Encoder)

Một bộ mã hóa nhẹ Eϕenc, khởi tạo từ mô hình ngôn ngữ tiền huấn luyện (PLM: BERT, RoBERTa, MiniLM hoặc ModernBERT), thực hiện tách token cho qu, trích xuất trạng thái ẩn tầng cuối theo ngữ cảnh, rồi áp dụng gộp trung bình (mean pooling) trên mọi token để thu được embedding ngữ nghĩa:

eq = Eϕenc(qu) ∈ ℝh

Mean pooling được chọn thay vì lấy một token đơn lẻ vì tính đơn giản, ổn định và không phụ thuộc kiến trúc khi độ dài hay cách diễn đạt yêu cầu thay đổi.

#### 5.3.2 Tập tham số điều khiển và phép chiếu sang logit cổng

Trong mô hình nền Transformer được đóng băng (frozen Transformer), CRAMER không điều chỉnh toàn bộ tham số của mô hình mà chỉ lựa chọn một tập con gồm L ma trận trọng số có khả năng tác động đáng kể đến quá trình xử lý thông tin. Tập ma trận này được biểu diễn như sau:

θM = {W(l) ∈ ℝαl× βl}l=1L

Trong đó, W(l) là ma trận trọng số thứ l; αl và βl lần lượt biểu thị số hàng và số cột của ma trận. Việc lựa chọn các ma trận này tập trung vào những thành phần có khả năng điều chỉnh cách mô hình lưu trữ, biến đổi và tổng hợp thông tin, thay vì can thiệp vào toàn bộ kiến trúc Transformer.

CRAMER khảo sát ba phạm vi lựa chọn ma trận trọng số:

Chỉ FFN (Feed-Forward Network): Tập trung điều khiển các lớp mạng truyền thẳng trong Transformer. FFN có thể được xem như một thành phần lưu trữ và biến đổi thông tin theo từng vị trí token, thường được diễn giải dưới góc độ bộ nhớ khóa–giá trị (key–value memory).

Chỉ WO (Output Projection Matrix): Điều khiển ma trận chiếu đầu ra của cơ chế Multi-Head Attention. Ma trận này có nhiệm vụ tổng hợp thông tin từ các head attention thành một biểu diễn chung trước khi đưa trở lại luồng kết nối dư (residual stream).

FFNs + WO: Kết hợp cả hai nhóm ma trận trên, cho phép CRAMER tác động đồng thời đến quá trình biến đổi thông tin của FFN và quá trình tổng hợp thông tin của Multi-Head Attention.

Thay vì điều khiển từng phần tử trọng số, CRAMER áp dụng cơ chế cổng (gating) ở cấp độ hàng và cột của mỗi ma trận. Nếu gán một cổng riêng cho từng phần tử, ma trận W(l) ∈ ℝαl× βl sẽ cần αl × βl biến điều khiển. Cách tiếp cận này làm tăng đáng kể số lượng tham số cần học, đặc biệt đối với các ma trận có kích thước lớn.

Ngược lại, khi đặt cổng ở cấp độ hàng và cột, số chiều điều khiển của mỗi ma trận chỉ còn αl + βl. Do đó, tổng số chiều của vector điều khiển trên toàn bộ tập ma trận được giảm xuống:

d = ∑l=1L (αl + βl)

Như vậy, CRAMER chuyển từ việc điều khiển từng trọng số riêng lẻ sang điều khiển theo hai chiều cấu trúc của ma trận. Cách thiết kế này giúp giảm đáng kể số biến cần học, đồng thời vẫn cho phép mô hình lựa chọn và điều chỉnh các nhóm trọng số phù hợp với từng yêu cầu đầu vào.

Để thực hiện quá trình điều khiển này, CRAMER sử dụng một lớp chiếu tuyến tính (Linear Projection Layer) nhằm chuyển embedding ngữ nghĩa của yêu cầu eq thành vector logit cổng z. Lớp chiếu được tham số hóa bởi ma trận trọng số Wproj và vector bias bproj:

z = Wproj ⋅ eq + bproj ∈ ℝd

Trong đó, eq là embedding biểu diễn yêu cầu người dùng, còn Wproj và bproj là các tham số có thể học của lớp chiếu. Vector z có d chiều, tương ứng với tổng số cổng điều khiển hàng và cột của các ma trận đã lựa chọn. Nhờ đó, thông tin ngữ nghĩa của yêu cầu được ánh xạ thành các tín hiệu điều khiển, làm cơ sở để CRAMER điều chỉnh các ma trận trọng số trong mô hình Transformer theo từng yêu cầu cụ thể.

#### 5.3.3 Xây dựng vector điều khiển nhị phân thưa bằng Gumbel–Top-k

Sau khi embedding yêu cầu được chuyển thành vector logit cổng z ∈ ℝd, CRAMER cần xác định những cổng nào được kích hoạt để điều chỉnh mô hình nền. Thay vì cho phép tất cả các cổng tự do kích hoạt, phương pháp áp dụng một ngân sách điều khiển cố định, nhằm giới hạn số lượng cổng được mở và duy trì tính thưa của vector điều khiển.

Cụ thể, gọi ρ ∈ (0, 1) là tỷ lệ loại bỏ (drop ratio). Khi đó, số lượng cổng được phép mở chính xác là:

k = ⌈(1 − ρ)d⌉

Trong đó, d là tổng số chiều của vector logit và k là số cổng được giữ lại. Chẳng hạn, nếu tỷ lệ loại bỏ ρ tăng thì ngân sách cổng mở k giảm, khiến cơ chế điều khiển trở nên thưa hơn.

Trong quá trình huấn luyện, CRAMER sử dụng cơ chế lấy mẫu Gumbel–Top-k để lựa chọn các cổng được kích hoạt. Đầu tiên, với mỗi chiều i, mô hình lấy mẫu một giá trị nhiễu Gumbel gi, sau đó cộng giá trị nhiễu này vào logit tương ứng:

gi ~ Gumbel(0),    z̃i = zi + gi

Việc bổ sung nhiễu Gumbel giúp quá trình lựa chọn cổng có tính ngẫu nhiên trong huấn luyện, qua đó hỗ trợ khám phá nhiều cấu hình điều khiển khác nhau thay vì luôn lựa chọn cố định những cổng có logit cao nhất.

Tiếp theo, CRAMER xác định tập Sk gồm k chỉ số có giá trị logit nhiễu z̃i lớn nhất. Từ tập chỉ số này, mô hình xây dựng vector điều khiển nhị phân m theo Phương trình (7):

mi = 𝕀{i ∈ Sk},    m ∈ {0, 1}d    (7)

Trong đó, 𝕀{·} là hàm chỉ thị: mi = 1 nếu chỉ số i thuộc tập Sk, và mi = 0 trong trường hợp ngược lại. Do đó, vector m luôn có chính xác k phần tử bằng 1 và d − k phần tử bằng 0. Đây là một vector nhị phân dạng k-hot, thể hiện những chiều điều khiển được kích hoạt theo yêu cầu đầu vào.

Như vậy, Gumbel–Top-k giúp CRAMER lựa chọn một tập cổng có kích thước cố định, bảo đảm ngân sách điều khiển được kiểm soát rõ ràng, đồng thời tạo ra tín hiệu nhị phân thưa để áp dụng lên các ma trận trọng số của mô hình Transformer.

#### 5.3.4 Phân rã vector điều khiển và xây dựng mặt nạ cổng hàng–cột

Sau khi thu được vector điều khiển nhị phân m, CRAMER phân chia vector này thành các nhóm cổng tương ứng với từng ma trận trọng số W(l) trong tập θM. Cụ thể, với mỗi ma trận W(l) ∈ ℝαl× βl, vector điều khiển được tách thành hai vector thành phần:

Vector cổng hàng r(l) ∈ {0, 1}αl: xác định những hàng nào của ma trận được kích hoạt.

Vector cổng cột c(l) ∈ {0, 1}βl: xác định những cột nào của ma trận được kích hoạt.

Từ hai vector thành phần này, CRAMER xây dựng mặt nạ điều khiển M(l) bằng phép tích ngoài (outer product) giữa vector cổng hàng và vector cổng cột. Phần tử tại hàng i, cột j được xác định như sau:

Mij(l) = ri(l) (cj(l))⊤,    1 ≤ i ≤ αl, 1 ≤ j ≤ βl    (8)

Do hai vector cổng chỉ nhận giá trị 0 hoặc 1, mỗi phần tử của mặt nạ Mij(l) cũng chỉ có thể nhận một trong hai giá trị này. Một trọng số tại vị trí (i, j) chỉ được giữ lại khi cả cổng hàng ri(l) và cổng cột cj(l) đều được kích hoạt. Nếu một trong hai cổng bằng 0, phần tử tương ứng trong mặt nạ sẽ bằng 0.

Cuối cùng, mặt nạ được áp dụng lên ma trận trọng số gốc thông qua phép nhân từng phần tử (Hadamard product), tạo thành ma trận trọng số hiệu dụng:

W′(l) = W(l) ⊙ M(l)

Trong đó, ⊙ biểu thị phép nhân từng phần tử giữa hai ma trận có cùng kích thước. Những trọng số tương ứng với vị trí mặt nạ bằng 0 sẽ bị triệt tiêu, trong khi các trọng số tại vị trí mặt nạ bằng 1 được giữ nguyên giá trị ban đầu.

Vì vậy, tập tham số của mô hình sau khi áp dụng mặt nạ được biểu diễn như sau:

θ′ = (θ ∖ θM) ∪ {W(l) ⊙ M(l) : W(l) ∈ θM}

Trong đó, θ ∖ θM biểu thị các tham số nằm ngoài tập ma trận được lựa chọn để điều khiển và được giữ nguyên; các ma trận thuộc θM được thay thế bằng phiên bản đã áp dụng mặt nạ.

Tóm lại, cơ chế này cho phép CRAMER điều chỉnh mô hình nền Transformer đã đóng băng mà không cần cập nhật trực tiếp toàn bộ trọng số. Thông qua việc lựa chọn các cổng nhị phân thưa và kết hợp cổng hàng–cột, mô hình có thể chọn lọc những nhóm trọng số cần được giữ lại theo từng yêu cầu ngôn ngữ tự nhiên, trong khi các tham số còn lại vẫn được bảo toàn.

#### 5.3.5 Hàm mục tiêu huấn luyện: Tổn thất dự đoán và điều chuẩn KL

Xuất phát từ góc nhìn cận dưới biến phân (Evidence Lower Bound – ELBO), CRAMER xây dựng hàm mục tiêu nhằm kết hợp giữa khả năng dự đoán item tiếp theo và cơ chế điều chuẩn độ thưa của các cổng điều khiển. Cơ sở biến phân được trình bày trong Mục 3.2, với các Phương trình (4)–(5); phần suy dẫn toán học chi tiết được bổ sung trong Phụ lục A, Phương trình (A.1)–(A.3) (Su et al., 2026, Section 3.2, Eqs. 4–5; Appendix A, Eqs. A.1–A.3).

Từ cơ sở đó, tác giả đề xuất hàm mục tiêu thay thế (surrogate objective) trong Phương trình (6) và Phương trình (A.6):

L(ϕ) = (1 / |U|) ∑u∈U [ ℓ(îT+1*(u), iT+1(u)) + λ ⋅ DKL(Qϕ ∥ p)(1 / d) ]    (6)

Trong đó, hàm mục tiêu bao gồm hai thành phần chính:

Tổn thất dự đoán (Predictive Loss) ℓ(îT+1*, iT+1): Thành phần đánh giá sai lệch giữa item được mô hình dự đoán và item thực tế tiếp theo. Việc tính toán được thực hiện trên mô hình hiệu dụng có tham số θ′, tức mô hình nền sau khi áp dụng mặt nạ điều khiển theo yêu cầu. Thành phần này bảo đảm CRAMER vẫn duy trì mục tiêu cốt lõi là dự đoán chính xác tương tác tiếp theo của người dùng (Su et al., 2026, Section 3.2, Eq. 6).

Điều chuẩn KL (KL Regularization): Thành phần này kiểm soát phân phối của các cổng điều khiển, khuyến khích mô hình tạo ra những mặt nạ thưa và phù hợp với ngân sách kích hoạt đã xác định. Cụ thể, CRAMER sử dụng xấp xỉ hậu nghiệm Bernoulli trường trung bình (mean-field Bernoulli approximation):

Qϕ(m) = ∏i=1dπimi(1 − πi)1−mi,    πi = σ(zi)    (A.4)

Trong đó, πi là xác suất kích hoạt của cổng thứ i, được xác định thông qua hàm sigmoid σ áp dụng lên logit zi. Phân phối này được sử dụng để tính toán thành phần KL một cách giải tích.

Đồng thời, CRAMER thiết lập phân phối tiên nghiệm p(m) dưới dạng Bernoulli phân tích thành tích, trong đó xác suất mở cổng được đặt bằng tỷ lệ cổng mở theo ngân sách cứng:

p(m) = ∏i=1dπ0mi(1 − π0)1−mi,    π0 = k / d    (A.2)

Việc lựa chọn π0 giúp xác suất mở cổng trong phân phối tiên nghiệm phù hợp với tỷ lệ kích hoạt mục tiêu của cơ chế Top-k. Nhờ hai phân phối trên, khoảng cách KL có thể được tính dưới dạng đóng:

DKL(Qϕ ∥ p) = ∑i=1d [ πi log(πi / π0) + (1 − πi) log((1 − πi) / (1 − π0)) ]    (A.5)

Để tránh giá trị KL tăng theo số chiều điều khiển d, CRAMER chuẩn hóa thành phần này bằng cách chia cho d, đồng thời sử dụng hệ số λ để điều chỉnh mức độ ảnh hưởng của điều chuẩn đối với toàn bộ hàm mục tiêu (Su et al., 2026, Appendix A, Eqs. A.2, A.4–A.6).

Lưu ý về bản chất của hàm mục tiêu: Mặc dù được xây dựng từ góc nhìn ELBO, hàm mục tiêu của CRAMER không phải là một ELBO được tối ưu hóa nghiêm ngặt. Nguyên nhân là cơ chế truyền xuôi sử dụng mặt nạ nhị phân cứng k-hot từ Gumbel–Top-k, trong khi thành phần KL được tính dựa trên giả định các cổng Bernoulli độc lập. Vì vậy, tác giả xem đây là một hàm mục tiêu thay thế lấy cảm hứng từ biến phân (variationally inspired surrogate objective), trong đó KL chủ yếu đóng vai trò điều chuẩn độ thưa cho bộ điều khiển (Su et al., 2026, Section 3.2; Appendix A; Appendix C.1).

#### 5.3.6 Quy trình huấn luyện và suy luận

##### 5.3.6.1 Quy trình huấn luyện

CRAMER áp dụng chiến lược huấn luyện trong đó toàn bộ tham số của mô hình nền gợi ý tuần tự (θ) được giữ cố định (frozen backbone). Thay vì cập nhật trực tiếp mô hình nền, quá trình tối ưu chỉ tập trung vào mô-đun chuyển yêu cầu thành mặt nạ, bao gồm ma trận Wproj và vector bias bproj của lớp chiếu, cùng với tập con tham số bộ mã hóa yêu cầu (ϕt) nếu chế độ tinh chỉnh được kích hoạt. Cách thiết kế này giúp bảo toàn tri thức đã học của mô hình nền và giảm chi phí huấn luyện (Su et al., 2026, Section 3.4; Appendix C.3).

Một thách thức trong quá trình tối ưu là bước lấy mẫu Gumbel–Top-k tạo ra vector cổng nhị phân rời rạc m. Do phép lựa chọn rời rạc này không cho phép truyền gradient thông thường, CRAMER sử dụng bộ ước lượng truyền thẳng (Straight-Through Estimator – STE) để hỗ trợ tối ưu đầu cuối.

Cụ thể, STE kết hợp hai cơ chế trong cùng quá trình huấn luyện:

Ở lượt truyền xuôi (Forward Pass): Mô hình sử dụng các cổng nhị phân cứng k-hot được lấy mẫu bằng Gumbel–Top-k. Trong cấu hình shared = 0, việc lấy mẫu cổng được thực hiện riêng cho từng mẫu trong batch, thay vì sử dụng chung một vector cổng cho toàn bộ batch.

Ở lượt truyền ngược (Backward Pass): Thay vì truyền gradient qua thao tác lựa chọn rời rạc, CRAMER sử dụng một dạng nới lỏng liên tục (continuous relaxation) dựa trên Softmax có điều khiển nhiệt độ. Vector nới lỏng được tính như sau:

vi = exp(zi / τ) / ∑j=1d exp(zj / τ),    τ > 0

Trong đó, zi là logit của cổng thứ i, còn τ là tham số nhiệt độ (temperature) điều khiển mức độ phân bố của các giá trị Softmax. Nhiệt độ cao tạo phân phối mềm hơn, trong khi nhiệt độ thấp làm phân phối tập trung hơn vào các chiều có logit lớn. Nhờ STE, gradient được truyền qua biểu diễn mềm v ở lượt truyền ngược, trong khi lượt truyền xuôi vẫn sử dụng mặt nạ nhị phân cứng m (Su et al., 2026, Section 3.4; Appendix C.3).

Để điều chỉnh mức độ mềm của phép xấp xỉ trong quá trình huấn luyện, CRAMER áp dụng lịch giảm nhiệt độ (temperature annealing) theo hàm cô-sin, đưa τ từ 0,7 xuống 0,3. Việc giảm nhiệt độ theo thời gian giúp quá trình tối ưu bắt đầu với phân phối mềm, sau đó dần tập trung hơn vào những cổng có logit cao. Thiết lập này được trình bày trong Phụ lục B.3 và Hình 8 (Su et al., 2026, Appendix B.3, Figure 8).

Ngoài ra, cấu hình shared = 0 và ảnh hưởng của việc chia sẻ cổng giữa các mẫu trong batch được phân tích trong Phụ lục B.4, Hình 7 (Su et al., 2026, Appendix B.4, Figure 7).

##### 5.3.6.2 Quy trình suy luận

Sau khi hoàn tất huấn luyện, CRAMER sử dụng cơ chế lựa chọn cổng xác định thay vì lấy mẫu ngẫu nhiên. Cụ thể, mô hình loại bỏ nhiễu Gumbel và áp dụng trực tiếp phép chọn Top-k trên vector logit z để xác định chính xác k cổng được kích hoạt.

Vector cổng thu được được phân rã thành các cổng hàng và cột, từ đó xây dựng mặt nạ tương ứng cho những ma trận trọng số đã lựa chọn. Các mặt nạ này được áp dụng lên mô hình nền đã đóng băng để tạo thành mô hình hiệu dụng θ′. Cuối cùng, mô hình thực hiện một lượt truyền xuôi (forward pass) trên mô hình đã áp mặt nạ để tính điểm và đưa ra danh sách item được gợi ý.

Như vậy, ở giai đoạn suy luận, CRAMER không cần lấy mẫu Gumbel hay cập nhật lại tham số của mô hình nền. Việc chuyển yêu cầu thành mặt nạ và thực hiện một lượt truyền xuôi giúp giảm chi phí bổ sung khi xử lý từng yêu cầu mới (Su et al., 2026, Appendix A, phần Inference).

---

## 29. 5.4 CRAMER — Experiments

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.kbup4fqn8sbe)

ĐẦU MỤC CẦN VIẾT

5.4 CRAMER — Experiments: Các baseline request-aware, dataset, metric, controllability, cross-domain adaptation, runtime/VRAM; nêu Table/Figure gốc và đánh đổi.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

5.4. CRAMER — Experiments

### 5.4.1. Thiết lập thực nghiệm

Bộ dữ liệu sau tiền xử lý (Bảng 4): ba bộ dữ liệu lớn được lấy mẫu giảm do giới hạn tính toán; văn bản yêu cầu được ghép từ 3 tương tác liền trước; tập Amazon chỉ giữ các đánh giá ≥ 4,0.

| Dataset | #Items | #Inters | Average Chars |
| --- | --- | --- | --- |
| ReDial | 5207 | 36460 | 112.84 |
| KuaiSAR | 174895 | 260243 | 124.63 |
| Beauty | 44977 | 122485 | 226.85 |
| CDs&Vinyl | 76368 | 141213 | 973.21 |

- ReDial (hội thoại gợi ý phim): 5.207 item; 36.460 tương tác; trung bình 112,84 ký tự/yêu cầu.

- KuaiSAR (video ngắn kết hợp tìm kiếm và gợi ý): 174.895 item; 260.243 tương tác; trung bình 124,63 ký tự/yêu cầu.

- Amazon Beauty (thương mại điện tử): 44.977 item; 122.485 tương tác; trung bình 226,85 ký tự/yêu cầu.

- Amazon CDs&Vinyl (âm nhạc/đĩa nhạc): 76.368 item; 141.213 tương tác; trung bình 973,21 ký tự/yêu cầu.

Mô hình nền đóng băng: SASRec và BERT4Rec được huấn luyện theo cấu hình mặc định của RecBole v1.2.1.

Bốn phương pháp đối sánh có xét yêu cầu: Query-SeqRec (He và cộng sự, 2022), BLaIR (Hou và cộng sự, 2024), LLM-ESR (Liu và cộng sự, 2024) và REARANK (Zhang và cộng sự, 2025).

Độ đo và giao thức: HR@k, NDCG@k và MRR@k với k ∈ {10, 20}. Đánh giá giữ lại tương tác cuối (leave-one-out), lấy ngẫu nhiên 100 item âm cho mỗi item dương đúng, báo cáo trung bình của 5 lần chạy và dùng kiểm định t theo cặp có hiệu chỉnh Benjamini–Hochberg (BH, FDR = 0,05) trên 48 cấu hình.

### 5.4.2. Hiệu năng tổng thể và khả năng thích ứng đa miền

CRAMER vượt cả 4 phương pháp đối sánh trên 4 miền dữ liệu và 2 mô hình nền, đồng thời cải thiện có ý nghĩa thống kê so với phương pháp đối sánh mạnh nhất ở 41/48 trường hợp (85,42%) sau hiệu chỉnh BH (Bảng 1). Một số kết quả NDCG@10 nổi bật (Bảng 1):

- SASRec: ReDial: 0,373 (gốc) → 0,414 (REARANK) → 0,428* (CRAMER); KuaiSAR: 0,346 → 0,409 (REARANK) → 0,436* (CRAMER, HR@20 đạt 0,748*); Beauty: 0,385 → 0,474 (REARANK) → 0,489* (CRAMER); CDs&Vinyl: 0,398 → 0,454 (REARANK) → 0,472* (CRAMER).

- BERT4Rec: ReDial: 0,355 → 0,427 (LLM-ESR) → 0,451* (CRAMER, HR@10 đạt 0,580*); KuaiSAR: 0,366 → 0,416 (REARANK) → 0,434* (CRAMER); Beauty: 0,331 → 0,379 (REARANK) → 0,396* (CRAMER); CDs&Vinyl: 0,300 → 0,438 (LLM-ESR) → 0,487* (CRAMER).

Khả năng thích ứng đa miền. CRAMER hoạt động nhất quán trên bốn miền khác biệt rõ rệt về mật độ và độ dài ngôn ngữ yêu cầu (113–973 ký tự), không cần thay đổi kiến trúc khung. Cấu hình tối ưu (Bảng 5) thích ứng theo quy mô miền ρ: với dữ liệu nhỏ (ReDial), cấu hình ưu tiên độ thưa cao hơn (ρ = 0,15–0,20; λ_KL^WO = 0,3–0,4; phạm vi đơn hoặc FFNs; tinh chỉnh lớp cuối của RoBERTa); với dữ liệu lớn/giàu thông tin (KuaiSAR, CDs&Vinyl), cấu hình ưu tiên ρ = 0,05–0,10, λ_KL^WO = 0,1–0,2, phạm vi kết hợp FFNs + và tinh chỉnh toàn bộ ModernBERT. Cần lưu ý rằng bài báo chứng minh khả năng thích ứng đa miền bằng cách đánh giá riêng trên từng miền; chưa thử nghiệm chuyển giao zero shot trực tiếp giữa các miền. Ở cấp người dùng (Phụ lục B.8, Bảng 9–10), trên 5 người dùng CDs&Vinyl, CRAMER đạt thứ hạng trung bình của item đúng tốt nhất ở cả 5/5 trường hợp (4,2–14,2 với SASRec; 5,2–12,0 với BERT4Rec).

### 5.4.3. Khả năng điều khiển và diễn giải mặt nạ

Thử nghiệm trên 100 người dùng ReDial với 6 loại yêu cầu nhắm đến thể loại tình cảm cho thấy tỷ lệ phim tình cảm trong top-10 dịch chuyển đúng hướng ngữ nghĩa so với mốc không có yêu cầu (Avg = 0,286; Var = 0,0218):

- Khẳng định rõ ràng (“I'd like a romantic comedy”): 0,432 (Var = 0,0244); khẳng định mơ hồ: 0,345 (Var = 0,0253); khẳng định dùng từ hiếm: 0,312 (Var = 0,0371).

- Phủ định rõ ràng (“Please avoid romantic movies”): 0,135 (Var = 0,0187); phủ định mơ hồ: 0,204 (Var = 0,0198); phủ định dùng từ hiếm: 0,253 (Var = 0,0389).

Phương sai tăng nhẹ với yêu cầu dùng từ hiếm nhưng vẫn ở mức kiểm soát được, cho thấy mặt nạ tạo ra dịch chuyển ngữ nghĩa nhất quán và có thể diễn giải.

### 5.4.4. Hiệu quả tính toán (runtime/VRAM) và khả năng mở rộng

| Mô hình / phương pháp | Thời gian suy luận (s/batch) | Bộ nhớ GPU (MiB) | Chênh lệch thời gian | Chênh lệch bộ nhớ |
| --- | --- | --- | --- | --- |
| SASRec gốc | 0,033 | 2.024,1 | Gốc (0,000) | Gốc (+0,0) |
| SASRec + CRAMER | 0,051 | 3.379,7 | +0,018 | +1.355,6 |
| SASRec + LLM-ESR | 0,049 | 3.260,3 | +0,016 | +1.236,2 |
| SASRec + Query-SeqRec | 0,054 | 3.611,6 | +0,021 | +1.587,5 |
| SASRec + BLaIR | 0,062 | 3.149,5 | +0,029 | +1.125,4 |
| SASRec + REARANK | 9,289 | 11.848,8 | +9,256 | +9.824,7 |
| BERT4Rec gốc | 0,038 | 2.119,6 | Gốc (0,000) | Gốc (+0,0) |
| BERT4Rec + CRAMER | 0,059 | 3.527,7 | +0,021 | +1.408,1 |
| BERT4Rec + LLM-ESR | 0,056 | 3.494,9 | +0,018 | +1.375,3 |
| BERT4Rec + Query-SeqRec | 0,061 | 3.740,0 | +0,023 | +1.620,4 |
| BERT4Rec + BLaIR | 0,065 | 3.222,2 | +0,027 | +1.102,6 |
| BERT4Rec + REARANK | 9,222 | 11.532,1 | +9,184 | +9.412,5 |

Mở rộng độ sâu BERT4Rec trên KuaiSAR từ 4 → 6 → 8 → 10 lớp (Bảng 7): CRAMER cải thiện NDCG@10 ở mọi độ sâu (10 lớp: 0,385 → 0,462). Đồng thời, tỷ lệ chi phí bổ sung tương đối giảm khi mô hình sâu hơn: tỷ lệ thời gian giảm từ 55,3% xuống 41,5%; tỷ lệ bộ nhớ GPU giảm từ 66,4% xuống 43,7%. Kết quả này phù hợp với thiết kế cổng hàng–cột có độ phức tạp tăng tuyến tính thay vì bậc hai.

### 5.4.5. Phân tích độ nhạy và các đánh đổi thực nghiệm

Độ thưa so với năng lực nền (Hình 2): Khoảng ρ ≈ 0,10 cân bằng tốt; ρ quá nhỏ làm tín hiệu điều khiển yếu, còn quá lớn làm giảm năng lực biểu diễn nền.

Năng lực PLM so với chi phí (Hình 3, Bảng 8): Với họ BERT (Tiny < Mini < Medium < Base), NDCG@10 tăng đơn điệu nghiêm ngặt trên cả 4 bộ dữ liệu (xác suất ngẫu nhiên 1/24 ≈ 0,0417 cho mỗi bộ), cho thấy CRAMER hưởng lợi trực tiếp từ bộ mã hóa mạnh hơn.

Lấy mẫu riêng từng mẫu so với dùng chung batch (Hình 7): shared = 0 vượt trội hoàn toàn so với shared = 1; phần thời gian tiết kiệm được khi dùng chung không bù được suy giảm chất lượng.

Đánh đổi của giao thức thực nghiệm: Kết quả chủ yếu dựa trên lấy mẫu 100 mẫu âm và dữ liệu đã giảm mẫu; văn bản yêu cầu được ghép từ 3 tương tác trước. Vì vậy, cần thận trọng khi ngoại suy trực tiếp sang full-ranking trên toàn bộ danh mục hoặc sang truy vấn hội thoại tự do trong thực tế.

---

## 30. 5.5 Liên hệ & đánh đổi

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.wsbh38szad2z)

ĐẦU MỤC CẦN VIẾT

5.5 Liên hệ & đánh đổi: Quan hệ CRAMER với SASRec/BERT4Rec history-only và TIGER generative retrieval; tổng hợp giả định, giới hạn và khả năng kết hợp.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

#### 5.5. So sánh CRAMER với các hướng tiếp cận liên quan

##### 5.5.1. CRAMER và các backbone history-only: SASRec, BERT4Rec

CRAMER không thay thế SASRec (Kang & McAuley, 2018) hay BERT4Rec (Sun et al., 2019), mà bổ sung một lớp điều khiển tại thời điểm suy luận trên các backbone Transformer đã được huấn luyện. SASRec sử dụng self-attention một chiều (causal self-attention), trong khi BERT4Rec sử dụng Transformer hai chiều với mục tiêu huấn luyện Cloze nhằm mã hóa sở thích của người dùng từ lịch sử tương tác 〔công thức gốc trong Google Docs〕.

CRAMER giữ cố định các tham số của backbone 〔công thức gốc trong Google Docs〕, đồng thời sử dụng yêu cầu tức thời 〔công thức gốc trong Google Docs〕 để điều tiết có chọn lọc các luồng tính toán trong Feed-Forward Network (FFN) và ma trận 〔công thức gốc trong Google Docs〕. Cách tiếp cận này giúp bảo toàn tri thức đã học từ lịch sử tương tác, trong khi vẫn cho phép điều chỉnh kết quả gợi ý theo ý định hiện tại của người dùng. Hiệu quả của phương pháp được đánh giá trên cả hai backbone SASRec và BERT4Rec (Su et al., 2026, Tables 1 and 10).

##### 5.5.2. CRAMER và TIGER

CRAMER và TIGER (Rajput et al., 2023) tập trung vào hai vấn đề khác nhau trong hệ thống gợi ý:

| Mô hình | Trục trọng tâm | Cơ chế chính | Ưu thế và giới hạn |
| --- | --- | --- | --- |
| TIGER | Biểu diễn item và truy xuất | Mã hóa item thành Semantic ID phân cấp bằng RQ-VAE, sau đó sử dụng kiến trúc Transformer encoder–decoder để sinh Semantic ID tự hồi quy kết hợp beam search. | Hướng đến khả năng truy xuất item mới và item ít tương tác nhờ thông tin ngữ nghĩa. Tuy nhiên, khả năng điều khiển trực tiếp danh sách gợi ý theo yêu cầu ngôn ngữ tức thời không phải trọng tâm thiết kế. |
| CRAMER | Điều khiển theo yêu cầu tức thời | Giữ backbone SASRec/BERT4Rec đóng băng và điều chỉnh đường tính toán thông qua cơ chế mặt nạ có điều kiện theo yêu cầu ngôn ngữ tại thời điểm suy luận. | Cho phép điều hướng kết quả gợi ý theo ý định hiện tại với chi phí tính toán bổ sung thấp. Tuy nhiên, không tự mở rộng khả năng truy xuất sang các item mới nằm ngoài phạm vi hỗ trợ của backbone. |

Trong thiết lập thực nghiệm được báo cáo, CRAMER bổ sung khoảng 0,018–0,021 giây vào thời gian suy luận (Su et al., 2026). Như vậy, hai phương pháp có thể bổ trợ nhau về mặt mục tiêu: TIGER tập trung vào biểu diễn và truy xuất item, trong khi CRAMER tập trung vào khả năng điều khiển danh sách gợi ý theo yêu cầu tức thời.

##### 5.5.3. Giả định, giới hạn và đánh đổi của CRAMER

Giả định thiết kế

- Backbone là Transformer đã được huấn luyện tốt và có đủ độ dư thừa trong FFN và attention để cơ chế mặt nạ hàng–cột có thể điều tiết các luồng tính toán.

- Backbone được đóng băng trong quá trình điều khiển, nhưng mô-đun chuyển đổi yêu cầu thành mặt nạ 〔công thức gốc trong Google Docs〕 vẫn cần được huấn luyện trước trên dữ liệu gồm lịch sử tương tác, yêu cầu và item đích.

- CRAMER hướng đến mức điều chỉnh vừa phải (moderate adjustment), cân bằng giữa yêu cầu hiện tại và sở thích dài hạn thay vì ghi đè hoàn toàn hồ sơ người dùng (Su et al., 2026, Impact Statement).

Giới hạn và đánh đổi

- Cold-start item: Backbone SASRec/BERT4Rec vẫn dựa trên biểu diễn item đã học trong quá trình huấn luyện. Vì vậy, CRAMER không tự giải quyết vấn đề mở rộng khả năng gợi ý sang những item mới chưa được backbone hỗ trợ (Kang & McAuley, 2018; Sun et al., 2019).

- Phụ thuộc PLM và cách diễn đạt yêu cầu: Hiệu năng điều khiển phụ thuộc vào năng lực biểu diễn ngữ nghĩa của Pre-trained Language Model (PLM). Các thực nghiệm cho thấy sự thay đổi về PLM ảnh hưởng đến hiệu quả của CRAMER (Su et al., 2026, Table 8). Ngoài ra, những yêu cầu sử dụng từ ngữ hiếm có thể làm tăng phương sai của phân phối gợi ý (Su et al., 2026, Table 3).

- Khoảng cách với triển khai thực tế: Thiết lập thực nghiệm sử dụng 100 mẫu âm, dữ liệu giảm mẫu (downsampled data) và yêu cầu proxy được tạo từ ba tương tác trước đó của người dùng (Su et al., 2026, Appendix B.1). Do đó, kết quả chưa phản ánh đầy đủ kịch bản triển khai với toàn bộ danh mục item và yêu cầu ngôn ngữ thực tế.

- Xung đột ý định: Khi yêu cầu ngắn hạn mâu thuẫn với lợi ích dài hạn của người dùng, hệ thống cần cân nhắc cơ chế bảo vệ nhằm tránh việc điều chỉnh quá mức, làm suy giảm chất lượng gợi ý tổng thể (Su et al., 2026, Impact Statement).

##### 5.5.4. Hướng kết hợp và nghiên cứu tiếp theo

Các hướng dưới đây là những giả thuyết nghiên cứu mở, được đề xuất dựa trên đặc điểm kiến trúc của các phương pháp liên quan; chúng chưa được kiểm chứng thực nghiệm trong công trình gốc.

- CRAMER kết hợp TIGER: Có thể khảo sát việc áp dụng cơ chế mặt nạ hàng–cột lên các khối FFN và attention của backbone TIGER. Mục tiêu giả định là kết hợp khả năng truy xuất item dựa trên Semantic ID của TIGER với khả năng điều khiển theo yêu cầu ngôn ngữ của CRAMER (Rajput et al., 2023; Su et al., 2026).

- CRAMER kết hợp FENRec: Có thể khảo sát việc sử dụng tín hiệu học từ FENRec để huấn luyện backbone tuần tự, sau đó đóng băng backbone và tích hợp CRAMER tại thời điểm suy luận. FENRec tập trung vào khai thác thông tin tương lai trong quá trình học biểu diễn tuần tự (Huang et al., 2025). Việc kết hợp hai phương pháp có thể mở ra hướng nghiên cứu về khả năng điều khiển mô hình gợi ý trên backbone được huấn luyện với tín hiệu dự đoán phong phú hơn.

---

## 31. 06. Thực nghiệm & so sánh

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.hatmq4fzugh5)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 32. 6.1 Metrics & protocol

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.2jg3f636l45z)

6.1

### 6.1. Metrics & Protocol / Các chỉ số và quy trình đánh giá

#### 6.1.1. Evaluation Metrics / Các chỉ số đánh giá

Trong hệ thống Sequential Recommendation, việc đánh giá mô hình không chỉ quan tâm đến khả năng dự đoán đúng Item tiếp theo mà còn xem xét chất lượng sắp xếp các sản phẩm trong danh sách đề xuất.

Các chỉ số đánh giá Top-K được sử dụng để xác định liệu sản phẩm mục tiêu có xuất hiện trong danh sách đề xuất hay không, tỷ lệ sản phẩm liên quan được tìm thấy và vị trí xuất hiện của chúng.

Bốn chỉ số được trình bày trong phần này gồm Hit Ratio@K (HR@K), Recall@K, Normalized Discounted Cumulative Gain@K (NDCG@K) và Mean Reciprocal Rank@K (MRR@K).

Trong đó, bài báo FENRec sử dụng HR@K và NDCG@K để đánh giá hiệu năng mô hình, còn Recall@K và MRR@K được bổ sung nhằm trình bày các phương pháp đánh giá phổ biến khác trong hệ thống gợi ý.

##### 1. Hit Ratio@K (HR@K)

Hit Ratio@K đánh giá khả năng mô hình đưa được ít nhất một sản phẩm liên quan vào Top-K sản phẩm được đề xuất hay không.

Nếu sản phẩm mục tiêu xuất hiện trong Top-K thì kết quả được tính là 1 (Hit). Ngược lại, nếu không xuất hiện thì kết quả được tính là 0.

Công thức:

HR@K = (1 / |U|) × Σᵤ∈ᵁ I(rankᵤ ≤ K)

Trong đó:

- (U): Tập người dùng được đánh giá.

- (|U|): Tổng số người dùng.

- (rankᵤ): Vị trí của sản phẩm mục tiêu trong danh sách đề xuất của người dùng (u).

- (K): Số lượng sản phẩm được xét.

- (I(·)): Hàm chỉ thị, nhận giá trị 1 nếu điều kiện đúng và 0 nếu điều kiện sai.

Ý nghĩa:

- HR@K cao: Mô hình có khả năng đưa sản phẩm mục tiêu vào Top-K tốt hơn.

- HR@K thấp: Nhiều sản phẩm mục tiêu không xuất hiện trong danh sách Top-K.

HR@K chủ yếu quan tâm đến việc tìm thấy sản phẩm mục tiêu, không đánh giá chi tiết vị trí của sản phẩm đó trong danh sách đề xuất.

##### 2. Recall@K

Recall@K đo lường tỷ lệ sản phẩm có liên quan được mô hình đề xuất thành công trong Top-K so với tổng số sản phẩm thực tế có liên quan.

Công thức:

Recall@K = (1 / |U|) × Σᵤ∈ᵁ (|Rᵤ ∩ Lᵤᴷ| / |Rᵤ|)

Trong đó:

- (Rᵤ): Tập Item thực tế có liên quan đến người dùng (u).

- (Lᵤᴷ): Danh sách K Item được đề xuất.

- (|Rᵤ ∩ Lᵤᴷ|): Số Item liên quan xuất hiện trong Top-K.

- (|Rᵤ|): Tổng số Item thực tế có liên quan của người dùng.

Ý nghĩa:

- Recall@K cao: Mô hình tìm được tỷ lệ lớn các sản phẩm liên quan.

- Recall@K thấp: Mô hình bỏ sót nhiều sản phẩm mà người dùng thực sự quan tâm.

Phân biệt HR@K và Recall@K:

- HR@K chỉ quan tâm có ít nhất một sản phẩm liên quan xuất hiện trong Top-K hay không.

- Recall@K quan tâm đến tỷ lệ sản phẩm liên quan được tìm thấy trong Top-K.

##### 3. Normalized Discounted Cumulative Gain@K (NDCG@K)

NDCG@K đánh giá chất lượng xếp hạng sản phẩm trong danh sách đề xuất. Chỉ số này xem xét cả mức độ liên quan của sản phẩm và vị trí xuất hiện của chúng.

Để tính NDCG@K, cần xác định hai thành phần:

Discounted Cumulative Gain (DCG@K):

DCG@K = Σᵣ₌₁ᴷ [(2ʳᵉˡʳ − 1) / log₂(r + 1)]

Trong đó:

- (r): Vị trí của sản phẩm trong danh sách đề xuất.

- (relᵣ): Mức độ liên quan của sản phẩm tại vị trí (r).

- (K): Số lượng sản phẩm được xét.

Hệ số giảm dần theo vị trí được sử dụng để ưu tiên những sản phẩm liên quan xuất hiện ở đầu danh sách.

Ideal Discounted Cumulative Gain (IDCG@K):

IDCG@K là giá trị DCG@K lý tưởng, được tính khi các sản phẩm liên quan được sắp xếp theo thứ tự tốt nhất có thể.

Công thức NDCG@K:

NDCG@K = DCG@K / IDCG@K

Khi đánh giá trên nhiều người dùng, NDCG@K được tính riêng cho từng người dùng và lấy giá trị trung bình:

NDCG@K = (1 / |U|) × Σᵤ∈ᵁ [DCGᵤ@K / IDCGᵤ@K]

Trong đó:

- (DCGᵤ@K): Giá trị DCG của người dùng (u).

- (IDCGᵤ@K): Giá trị DCG lý tưởng của người dùng (u).

Ý nghĩa:

- NDCG@K cao: Các sản phẩm liên quan được xếp ở vị trí cao hơn trong danh sách đề xuất.

- NDCG@K thấp: Các sản phẩm liên quan xuất hiện ở vị trí thấp hoặc không được đưa vào Top-K.

NDCG@K có giá trị từ 0 đến 1 khi mức độ liên quan không âm và IDCG khác 0. Giá trị càng gần 1 thể hiện chất lượng xếp hạng càng tốt.

Trong bài báo FENRec, NDCG@K được sử dụng để đánh giá khả năng xếp hạng sản phẩm cùng với HR@K.

##### 4. Mean Reciprocal Rank@K (MRR@K)

MRR@K đánh giá vị trí xuất hiện của sản phẩm liên quan đầu tiên trong danh sách đề xuất.

Công thức:

MRR@K = (1 / |U|) × Σᵤ∈ᵁ [I(rankᵤ ≤ K) / rankᵤ]

Trong đó:

- (U): Tập người dùng được đánh giá.

- (rankᵤ): Vị trí của sản phẩm liên quan đầu tiên trong danh sách đề xuất.

- (K): Số lượng sản phẩm được xét.

- (I(·)): Hàm chỉ thị, nhận giá trị 1 nếu sản phẩm liên quan xuất hiện trong Top-K và 0 nếu không.

Nếu không tìm thấy sản phẩm liên quan trong Top-K thì Reciprocal Rank của người dùng được tính bằng 0.

Ý nghĩa:

- MRR@K cao: Sản phẩm liên quan thường xuất hiện ở những vị trí đầu tiên.

- MRR@K thấp: Sản phẩm liên quan thường xuất hiện ở vị trí thấp hoặc không xuất hiện trong Top-K.

#### 6.1.2. Example Calculation / Ví dụ tính toán

Để hiểu rõ hơn cách tính các chỉ số, giả sử có ba người dùng được đánh giá. Mỗi người dùng có một sản phẩm mục tiêu và mô hình tạo ra danh sách sản phẩm được xếp hạng theo điểm dự đoán.

Chọn (K=5).

Dữ liệu ví dụ:

| Người dùng | Vị trí Target Item | Có trong Top-5 |
| --- | --- | --- |
| User A | 2 | Có |
| User B | 6 | Không |
| User C | 1 | Có |

##### 1. Tính HR@5

- User A: Target Item ở vị trí 2, nhận giá trị 1.

- User B: Target Item ở vị trí 6, nhận giá trị 0.

- User C: Target Item ở vị trí 1, nhận giá trị 1.

HR@5 = (1 + 0 + 1) / 3 = 0.6667

##### 2. Tính Recall@5

Vì mỗi người dùng chỉ có một Target Item nên Recall@5 bằng HR@5.

Recall@5 = (1 + 0 + 1) / 3 = 0.6667

##### 3. Tính NDCG@5

Với một sản phẩm mục tiêu có nhãn liên quan bằng 1, NDCG của từng người dùng được tính:

NDCGᵤ@5 = 1 / log₂(rankᵤ + 1), nếu rankᵤ ≤ 5; bằng 0 nếu rankᵤ > 5

Kết quả:

- User A:

NDCGₐ@5 = 1 / log₂(3) ≈ 0.6309

- User B:

NDCGᵦ@5 = 0

- User C:

NDCG꜀@5 = 1 / log₂(2) = 1

NDCG@5 trung bình:

NDCG@5 = (0.6309 + 0 + 1) / 3 ≈ 0.5436

##### 4. Tính MRR@5

- User A: Reciprocal Rank bằng (1/2=0.5).

- User B: Không tìm thấy Target Item trong Top-5, nên bằng 0.

- User C: Reciprocal Rank bằng (1/1=1).

MRR@5 = (0.5 + 0 + 1) / 3 = 0.5

Tổng hợp kết quả:

| Metric | Kết quả |
| --- | --- |
| HR@5 | 0.6667 |
| Recall@5 | 0.6667 |
| NDCG@5 | 0.5436 |
| MRR@5 | 0.5000 |

Nhận xét:

- HR@5 và Recall@5 bằng nhau vì mỗi người dùng chỉ có một sản phẩm mục tiêu.

- NDCG@5 đánh giá thêm vị trí xuất hiện của sản phẩm mục tiêu trong danh sách.

- MRR@5 tập trung vào thứ hạng của sản phẩm liên quan đầu tiên.

#### 6.1.3. Evaluation Protocol / Quy trình đánh giá

Bên cạnh việc lựa chọn các chỉ số đánh giá, cách chia dữ liệu và xây dựng tập Item ứng viên cũng ảnh hưởng đến kết quả đánh giá mô hình Recommendation.

Quy trình đánh giá cần làm rõ hai vấn đề:

- Data Splitting Protocol: Cách chia dữ liệu thành Training, Validation và Test.

- Ranking Protocol: Cách xây dựng tập Item được sử dụng để mô hình xếp hạng.

##### 1. Chronological Split / Chia dữ liệu theo thời gian

Chronological Split là phương pháp chia dữ liệu dựa trên thứ tự thời gian của các tương tác.

Các tương tác của người dùng được sắp xếp theo Timestamp từ cũ đến mới. Sau đó, dữ liệu được phân thành:

- Training Set: Các tương tác được sử dụng để huấn luyện mô hình.

- Validation Set: Các tương tác được sử dụng để lựa chọn mô hình và điều chỉnh siêu tham số.

- Test Set: Các tương tác được sử dụng để đánh giá hiệu năng cuối cùng.

Ví dụ minh họa:

Sᵤ = [A, B, C, D, E, F]

| Tập dữ liệu | Các tương tác |
| --- | --- |
| Training | [A, B, C, D] |
| Validation | [E] |
| Test | [F] |

Ý nghĩa:

- Bảo toàn thứ tự thời gian trong lịch sử tương tác.

- Đảm bảo mô hình được huấn luyện bằng dữ liệu xảy ra trước thời điểm đánh giá.

- Phù hợp với bài toán dự đoán hành vi tiếp theo của người dùng.

##### 2. Leave-one-out Evaluation

Leave-one-out là phương pháp giữ lại tương tác cuối cùng của mỗi người dùng để đánh giá mô hình.

Trong thiết lập có cả Validation và Test, một cách triển khai phổ biến là:

- Interaction cuối cùng được giữ lại làm Test.

- Interaction áp chót được giữ lại làm Validation.

- Những Interaction còn lại được sử dụng cho Training.

Ví dụ:

Sᵤ = [A, B, C, D, E, F]

| Tập dữ liệu | Các tương tác |
| --- | --- |
| Training | [A, B, C, D] |
| Validation | [E] |
| Test | [F] |

Mối quan hệ giữa Chronological Split và Leave-one-out:

- Chronological Split tập trung vào nguyên tắc bảo toàn thứ tự thời gian khi chia dữ liệu.

- Leave-one-out tập trung vào việc giữ lại một hoặc một số tương tác cuối cùng của mỗi người dùng để đánh giá.

Hai phương pháp này có thể kết hợp với nhau. Leave-one-out không đồng nghĩa với việc chia dữ liệu theo một tỷ lệ cố định.

##### 3. Full Ranking và Sampled Candidates

Sau khi chia dữ liệu, mô hình cần xếp hạng các Item ứng viên để đánh giá chất lượng đề xuất.

##### A. Full Ranking / Xếp hạng toàn bộ Item

Full Ranking là phương pháp yêu cầu mô hình tính điểm và xếp hạng trên toàn bộ tập Item trong hệ thống.

Quy trình:

- Mô hình tính điểm dự đoán cho toàn bộ Item.

- Các Item được sắp xếp theo điểm dự đoán từ cao xuống thấp.

- Các chỉ số Top-K được tính trên danh sách đã xếp hạng.

Ưu điểm:

- Đánh giá vị trí của sản phẩm mục tiêu so với toàn bộ tập Item.

- Không phụ thuộc vào việc lựa chọn ngẫu nhiên Negative Items trong bước đánh giá.

- Phản ánh chất lượng xếp hạng trên toàn bộ danh mục sản phẩm được xét.

Hạn chế:

- Chi phí tính toán cao khi số lượng Item trong hệ thống lớn.

- Cần tính điểm trên nhiều Item hơn so với phương pháp Sampled Ranking.

##### B. Sampled Ranking / Xếp hạng trên tập ứng viên lấy mẫu

Sampled Ranking là phương pháp chỉ sử dụng một tập ứng viên nhỏ gồm Item mục tiêu và một số Negative Items được lấy mẫu.

Quy trình:

- Xác định Ground-truth Item.

- Lấy mẫu một số Negative Items mà người dùng chưa tương tác.

- Kết hợp Target Item với các Negative Items để tạo Candidate Pool.

- Mô hình xếp hạng các Item trong Candidate Pool.

- Tính các chỉ số Top-K dựa trên thứ hạng thu được.

Ưu điểm:

- Số lượng Item cần tính điểm ít hơn.

- Có thể giảm chi phí tính toán khi tập sản phẩm rất lớn.

Hạn chế:

- Kết quả phụ thuộc vào số lượng và cách lấy mẫu Negative Items.

- Thứ hạng của Item mục tiêu có thể khác so với khi xếp hạng trên toàn bộ tập Item.

- Kết quả từ các phương pháp sử dụng Candidate Pool khác nhau không nên so sánh trực tiếp nếu không thống nhất quy trình lấy mẫu.

Bảng so sánh:

| Tiêu chí | Full Ranking | Sampled Ranking |
| --- | --- | --- |
| Tập ứng viên | Toàn bộ Item | Một tập Item được lấy mẫu |
| Chi phí tính toán | Cao hơn | Thường thấp hơn |
| Phụ thuộc Negative Sampling khi đánh giá | Không | Có |
| Phạm vi xếp hạng | Toàn bộ tập Item | Tập ứng viên đã chọn |

Phân biệt Negative Sampling trong Training và Candidate Sampling trong Evaluation:

Cần phân biệt hai quá trình này vì chúng có mục đích khác nhau:

- Trong Training, Negative Samples được sử dụng để xây dựng tín hiệu học tương phản (Contrastive Learning).

- Trong Evaluation, Candidate Items là tập sản phẩm mà mô hình cần xếp hạng để tính các chỉ số Top-K.

Do đó, việc sử dụng Negative Sampling trong Training không đồng nghĩa với việc mô hình sử dụng Sampled Ranking trong Evaluation.

#### 6.1.4. Evaluation Protocol trong bài báo FENRec

Trong bài báo Future Sight and Tough Fights: Revolutionizing Sequential Recommendation with FENRec, tác giả sử dụng hai chỉ số chính để đánh giá hiệu năng mô hình:

- Hit Ratio@K (HR@K).

- Normalized Discounted Cumulative Gain@K (NDCG@K).

Các giá trị K được lựa chọn:

K ∈ {5, 10, 20}

Một điểm đáng chú ý là tác giả đánh giá thứ hạng dự đoán trên toàn bộ tập Item (Whole Item Set), tương ứng với Full Ranking thay vì chỉ đánh giá trên một tập Item được lấy mẫu.

Các thiết lập được xác nhận trong bài báo:

| Thành phần | Giá trị |
| --- | --- |
| Metrics | HR@K, NDCG@K |
| K | {5, 10, 20} |
| Ranking Protocol | Full Ranking |
| Candidate Set | Toàn bộ tập Item |
| Datasets | Amazon Sports, Amazon Beauty, Amazon Toys, Yelp |
| Số lần chạy thực nghiệm | 3 lần |
| Cách tổng hợp kết quả | Lấy giá trị trung bình |

Kết luận:

Việc đánh giá mô hình Sequential Recommendation cần xem xét đồng thời các chỉ số Top-K, cách chia dữ liệu và quy trình xếp hạng Item.

Trong bài báo FENRec, tác giả sử dụng HR@K và NDCG@K với K bằng 5, 10 và 20, đồng thời đánh giá trên toàn bộ tập Item. Đây là cơ sở để so sánh hiệu năng của FENRec với các phương pháp đối chứng trên bốn bộ dữ liệu thực nghiệm.

---

## 33. 6.2 Datasets & preprocessing

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.ze89q3t8gvo9)

### 6.2

### 6.2.1 Tổng quan các bộ dữ liệu được sử dụng

- SR thường sử dụng những bộ dữ liệu tương tác người dùng- sản phẩm để đánh giá khả năng dự đoán item tiếp theo

Các thông tin mô tả một bộ dữ liệu bao gồm:

- Number of Users: Tổng số người dùng.

- Number of Items: Tổng số sản phẩm.

- Number of Interactions: Tổng số lượt tương tác giữa người dùng và sản phẩm.

- Average Sequence Length: Độ dài trung bình của chuỗi tương tác của mỗi người dùng.

- Density / Sparsity: Mức độ dày hoặc thưa của ma trận User–Item.

Bảng 1. Thống kê Dataset của BERT4Rec

| Datasets | #users | #items | #actions | Avg. length | Density |
| --- | --- | --- | --- | --- | --- |
| Beauty | 40,226 | 54,542 | 0.35m | 8.8 | 0.02% |
| Steam | 281,428 | 13,044 | 3.5m | 12.4 | 0.10% |
| ML-1m | 6,040 | 3,416 | 1.0m | 163.5 | 4.79% |
| ML-20m | 138,493 | 26,744 | 20m | 144.4 | 0.54% |

Quy đổi từ Density sang Sparsity

| Dataset | Density | Sparsity (quy đổi) |
| --- | --- | --- |
| Beauty | 0.02% | 99.98% |
| Steam | 0.10% | 99.90% |
| ML-1m | 4.79% | 95.21% |
| ML-20m | 0.54% | 99.46% |

Bảng 2. Thống kê Dataset của TIGER

- Bảng thống kê cung cấp số người dùng, số sản phẩm và độ dài chuỗi tương tác trung bình, trung vị.

| Dataset | # Users | # Items | Sequence Length - Mean | Sequence Length - Median |
| --- | --- | --- | --- | --- |
| Beauty | 22,363 | 12,101 | 8.87 | 6 |
| Sports and Outdoors | 35,598 | 18,357 | 8.32 | 6 |
| Toys and Games | 19,412 | 11,924 | 8.63 | 6 |

Bảng 3. Thống kê Dataset của CRAMER

| Dataset | #Items | #Inters | Average Chars |
| --- | --- | --- | --- |
| ReDial | 5207 | 36460 | 112.84 |
| KuaiSAR | 174895 | 260243 | 124.63 |
| Beauty | 44977 | 122485 | 226.85 |
| CDs&Vinyl | 76368 | 141213 | 973.21 |

- #Inters là tổng số tương tác, trong đó mỗi tương tác có kèm một Request.

- Average Chars là số ký tự trung bình của Request, không phải độ dài chuỗi tương tác.

Bảng 4. Thống kê Dataset của FENRec

| Dataset | < 8 | [8, 20) | ≥ 20 |
| --- | --- | --- | --- |
| Sports | 45.8798 | 48.4119 | 48.1976 |
| Beauty | 37.8374 | 42.1797 | 49.4946 |
| Toys | 25.6032 | 25.7388 | 27.3176 |
| Yelp | 34.4817 | 32.8905 | 30.1013 |

### 6.2.2. Data Preprocessing / Quy trình xử lý dữ liệu

Data Preprocessing là quá trình xử lý dữ liệu ban đầu để chuyển các bản ghi tương tác thành dữ liệu phù hợp cho việc huấn luyện và đánh giá mô hình Sequential Recommendation.

Các bước thường liên quan đến việc:

- Lọc người dùng và sản phẩm theo điều kiện của từng nghiên cứu.

- Chuyển dữ liệu đánh giá hoặc hành vi thành Interaction.

- Sắp xếp các tương tác theo Timestamp.

- Xây dựng chuỗi tương tác cho từng người dùng.

- Giới hạn độ dài chuỗi đầu vào nếu mô hình yêu cầu.

Tuy nhiên, các nghiên cứu không sử dụng hoàn toàn cùng một cách tiền xử lý.

#### 1. BERT4Rec

- Sử dụng Amazon Beauty, Steam, MovieLens 1m và MovieLens 20m.

- Chuyển các giá trị Rating hoặc sự hiện diện của Review thành Implicit Feedback bằng giá trị 1, biểu thị người dùng đã tương tác với sản phẩm.

- Gom các bản ghi theo User.

- Sắp xếp các Interaction theo Timestamp để xây dựng chuỗi tương tác.

- Chỉ giữ lại những người dùng có ít nhất 5 Feedback.

Giới hạn Sequence Length:

- ML-1m và ML-20m: Maximum Sequence Length N=200.

- Beauty và Steam: Maximum Sequence Length N=50.

#### 2. TIGER

- Sử dụng Amazon Product Reviews với ba danh mục Beauty, Sports and Outdoors và Toys and Games.

- Dữ liệu gốc chứa Review và Item Metadata, trong khoảng thời gian từ May 1996 đến July 2014.

- Sử dụng lịch sử Review của từng người dùng để xây dựng chuỗi tương tác.

- Sắp xếp các Item theo Timestamp.

- Loại bỏ người dùng có ít hơn 5 Reviews.

- Sử dụng Leave-one-out để đánh giá.

Ngoài ra, trong quá trình Training, tác giả giới hạn lịch sử tương tác đầu vào của mỗi người dùng tối đa 20 Item.

#### 3. CRAMER

Tác giả xử lý bốn Dataset ReDial, KuaiSAR, Beauty và CDs&Vinyl theo một quy trình thống nhất để tạo thành các tệp dữ liệu theo định dạng RecBole.

Quy trình gồm:

- Sắp xếp các Interaction của từng người dùng theo thứ tự thời gian.

- Xây dựng nội dung Request bằng cách kết hợp thông tin từ ba Interaction trước đó, chẳng hạn Title, Content, Category và Search Keyword.

- Các thông tin được lấy từ những Interaction xuất hiện trước Timestamp của Interaction hiện tại.

- Khi không có lịch sử tương tác trước đó, tác giả có thể sử dụng Interaction hiện tại làm phương án thay thế.

Lọc Positive Interactions:

- ReDial và KuaiSAR: Chỉ giữ lại các Interaction tích cực (Positive Interactions).

- Beauty và CDs&Vinyl: Chỉ giữ lại những Interaction có Rating lớn hơn hoặc bằng 4.0.

Downsampling:

Do giới hạn tài nguyên tính toán, tác giả thực hiện Random Downsampling trên ba Dataset KuaiSAR, Beauty và CDs&Vinyl để chỉ sử dụng một phần dữ liệu.

Cuối cùng, các Item và Interaction thỏa mãn điều kiện lọc được giữ lại để tạo thành hai tệp .inter và .item phục vụ Training và Evaluation.

#### 4. FENRec

Trong bài báo FENRec, tác giả sử dụng:

- Amazon Sports.

- Amazon Beauty.

- Amazon Toys.

- Yelp.

Về lựa chọn dữ liệu:

- Ba danh mục Sports, Beauty và Toys được lựa chọn từ Amazon Dataset theo các nghiên cứu trước.

- Đối với Yelp, tác giả sử dụng các bản ghi sau ngày 01/01/2019 theo các nghiên cứu trước đó.

Trong phần Implementation Details, tác giả đặt Maximum User Sequence Length bằng 50 cho các phương pháp. Những chuỗi ngắn hơn được Padding, còn những chuỗi dài hơn được Truncation.

### 6.2.3. Data Splitting / Phương pháp chia tập dữ liệu

Sau khi tiền xử lý, dữ liệu được sử dụng để xây dựng các tập Training, Validation và Test.

Việc chia dữ liệu cần bảo đảm rằng mô hình không sử dụng những thông tin chưa xuất hiện tại thời điểm dự đoán.

Trong những tài liệu hiện có, có hai nghiên cứu mô tả rõ Leave-one-out và một nghiên cứu có nhắc đến Leave-one-out trong phần đánh giá.

#### 1. BERT4Rec – Leave-one-out

Với mỗi người dùng, tác giả thực hiện:

- Interaction cuối cùng được giữ lại làm Test.

- Interaction áp chót được giữ lại làm Validation.

- Những Interaction còn lại được sử dụng cho Training.

Ví dụ:

| Chuỗi ban đầu | Tập dữ liệu |
| --- | --- |
| A, B, C, D | Training |
| E | Validation |
| F | Test |

Cách chia này bảo toàn thứ tự tương tác theo thời gian của từng người dùng.

Candidate Evaluation của BERT4Rec:

Tác giả ghép mỗi Ground Truth Item trong Test với 100 Negative Items được lấy ngẫu nhiên từ những Item người dùng chưa tương tác.

Các Negative Items được lấy mẫu theo Popularity để đảm bảo tính đại diện của phương pháp lấy mẫu.

#### 2. TIGER – Leave-one-out

Tác giả sử dụng quy trình:

| Tập dữ liệu | Cách lấy |
| --- | --- |
| Training | Tất cả Interaction trừ hai Interaction cuối |
| Validation | Interaction áp chót |
| Test | Interaction cuối cùng |

Ngoài ra, độ dài lịch sử của người dùng được giới hạn tối đa 20 Item trong quá trình Training.

### 6.2.4. So sánh tổng hợp các phương pháp xử lý dữ liệu

| Paper | Sắp xếp Timestamp | Lọc User/Interaction | Sequence Limit | Split |
| --- | --- | --- | --- | --- |
| FENRec | Chưa mô tả chi tiết | Chưa mô tả chi tiết | 50 | Chưa xác nhận |
| BERT4Rec | Có | User có ít nhất 5 Feedbacks | 50 hoặc 200 | Leave-one-out |
| CRAMER | Có | Lọc Positive Interaction hoặc Rating ≥ 4.0 | Chưa báo cáo | LOO được nhắc trong Appendix |
| TIGER | Có | User có ít nhất 5 Reviews | 20 trong Training | Leave-one-out |

---

## 34. 6.3 Evidence từng paper

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.lu2til3qf28z)

6.3

6.3.1 Evidence Matrix – BERT4Rec

| Thành phần | Bằng chứng từ bài báo |
| --- | --- |
| Hypothesis / Research Claim | Việc sử dụng Bidirectional Self-Attention cùng Cloze Objective có thể khai thác cả ngữ cảnh bên trái và bên phải của Item cần dự đoán, qua đó cải thiện khả năng học biểu diễn chuỗi tương tác so với các mô hình chỉ sử dụng ngữ cảnh một chiều. |
| Dataset | Amazon Beauty, Steam, MovieLens 1M và MovieLens 20M. |
| Candidate Pool | Mỗi Ground-truth Item được ghép với 100 Negative Items chưa được người dùng tương tác. Negative Items được lấy mẫu theo Popularity. Tổng cộng 101 ứng viên cho mỗi người dùng. |
| Baselines | POP, BPR-MF, NCF, FPMC, GRU4Rec, GRU4Rec+, Caser và SASRec. |
| Metrics | HR@1, HR@5, HR@10, NDCG@5, NDCG@10 và MRR. |
| Results | BERT4Rec đạt kết quả tốt nhất trên cả bốn bộ dữ liệu theo các chỉ số được báo cáo. Mức cải thiện trung bình so với baseline mạnh nhất là 7,24% HR@10, 11,03% NDCG@10 và 11,46% MRR. |
| Ablation | Table 3: So sánh SASRec, BERT4Rec chỉ Mask một Item và BERT4Rec đầy đủ nhằm tách biệt đóng góp của Bidirectional Architecture và Cloze Objective. Table 5: Loại bỏ hoặc thay đổi Positional Embedding, PFFN, Layer Normalization, Residual Connection, Dropout, số Layer và số Attention Heads. |
| Original Evidence | Figure 1: Kiến trúc BERT4Rec và Cloze Task. Figure 2: Heatmap Attention. Table 1: Thống kê Dataset. Table 2: Kết quả so sánh mô hình. Table 3: Phân tích Bidirectionality và Cloze. Table 5: Ablation Study. |

6.3.2 Evidence Matrix – FENRec

| Thành phần | Bằng chứng từ bài báo |
| --- | --- |
| Hypothesis / Research Claim | Các phương pháp Contrastive Learning trước đây chưa tận dụng đầy đủ Subsequent Interactions và thường sử dụng Random Negative Sampling, khiến mô hình bỏ lỡ thông tin về sở thích chi tiết và thiếu Hard Negatives trong các giai đoạn huấn luyện sau. |
| Dataset | Amazon Sports, Amazon Beauty, Amazon Toys và Yelp. Yelp sử dụng các bản ghi sau ngày 01/01/2019. |
| Candidate Pool | Full Ranking: Xếp hạng dự đoán trên toàn bộ tập Item. |
| Baselines | Caser, GRU4Rec, SASRec, LRURec, BSARec, BERT4Rec, MAERec, CL4SRec, CoSeRec, CBiT, DuoRec, ICLRec, ICSRec và MVS. |
| Metrics | HR@5, HR@10, HR@20, NDCG@5, NDCG@10, NDCG@20. |
| Results | FENRec đạt kết quả tốt nhất trong các phương pháp được so sánh trên bốn bộ dữ liệu. Mức cải thiện trung bình so với kết quả tốt thứ hai là 6,34% đối với HIT và 5,99% đối với NDCG. Abstract báo cáo mức cải thiện trung bình 6,16% trên tất cả các chỉ số. |
| Ablation | Table 3: FENRec đầy đủ, FENRec-S (loại bỏ Time-Dependent Soft Labeling) và FENRec-N (loại bỏ Enduring Hard Negatives Incorporation). Loại bỏ một trong hai thành phần đều làm giảm hiệu năng; mức suy giảm khi bỏ Soft Labeling lớn hơn theo nhận xét tổng thể của tác giả. |
| Original Evidence | Figure 1: So sánh Binary Labels và Time-Dependent Soft Labeling. Figure 2: Phân bố Similarity của Hard Negatives. Figure 3: Framework FENRec. Table 1: So sánh với SOTA. Table 2: Tích hợp vào CL4SRec và DuoRec. Table 3: Ablation Study. |

6.3.3 Evidence Matrix – CRAMER

| Thành phần | Bằng chứng từ bài báo |
| --- | --- |
| Hypothesis / Research Claim | Các mô hình Sequential Recommendation thông thường khó thích ứng với những yêu cầu bằng ngôn ngữ tự nhiên xuất hiện tức thời. CRAMER đề xuất sử dụng Request-Aware Masking trên Backbone đã đóng băng để điều chỉnh hành vi đề xuất mà không cần Fine-tune toàn bộ mô hình. |
| Dataset | ReDial, KuaiSAR, Amazon Beauty và Amazon CDs&Vinyl. |
| Candidate Pool | Một Ground-truth Positive Item kết hợp với 100 Negative Items được lấy ngẫu nhiên từ các sản phẩm người dùng chưa tương tác. Tổng cộng 101 ứng viên cho mỗi lượt đánh giá. |
| Baselines | Query-SeqRec, BLaIR, LLM-ESR và REARANK. Thực nghiệm sử dụng hai Backbone là SASRec và BERT4Rec. |
| Metrics | HR@10, HR@20, NDCG@10, NDCG@20, MRR@10 và MRR@20. |
| Results | CRAMER đạt kết quả tốt nhất theo các chỉ số được báo cáo trên các Dataset và Backbone. Sau khi thực hiện Benjamini–Hochberg với FDR = 0,05 trên 48 phép kiểm định cặp, CRAMER vượt baseline mạnh nhất có ý nghĩa thống kê ở 41/48 trường hợp (85,42%). |
| Ablation | Paper không có mục Ablation Study riêng hoặc bảng loại bỏ từng thành phần được xác định rõ. Thay vào đó, tác giả thực hiện Sensitivity Analysis đối với Drop Ratio ρ, lựa chọn PLM và các thiết lập θM, λKL, φt trong Appendix. |
| Original Evidence | Figure 1: Framework CRAMER. Figure 2: Ảnh hưởng của Drop Ratio. Figure 3: Ảnh hưởng của PLM. Table 1: Kết quả tổng thể. Table 2: Hiệu quả Inference của SASRec. Table 3: Mask Interpretability. Table 4 trong Appendix: Thống kê dữ liệu sau Preprocessing. Table 9 trong Appendix: Leave-one-out Case Study. |

6.3.4 Evidence Matrix – TIGER

| Thành phần | Bằng chứng từ bài báo |
| --- | --- |
| Hypothesis / Research Claim | Thay vì sử dụng phương pháp truy xuất truyền thống dựa trên việc so khớp Embedding giữa User và Item, mô hình có thể sử dụng Semantic IDs và Generative Retrieval để dự đoán trực tiếp định danh của Item tiếp theo. Biểu diễn Semantic ID có khả năng tận dụng thông tin ngữ nghĩa của sản phẩm và hỗ trợ Generalization, bao gồm Cold-start Recommendation. |
| Dataset | Amazon Beauty, Amazon Sports and Outdoors và Amazon Toys and Games. |
| Candidate Pool | TIGER sử dụng Generative Retrieval: mô hình giải mã Semantic IDs theo từng Token bằng Beam Search, sau đó ánh xạ các ID hợp lệ thành Item thông qua Lookup Table. Paper không sử dụng một tập cố định gồm Ground-truth và 100 Negative Items trong thiết lập chính. |
| Baselines | GRU4Rec, Caser, HGN, SASRec, BERT4Rec, FDSA, S3-Rec và P5. |
| Metrics | Recall@5, NDCG@5, Recall@10 và NDCG@10. |
| Results | TIGER đạt kết quả tốt nhất trên cả ba Dataset. Mức cải thiện cao nhất được báo cáo là 29,04% NDCG@5 trên Beauty so với baseline tốt thứ hai. Trên Sports and Outdoors, mức cải thiện NDCG@5 là 12,55%; trên Toys and Games là 21,24%. |
| Ablation | Table 2: So sánh RQ-VAE Semantic IDs với LSH Semantic IDs và Random IDs. RQ-VAE Semantic IDs đạt kết quả tốt nhất trên cả ba Dataset. Table 5: Khảo sát ảnh hưởng của số Layer trong mô hình Sequence-to-Sequence. |
| Original Evidence | Figure 1: Framework TIGER. Figure 3: Quy trình RQ-VAE. Figure 4: Phân tích Semantic IDs. Figure 5: Cold-start Retrieval. Figure 6 trong Appendix: Tỷ lệ Invalid Semantic IDs. Table 1: So sánh hiệu năng. Table 2: Ablation ID Generation. Table 5: Ablation số Layer. Table 6 trong Appendix: Thống kê Dataset. |

6.3.5. So sánh về mục tiêu nghiên cứu

Bốn nghiên cứu giải quyết những khía cạnh khác nhau của Sequential Recommendation:

• BERT4Rec: Tập trung cải thiện cách biểu diễn chuỗi tương tác thông qua Bidirectional Self-Attention và Cloze Objective.

• FENRec: Tập trung khai thác nhiều thông tin hơn từ dữ liệu tương tác thưa thông qua Soft Labels và Hard Negatives.

• TIGER: Thay đổi cách biểu diễn sản phẩm và truy xuất sản phẩm tiếp theo bằng Semantic IDs và Generative Retrieval.

• CRAMER: Mở rộng khả năng điều chỉnh mô hình Sequential Recommendation theo yêu cầu ngôn ngữ tự nhiên của người dùng.

6.3.6. So sánh về Candidate Pool và Ranking Protocol

| Paper | Cách xây dựng tập ứng viên | Đặc điểm |
| --- | --- | --- |
| FENRec | Toàn bộ tập Item | Full Ranking |
| BERT4Rec | 1 Ground-truth + 100 Negative Items | Sampled Ranking, Negative lấy theo Popularity |
| CRAMER | 1 Ground-truth + 100 Negative Items | Sampled Ranking, Negative lấy ngẫu nhiên |
| TIGER | Semantic IDs được giải mã bằng Beam Search | Generative Retrieval |

6.3.7. So sánh về bằng chứng Ablation

| Paper | Thành phần được kiểm tra | Kết luận từ bằng chứng |
| --- | --- | --- |
| FENRec | Time-Dependent Soft Labeling và Enduring Hard Negatives | Cả hai thành phần đều đóng góp tích cực |
| BERT4Rec | Bidirectional Architecture, Cloze Objective và các thành phần Transformer | Bidirectional Representation và Cloze Objective đều cải thiện kết quả |
| CRAMER | Sensitivity Analysis của Drop Ratio, PLM và các thiết lập khác | Đánh giá độ nhạy của thiết kế, không phải Ablation loại bỏ từng thành phần |
| TIGER | RQ-VAE SID, LSH SID, Random ID và số Layer | Semantic ID từ RQ-VAE cải thiện hiệu năng so với các cách biểu diễn ID đối chứng |

6.3.8. Các bảng, hình

Các hình và bảng dưới đây được trích riêng từ PDF gốc; tiêu đề/caption là văn bản Word, còn phần đồ họa và bảng nghiên cứu gốc được giữ dưới dạng hình riêng để bảo toàn độ chính xác.

Hình và bảng gốc – Trang PDF 5

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-62.png)

Figure 1 – Binary vs Soft Labels

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-63.png)

Figure 2 – Similarity Distribution

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-64.png)

Figure 3 – Overall Framework

Hình và bảng gốc – Trang PDF 6

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-65.png)

Table 1 – Benchmark Results

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-66.png)

Table 2 – Compatibility

Hình và bảng gốc – Trang PDF 7

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-67.png)

Table 3 – Ablation

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-68.png)

Figure 1 – BERT4Rec Architecture

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-69.png)

Table 1 – Dataset Statistics

Hình và bảng gốc – Trang PDF 8

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-70.png)

Table 2 – Overall Results

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-71.png)

Table 3 – Bidirectionality and Cloze

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-72.png)

Table 5 – Ablation

Hình và bảng gốc – Trang PDF 9

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-73.png)

Figure 1 – CRAMER Framework

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-74.png)

Table 1 – Overall Results

Hình và bảng gốc – Trang PDF 10

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-75.png)

Figure 2, 3 – Sensitivity Analysis

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-76.png)

Table 2 – Inference Efficiency

Hình và bảng gốc – Trang PDF 11

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-77.png)

Table 3 – Mask Interpretability

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-78.png)

Table 4 – Dataset Preprocessing

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-79.png)

Figure 1 – Generative Retrieval Framework

Hình và bảng gốc – Trang PDF 12

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-80.png)

Table 1 – Sequential Recommendation Results

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-81.png)

Figure 4 – Semantic ID Analysis

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-82.png)

Table 2 – Semantic ID Ablation

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-83.png)

Figure 5 – Cold-start Retrieval

Hình và bảng gốc – Trang PDF 13

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-84.png)

Table 5 – Number of Layers

![Hình từ tab 6.3 Evidence từng paper](images/t.lu2til3qf28z-85.png)

Table 6 – Dataset Statistics

---

## 35. 6.4 Thực nghiệm nhóm (nếu có)

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.eyh3w21oow5c)

ĐẦU MỤC CẦN VIẾT

6.4 Thực nghiệm nhóm (nếu có): Nếu nhóm chạy code: mô tả preprocessing, split, seed, baseline, hyperparameters, compute, accuracy/latency, error analysis; nếu không chạy, ghi rõ.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 36. 6.5 Comparison matrix

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.i2oj99ygobz8)

ĐẦU MỤC CẦN VIẾT

6.5 Comparison matrix: Bảng so sánh 5 models theo problem, item representation, encoder, learning objective, inference/retrieval, strengths, limitations và chi phí.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 37. 6.6 Thảo luận của nhóm

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.7je4prfo2ymj)

ĐẦU MỤC CẦN VIẾT

6.6 Thảo luận của nhóm: Nhận xét riêng của nhóm: đánh đổi accuracy–efficiency, sparsity–semantics, controllability; mỗi nhận định có bằng chứng hoặc đánh dấu giả thuyết.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 38. 07. Xu hướng & kết luận

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.r9p1lepxg59r)

TỔNG QUAN CHƯƠNG

Đọc các tab con phía dưới và điền một đoạn dẫn nhập kết nối các tiểu mục thành mạch lập luận thống nhất.

NỘI DUNG TỔNG HỢP

[Điền nội dung mở đầu chương và chuyển tiếp giữa các tiểu mục tại đây.]

---

## 39. 7.1 Xu hướng nghiên cứu

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.x8phrlfjr1nl)

ĐẦU MỤC CẦN VIẾT

7.1 Xu hướng nghiên cứu: Tổng hợp xu hướng multimodal, generative, self-supervised, ultra-long sequence và request-aware/LLM-powered recommendation từ nguồn.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 40. 7.2 Research gaps

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.eqtlhejs9zv9)

ĐẦU MỤC CẦN VIẾT

7.2 Research gaps: Các gaps còn mở: sparsity/cold-start, semantic representation, latency/quality trade-off, intent thay đổi; lập bảng gap → evidence.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 41. 7.3 Hướng nghiên cứu tiềm năng

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.82n18it9v793)

ĐẦU MỤC CẦN VIẾT

7.3 Hướng nghiên cứu tiềm năng: Đề xuất các cơ hội kết hợp semantic retrieval, data-efficient learning và request-aware control; phân biệt ý tưởng chưa thử nghiệm.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review

---

## 42. 7.4 Kết luận

[Nguồn tab](https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=t.hwnaufi7zj3b)

ĐẦU MỤC CẦN VIẾT

7.4 Kết luận: Tóm tắt đóng góp cốt lõi của 5 mô hình, trả lời research questions và kết luận bức tranh phát triển không tuyến tính.

NỘI DUNG NHÓM ĐIỀN

[Điền đoạn trình bày học thuật hoàn chỉnh tại đây.]

CÔNG THỨC / HÌNH / BẢNG / NGUỒN

[Điền công thức, figure, table, link paper, citation key.]

KIỂM TRA

[ ] Đúng kiến thức  [ ] Có nguồn  [ ] Đã peer review
