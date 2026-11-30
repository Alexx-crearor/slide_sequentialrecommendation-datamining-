"use strict";

Object.assign(paper, {
  bert: [
    "Fei Sun, Jun Liu, Jian Wu, Changhua Pei, Xiao Lin, Wenwu Ou và Peng Jiang. BERT4Rec: Sequential Recommendation with Bidirectional Encoder Representations from Transformer. ACM CIKM, 2019.",
    "../../papers/bert4rec.pdf",
  ],
});
const paperArxiv = {
  survey: "2412.12770v2", sas: "1808.09781v1", bert: "1904.06690v1",
  tiger: "2305.05065v3", fen: "2412.11589v4", cramer: "2608.25370v2",
};

const originalAssets = {
  survey5: ["survey", 11, "Figure 5 · Taxonomy gốc"],
  sas1: ["sas", 1, "Figure 1 · Kiến trúc SASRec"],
  sas3: ["sas", 7, "Table III · Benchmark"],
  sas4: ["sas", 8, "Table IV · Ablation"],
  bert1: ["bert", 3, "Figure 1 · Kiến trúc và ngữ cảnh"],
  bert2: ["bert", 7, "Table 2 · Benchmark"],
  bert3: ["bert", 7, "Table 3 · Bidirection và Cloze"],
  tig1: ["tiger", 1, "Figure 1 · Generative retrieval"],
  tig2: ["tiger", 3, "Figure 2 · Sinh Semantic ID và kiến trúc Encoder–Decoder"],
  tigT1: ["tiger", 7, "Table 1 · Benchmark"],
  tigT2: ["tiger", 8, "Table 2 · Cách tạo ID"],
  tig5: ["tiger", 8, "Figure 5 · Cold-start"],
  tig6: ["tiger", 16, "Figure 6 · Invalid IDs"],
  tigT6: ["tiger", 15, "Table 6 · Dataset statistics"],
  fen2: ["fen", 2, "Figure 2 · Phân phối similarity"],
  fen3: ["fen", 3, "Figure 3 · 2 nhánh học"],
  fenT1: ["fen", 5, "Table 1 · Benchmark"],
  fenT2: ["fen", 6, "Table 2 · Khả năng kết hợp contrastive"],
  fenT3: ["fen", 6, "Table 3 · Ablation S/N"],
  fen4: ["fen", 7, "Figure 4 · Độ dài chuỗi"],
  cram1: ["cramer", 5, "Figure 1 · Request-aware gating"],
  cramT1: ["cramer", 7, "Table 1 · Kết quả qua 4 domain"],
  cramT2: ["cramer", 8, "Table 2 · Efficiency (SASRec)"],
  cramT3: ["cramer", 9, "Table 3 · ReDial và romance"],
  cram2: ["cramer", 8, "Figure 2 · Độ nhạy theo drop ratio"],
  cram3: ["cramer", 8, "Figure 3 · Request encoder"],
  cramT6: ["cramer", 18, "Table 6 · Efficiency (BERT4Rec)"],
  cramT7: ["cramer", 19, "Table 7 · Scaling theo kích thước backbone"],
};

