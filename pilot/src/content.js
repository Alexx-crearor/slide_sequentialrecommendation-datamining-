"use strict";

const productNames = {
  camera: "Máy ảnh", lens: "Ống kính", sd: "Thẻ nhớ", battery: "Pin dự phòng",
  reader: "Đầu đọc thẻ", tripod: "Chân máy",
};

const filmTitles = {
  pride: ["Pride & Prejudice", "2005 · Tình cảm"],
  sunrise: ["Before Sunrise", "1995 · Tình cảm"],
  lalaland: ["La La Land", "2016 · Nhạc kịch, tình cảm"],
  sunset: ["Before Sunset", "2004 · Tình cảm"],
  notting: ["Notting Hill", "1999 · Hài lãng mạn"],
  roman: ["Roman Holiday", "1953 · Hài lãng mạn"],
  dredd: ["Dredd", "2012 · Hành động, khoa học viễn tưởng"],
  bourne: ["The Bourne Ultimatum", "2007 · Hành động, gián điệp"],
  predator: ["Predator", "1987 · Hành động, khoa học viễn tưởng"],
};

const paper = {
  survey: ["Liwei Pan, Weike Pan, Meiyan Wei, Hongzhi Yin và Zhong Ming. A Survey on Sequential Recommendation. arXiv v2, 2025.", "../../papers/survey.pdf"],
  sas: ["Wang-Cheng Kang và Julian McAuley. Self-Attentive Sequential Recommendation. IEEE ICDM, 2018.", "../../papers/sas4rec.pdf"],
  tiger: ["Shashank Rajput, Nikhil Mehta, Anima Singh, Raghunandan Keshavan, Trung Vu, Lukasz Heldt, Lichan Hong, Yi Tay, Vinh Q. Tran, Jonah Samost, Maciej Kula, Ed H. Chi và Maheswaran Sathiamoorthy. Recommender Systems with Generative Retrieval. NeurIPS, 2023.", "../../papers/tiger.pdf"],
  fen: ["Yu-Hsuan Huang, Ling Lo, Hongxia Xie, Hong-Han Shuai và Wen-Huang Cheng. Future Sight and Tough Fights: Revolutionizing Sequential Recommendation with FENRec. AAAI, 2025. Bản PDF arXiv v4.", "../../papers/fen4rec.pdf"],
  cramer: ["Zhiyuan Julian Su, Naihe Feng, Zhen Luther Qin và Ga Wu. CRAMER: Control via Request-Aware Masking for Editing Recommenders. arXiv v2, 2026.", "../../papers/cramer.pdf"],
};

const slidesMetadata = {
  "02": {
    paper: "survey", page: 4, old: 2, time: "35 giây", doc: "t.4m8f4vvxrat",
    locator: "§3.1 · Bài toán gợi ý tuần tự. Thứ hạng ba phụ kiện là kịch bản của nhóm.",
    media: ["camera", "lens", "sd", "reader", "tripod", "battery"],
    notes: [
      "Chỉ vào ba sản phẩm. Mô hình dựa trên tập tương tác nhận cùng một tập khi thứ tự thay đổi.",
      "Đổi chỗ ống kính và thẻ nhớ. Thứ hạng minh họa đổi từ đầu đọc thẻ sang chân máy vì tương tác gần nhất thay đổi.",
      "Kết nối ba bước lịch sử → scoring → Top-K. Dùng ví dụ để giải thích vai trò của thứ tự.",
    ],
  },
  "06": {
    paper: "sas", page: 1, old: 7, time: "45 giây", doc: "t.jo6ojdtn5m6w",
    locator: "Figure 1 (trang 1), §III-A–D và Eq. (6) (trang 3–4). Công thức attention viết mask cộng tường minh.",
    notes: [
      "Đi từ A lên C. Cộng embedding item và vị trí, rồi chỉ vào các mũi tên causal từ trái sang phải.",
      "FFN áp dụng cùng phép biến đổi ở từng vị trí. Paper đặt LayerNorm trước sublayer, thêm dropout và đường residual.",
      "Figure 1 minh họa huấn luyện với target dịch một bước. Khi suy luận, lấy trạng thái cuối hợp lệ để chấm điểm qua embedding item dùng chung.",
    ],
  },
  "12": {
    paper: "tiger", page: 4, old: 13, time: "45 giây", doc: "t.eiyg0a1z3mkp",
    locator: "Figure 3, §3.1 (trang 4–5) và §4 (Sentence-T5). Mã (7, 1, 4) nằm trên hình. Token 0 là ví dụ phân giải trùng.",
    notes: [
      "Sentence-T5 nhận văn bản ghép từ thông tin item như tiêu đề, thương hiệu, giá và danh mục. DNN Encoder xử lý embedding đó.",
      "Bấm codebook 1, 2 rồi 3. Ở mỗi mức, chọn vector gần residual hiện tại nhất rồi trừ vector vừa chọn. Hình đánh chỉ số mức từ 0.",
      "Tổng ba vector quay về decoder để tái tạo embedding. Ba chỉ số tạo bộ mã. Sau khi huấn luyện, TIGER nối token phân giải những bộ mã trùng nhau.",
    ],
  },
  "16": {
    paper: "fen", page: 1, old: 17, time: "45 giây", doc: "t.ru0szrhuy3op",
    locator: "Figure 1 (trang 1), mục Time-Dependent Soft Labeling và Eqs. (6)–(8) (trang 4). Ví dụ dùng ba target phân biệt của User 1.",
    notes: [
      "Hai prefix có cùng target đầu là băng keo, nhưng các tương tác tiếp theo khác nhau.",
      "Chuyển sang Hard Labels để thấy toàn bộ xác suất tập trung vào target đầu. Quay về Soft Labels và đặt gamma 0,5 để đọc đúng 4/7, 2/7, 1/7.",
      "Kéo gamma lên để phân phối phẳng hơn. Window dùng tối đa ba target sau prefix, chỉ trong tập train. Loss lấy cross-entropy trên phân phối nhãn đã chuẩn hóa.",
    ],
  },
  "19": {
    paper: "cramer", page: 3, old: 20, time: "35 giây", doc: "t.col9tw8noej8",
    locator: "§3.1, Eq. (1) (trang 3). Danh sách poster và thứ hạng do nhóm chọn để giải thích tình huống.",
    media: ["pride", "sunrise", "lalaland", "sunset", "notting", "roman", "dredd", "bourne", "predator"],
    notes: [
      "Đọc yêu cầu hiện tại và chỉ vào ba phim người dùng từng xem. Giữ chuỗi lịch sử trên màn hình.",
      "Chuyển History-only → Request-aware. Cùng lịch sử, yêu cầu bổ sung tín hiệu về mục đích của lượt gợi ý hiện tại.",
      "Công thức chọn item có điểm cao nhất. Top-3 trên slide là kịch bản minh họa.",
    ],
  },
  "21": {
    paper: "cramer", page: 4, old: 22, time: "50 giây", doc: "t.pdp7psncrneg",
    locator: "§3.2–3.4, Eqs. (6)–(8) (trang 4–5), Eqs. (A.5)–(A.6) (trang 14). Ma trận 3 × 3 là ví dụ tự xây dựng.",
    notes: [
      "Controller chiếu embedding của yêu cầu thành logits. Ngân sách k áp dụng cho vector gate của toàn bộ tập ma trận được điều khiển.",
      "Từ mặc định 4/6 gate và 4/9 phần tử được giữ, bật hàng 2 rồi quan sát 5/6 gate và 6/9 phần tử. Mỗi ô hoạt động khi cả gate hàng và cột đều bật.",
      "Trong huấn luyện, Gumbel–Top-k tạo mask cứng ở forward. Ở inference, dùng Top-k xác định. Backbone đóng băng. KL dùng Bernoulli xấp xỉ cho regularization.",
    ],
  },
};