const newSlideNotes = {
  "01": ["survey", 1, 1, 15, "t.0", "Bìa V2 Final và Survey §1.", [
    "Giới thiệu Nhóm 1 môn Khai phá dữ liệu. Chỉ vào 3 phim đã xem và hỏi phim nào có thể xuất hiện tiếp theo.",
    "Chuyển sang slide 02 để thử đảo thứ tự lịch sử.",
  ]],
  "03": ["survey", 4, 3, 35, "t.gwre259lohv4", "Google Docs §1.2 và Survey §3.1. Định nghĩa người dùng, danh mục, lịch sử theo thứ tự, next-item và Top-K.", [
    "Định nghĩa tập người dùng và danh mục phim. Chỉ vào từng phim khi đọc i₁, i₂, …, iₜ. Nhấn P từng lần để nối lịch sử, danh mục và kết quả.",
    "Argmax chọn phim đứng đầu. Top-K lấy K phim có xác suất dự đoán cao nhất. Demo dùng cùng lịch sử và bảng điểm minh họa ở slide 02.",
  ]],
  "04": ["survey", 11, "4–5", 35, "t.v7zu05gfj8wg", "Google Docs §1.3–1.4 và §2.5. Survey §3–4.", [
    "Mỗi hàng nối 1 thách thức trong mục 1.3 với RQ trong mục 1.4, rồi đến hướng tiếp cận và bài báo từ mục 2.5.",
    "Nhấn P từng lần để làm nổi từng hàng. FENRec ghi năm xuất bản AAAI 2025, bản preprint ra năm 2024.",
    "Dẫn sang attention để giải thích mối liên hệ giữa các phim trong chuỗi.",
  ]],
  "05": ["sas", 3, 6, 40, "t.dcfvvai3ok9", "SASRec §III-B và BERT4Rec §3.3. Ma trận dùng số minh họa từng phép tính.", [
    "Nói về Q, K và V. Nhấn P lần lượt để tính tích vô hướng, chia tỉ lệ, mask, softmax, nhân với Value và cộng thành vector mới.",
    "Chỉ vào hàng query 3. Causal gán vị trí 4 thành −∞, rồi softmax biến thành 0. Thử Bidirectional để đối chiếu.",
    "Chuyển sang SASRec để nhận ra chính các cạnh causal trong Figure 1.",
  ]],
  "06": ["sas", 1, "7–8", 75, "t.jo6ojdtn5m6w", "SASRec Figure 1, §III-A–E và Eqs. (6)–(7). Poster và điểm số dùng để minh họa.", ["Bước 1. Chỉ vào bốn phim từ trái sang phải. SASRec cộng embedding phim và embedding vị trí để biết cả phim nào đã xem lẫn thứ tự xem.", "Bước 2. Theo một cột từ phim đầu vào xuống phim xem kế tiếp. Phim kế tiếp là nhãn huấn luyện. Causal attention chỉ đọc đến vị trí đang xét, còn FFN xử lý riêng từng vị trí.", "Bước 3. Đối chiếu hàng mẫu dương và mẫu âm. Binary cross-entropy tăng điểm phim thực sự được xem tiếp và giảm điểm phim lấy ngoài chuỗi.", "Bước 4. Khi suy luận, chỉ vào phim cuối của lịch sử. Dùng trạng thái của nó để tính điểm cho từng ứng viên.", "Bước 5. Sắp điểm giảm dần. Chốt rằng thứ hạng dựa trên trạng thái cuối đã tổng hợp lịch sử xem."]],
  "07": ["bert", 3, 9, 50, "t.k5946wsdnp2s", "Figure 1(a–b), §3.4–3.5, masked CE và [MASK] cuối.", [
    "Nhấn P từng bước để một item rời chuỗi đến vùng ground truth. 2 phía truyền context vào vị trí bị che và loss tính tại vị trí đó.",
    "Inference giữ observed history và nối mask mới. Nhấn một item để giải thích vị trí masking khác. Slide dùng một mask cho dễ nhìn, paper random mask nhiều vị trí.",
    "Chuyển sang bảng so sánh để tổng kết điểm khác nhau giữa 2 objective.",
  ]],
  "08": ["bert", 6, 10, 35, "t.z6y8y08higjh", "SASRec §III và BERT4Rec §3.3–3.5.", [
    "Nhấn P để làm nổi từng hàng. Đọc ngang qua SASRec và BERT4Rec, bắt đầu từ ngữ cảnh rồi đến nhãn huấn luyện.",
    "BERT4Rec học context 2 phía khi khôi phục item đã che. Khi dự đoán item mới, chỉ có lịch sử đã quan sát.",
    "Chuyển sang benchmark và ablation trong từng protocol.",
  ]],
  "09": ["sas", 7, 11, 45, "t.lu2til3qf28z", "SASRec Tables III–IV và BERT4Rec Tables 2–3.", [
    "Đọc hai hàng của SASRec. Trên Beauty, NDCG@10 tăng từ 0,2547 của Caser lên 0,3219 của SASRec.",
    "Đọc hai hàng của BERT4Rec. Trên Beauty, NDCG@10 tăng từ 0,1769 với một mask lên 0,1862 với Cloze.",
    "Candidate negatives khác nhau. Sau nhánh biểu diễn chuỗi, đặt câu hỏi đổi biểu diễn của item có giúp truy hồi hay không.",
  ]],
  "10": ["tiger", 8, 12, 25, "t.u1sgo8ayy10z", "TIGER §3.1 và Figure 5. Các giá trị trên slide là mã minh họa.", [
    "Giới thiệu The Matrix và Inception. Nhấn P để thấy cùng token đầu tiên 5.",
    "Prefix tương đồng được học từ mô tả phim. Dẫn sang RQ-VAE để giải thích cách tạo mã.",
  ]],
  "12": ["tiger", 3, 14, 45, "t.eiyg0a1z3mkp", "Figures 1–2 và §3.2. Ví dụ beam width 2, mã cố định 3 token.", [
    "Nhấn P từng lần. Token User_5 qua Hashing Trick và 2 Semantic ID phim đã xem đi vào encoder. Decoder chấm token tiếp theo theo prefix đã sinh.",
    "Điểm nhánh là tích xác suất token. Mã (5,25,55) có điểm 0.273 và tra ra Interstellar. Nhánh (5,23,42) đứng thứ 2.",
    "Invalid IDs chiếm khoảng 0.1%–1.6% ở Top‑10. Tăng beam size và lọc hoặc nghiên cứu Prefix Matching.",
  ]],
  "13": ["tiger", 7, 15, 45, "t.eiyg0a1z3mkp", "Tables 1–2. Beauty NDCG@5 theo protocol TIGER.", [
    "Đọc Table 1 theo 3 nhóm dataset. Các ô gạch chân là baseline được đánh dấu trong bài báo.",
    "Table 2 giữ kiến trúc và thay cách tạo ID. Hàng RQ-VAE SID có điểm cao nhất trên cả 3 dataset.",
    "Chuyển từ cách biểu diễn item sang cách tận dụng tín hiệu huấn luyện.",
  ]],
  "14": ["fen", 3, 16, 35, "t.ru0szrhuy3op", "Figure 3 và công thức (16), hai thành phần của mục tiêu huấn luyện.", [
    "Một người dùng chỉ có ít tương tác. Nhấn P từng bước để thấy prefix đi vào encoder và 2 hướng đóng góp vào loss.",
    "Nhánh trên dùng thêm các tương tác tiếp theo trong tập train. Nhánh dưới mix các negative để tạo tín hiệu khó hơn.",
    "Dẫn sang phân phối nhãn mềm trước khi giải thích cách tạo hard negative.",
  ]],
  "16": ["fen", 4, 18, 50, "t.ru0szrhuy3op", "Enduring Hard Negatives Incorporation.", [
    "Chỉ lịch sử xem của A và B. Encoder tạo Anchor từ A và Negative từ chuỗi khác trong cùng batch.",
    "Nhấn P qua 3 bước. Mixing đưa mẫu âm tổng hợp gần Anchor hơn mẫu âm ban đầu.",
    "Contrastive Learning kéo Positive View gần Anchor và tách mẫu âm khó. Stop Gradient chặn truyền ngược qua nhánh tạo mẫu âm tổng hợp.",
  ]],
  "17": ["fen", 6, 19, 40, "t.lu2til3qf28z", "Tables 1–3 và Figure 4. Full ranking trong Experimental Setup.", [
    "Đọc NDCG@10 trên 4 dataset. Các mức trung bình +6.34% HIT và +5.99% NDCG là kết quả tổng hợp của tác giả.",
    "Mở Compatibility để so sánh 2 mô hình trên Toys. Mở Ablation để thấy NDCG@10 giảm khi bỏ từng thành phần. Figure 4 so sánh theo độ dài lịch sử.",
    "Đặt câu hỏi liệu lịch sử một mình có đủ khi người dùng vừa thay đổi mục đích.",
  ]],
  "19": ["cramer", 5, 21, 45, "t.pdp7psncrneg", "CRAMER Figure 1, §3.3–3.4. Controller học, backbone cố định.", [
    "Nhắc lại yêu cầu phim ở slide trước. Nhấn P từng bước để truyền tín hiệu qua encoder, projection, vector gate, mask và backbone.",
    "Mở Projection để xem cách tính gate logits từ embedding yêu cầu. Mở Row–Column Vector để xem Top-k chọn các gate hàng và cột.",
    "Chỉ các tham số được điều khiển. Trọng số hiệu dụng theo request là kết quả áp mask lên trọng số gốc cố định.",
    "Chuyển sang ma trận 3 × 3 để phân biệt ngân sách gate và mật độ phần tử.",
  ]],
  "21": ["cramer", 7, 23, 40, "t.kbup4fqn8sbe", "Tables 1–3 và 6; §4.2–4.3.", [
    "Chỉ Table 1 và nêu 41/48 so sánh với baseline mạnh nhất sau hiệu chỉnh BH. Con số đếm số thiết lập có ý nghĩa thống kê.",
    "Table 2 báo chi phí với SASRec, Table 6 báo chi phí với BERT4Rec. Table 3 minh họa phản ứng với yêu cầu về thể loại phim.",
    "Dẫn sang cách đọc các metric và vì sao số liệu giữa paper cần cùng protocol.",
  ]],
  "22": ["tiger", 5, 24, 40, "t.2jg3f636l45z", "Single-target HR, Recall, NDCG và RR; TIGER §4 và CRAMER §4.1.", [
    "Ở rank 3, K=5, đọc lần lượt 1, 1, 0,5 và 1/3. RR áp dụng cho một mẫu, MRR là trung bình trên tập đánh giá.",
    "Nhấn P từng lần để so sánh rank 5 với 1 rồi hạ cutoff. Có thể kéo trực tiếp Titanic.",
    "Dẫn sang dataset và protocol để giải thích candidate set.",
  ]],
  "23": ["tiger", 15, 25, 30, "t.ze89q3t8gvo9", "TIGER Appendix C, SASRec §IV-A, BERT4Rec §4.1, FENRec Experimental Setup, CRAMER §4.1–4.2.", [
    "Giới thiệu thống kê TIGER sau lọc. Nhấn P hoặc đổi Full/Sampled để minh họa train, validation, test theo thời gian và tập ứng viên.",
    "Beauty là tên danh mục. Phiên bản, lọc và candidate set thay đổi cách đọc metric. Nếu có thực nghiệm nhóm, dẫn sang 25. Nếu chưa, chuyển sang 28.",
  ]],
  "27": [null, 0, 26, 30, "t.eyh3w21oow5c", "Khung của nhóm · Thiết lập thực nghiệm.", [
    "Khi có dữ liệu, nêu dataset, split, baselines, hyperparameters, seeds và môi trường. Dẫn sang kết quả của chính protocol này.",
  ]],
  "28": [null, 0, 27, 50, "t.eyh3w21oow5c", "Khung của nhóm · Kết quả thực nghiệm.", [
    "Khi có dữ liệu, nêu benchmark cùng cutoff và biến động theo seed. Chuyển sang chi phí và lỗi.",
  ]],
  "29": [null, 0, 28, 40, "t.eyh3w21oow5c", "Khung của nhóm · Hiệu quả và phân tích lỗi.", [
    "Khi có dữ liệu, đọc chi phí và một case cụ thể với ground truth. Chuyển sang tổng hợp 5 phương pháp.",
  ]],
  "24": ["survey", 11, "29–30", 40, "t.i2oj99ygobz8", "Tổng hợp nhóm và evidence gốc của từng model.", [
    "Chọn tên từng model nếu muốn chỉ điểm can thiệp. Biểu diễn, sequence modeling, tín hiệu học và inference/control có thể phối hợp.",
    "SASRec và BERT4Rec đổi cách học ngữ cảnh, TIGER đổi mã và retrieval, FENRec đổi tín hiệu học, CRAMER đổi cách điều khiển.",
    "Bằng chứng gốc nằm sau liên kết của từng model. Dẫn sang câu hỏi nghiên cứu và đề xuất của nhóm.",
  ]],
  "25": ["survey", 11, "31–32", 40, "t.eqtlhejs9zv9", "Survey: phần xu hướng. TIGER Appendix E và CRAMER §4.3–4.4.", [
    "Kết nối 4 trục với các khoảng trống: chuỗi dài, multimodal/cold-start, sparse data và kiểm soát ý định với chi phí.",
    "Nêu ý tưởng của nhóm như giả thuyết. Đề xuất ablation trên cùng split và metric, có đo chất lượng, độ bám request và hiệu quả.",
    "Kết luận rằng lựa chọn cơ chế tùy yêu cầu và dữ liệu. Mời câu hỏi.",
  ]],
  "26": [null, 0, 33, 15, "t.hwnaufi7zj3b", "Sáu tài liệu dùng trong bài, ghi phiên bản PDF.", [
    "Mời câu hỏi.",
  ]],
};

for (const [number, [key, page, old, seconds, doc, locator, notes]] of Object.entries(newSlideNotes)) {
  slidesMetadata[number] = { paper: key, page, old, time: seconds + " giây", doc, locator, notes };
}

Object.assign(slidesMetadata["01"], { media: defaultWatchHistory });
const docsTabLink = id => "https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit?tab=" + id;
Object.assign(slidesMetadata["04"], { external: [
  ["Google Docs · 1.4 Mục tiêu và phạm vi", docsTabLink("t.k1xpat6yc545")],
  ["Google Docs · 2.5 Định vị các paper", docsTabLink("t.45rm8idjo8kl")],
] });
Object.assign(slidesMetadata["05"], { external: [["3Blue1Brown · Minh họa attention bằng vòng tròn", "https://www.youtube.com/watch?v=eMlx5fFNoYc&t=271s"]] });
Object.assign(slidesMetadata["10"], { media: ["matrix", "inception"] });
Object.assign(slidesMetadata["12"], { media: ["matrix", "inception", "interstellar"] });
Object.assign(slidesMetadata["14"], { media: ["matrix", "dark", "inception", "titanic", "begins", "rises"] });
const additionalEvidence = {
  "06": ["sas1"], "07": ["bert1"], "09": ["sas3", "sas4", "bert2", "bert3"],
  "12": ["tig1", "tig2"], "13": ["tigT1", "tigT2"], "14": ["fen3"],
  "17": ["fenT1", "fenT2", "fenT3", "fen4"], "19": ["cram1"],
  "21": ["cramT1", "cramT2", "cramT3", "cramT6"], "23": ["tigT6"],
  "24": ["sas4", "bert3", "tigT2", "fenT1", "fenT3", "cram2"], "25": ["tig6", "cramT2"],
};
for (const [number, assets] of Object.entries(additionalEvidence)) slidesMetadata[number].assets = assets;