const figureSpecs = {
  sas: {
    title: "SASRec · Figure 1",
    bounds: [28, 34, 584, 426],
    spots: {
      prediction: {
        label: "Prediction layer", hit: [173, 44, 424, 111], focus: [174, 44, 425, 111],
        clear: [[171, 43, 427, 115], [199, 157, 280, 52]],
        paths: ["M237 175V151 M338 175V151 M440 175V151"],
      },
      attention: {
        label: "Causal self-attention và FFN", hit: [170, 158, 439, 152], focus: [164, 154, 445, 157],
        clear: [[160, 151, 450, 158], [201, 308, 280, 43]],
        paths: ["M237 232V210 M338 232V210 M439 232V210", "M235 293L336 231 M235 293L438 231 M337 293L438 231"],
      },
      embedding: {
        label: "Embedding layer", hit: [172, 312, 421, 146], focus: [174, 303, 419, 154],
        clear: [[171, 304, 421, 153], [200, 272, 281, 40]],
        paths: ["M237 367V347 M338 367V347 M440 367V347", "M237 319V294 M338 319V294 M440 319V294"],
      },
    },
  },
  tiger: {
    title: "TIGER · Figure 3",
    bounds: [2, 7, 884, 347],
    spots: {
      "1": {
        label: "Codebook 1 · Mã 7", hit: [187, 63, 146, 70], focus: [140, 47, 280, 185],
        clear: [[25, 151, 139, 99], [140, 46, 193, 86], [175, 130, 245, 99], [332, 237, 35, 80]],
        marks: [[306, 74, 25, 57], [336, 238, 23, 52]],
        paths: ["M147 173V54H318V74", "M199 182V149H406V132"],
      },
      "2": {
        label: "Codebook 2 · Mã 1", hit: [378, 63, 143, 70], focus: [188, 66, 463, 165],
        clear: [[191, 143, 221, 85], [374, 60, 147, 76], [363, 137, 288, 91], [383, 236, 36, 81]],
        marks: [[395, 74, 23, 57], [386, 238, 24, 52]],
        paths: ["M199 182V149H406V132", "M386 180V164H642V131"],
      },
      "3": {
        label: "Codebook 3 · Mã 4", hit: [561, 63, 145, 70], focus: [366, 61, 508, 265],
        clear: [[374, 155, 277, 77], [561, 60, 147, 77], [547, 136, 172, 95], [324, 233, 442, 94], [730, 151, 146, 95]],
        marks: [[632, 74, 21, 57], [447, 238, 25, 52]],
        paths: ["M386 180V164H642V131", "M521 284V308H741V221"],
      },
    },
  },
  fen: {
    title: "FENRec · Figure 1",
    bounds: [8, 45, 818, 203],
    spots: {
      hard: {
        label: "Prefix và target kế tiếp", focus: [88, 55, 291, 180],
        clear: [[45, 53, 333, 184], [590, 50, 235, 189]],
      },
      soft: {
        label: "Prefix và ba target trong tập train", focus: [82, 50, 504, 185],
        clear: [[82, 50, 504, 185], [590, 50, 235, 189]],
      },
    },
  },
};