const pilotBridges = {
  "02": "Chuyển sang ký hiệu lịch sử và target ở slide 03.",
  "11": "Dùng bộ mã vừa tạo để dẫn sang sinh Semantic ID ở slide 12.",
  "15": "Chuyển từ mở rộng nhãn sang tổng hợp negative khó ở slide 16.",
  "18": "Giữ nguyên câu yêu cầu khi chuyển sang kiến trúc CRAMER ở slide 19.",
  "20": "Sau khi hiểu phép mask, đánh giá chất lượng và chi phí qua các bảng gốc ở slide 21.",
};
for (const [number, bridge] of Object.entries(pilotBridges)) slidesMetadata[number].notes.push(bridge);

Object.assign(figureSpecs, {
  bert: { bounds: [0, 0, 930, 673], title: "BERT4Rec · Figure 1(a–b)", spots: {} },
  framework: { bounds: [0, 0, 1040, 327.35], title: "FENRec · Figure 3", spots: {} },
  controller: { bounds: [0, 0, 1000, 1000], title: "CRAMER · Figure 1", spots: {
    encode: { label: "Request encoding", hit: [5, 356, 157, 487], focus: [0, 350, 170, 520], clear: [[0, 337, 170, 525]] },
    mask: { label: "Mask generation", hit: [163, 22, 494, 863], focus: [160, 15, 505, 885], clear: [[158, 12, 506, 885]] },
    edit: { label: "Frozen backbone editing", hit: [660, 160, 337, 808], focus: [655, 150, 345, 835], clear: [[654, 140, 346, 850]] },
  } },
});
