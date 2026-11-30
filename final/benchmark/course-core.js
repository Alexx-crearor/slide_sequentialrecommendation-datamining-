"use strict";

const course = (() => {
  const names = {
    mostpopular: "MostPopular", gru4rec_ce: "GRU4Rec-CE", sasrec_bce: "SASRec-BCE",
    sasrec_ce: "SASRec-CE", bert4rec: "BERT4Rec", fenrec: "FENRec",
  };
  const variants = {
    A1: ["Causal", "Next-item BCE"], A2: ["Causal", "Next-item CE"],
    A3: ["Causal", "Masked-item CE"], A4: ["Bidirectional", "Masked-item CE"],
  };
  const notes = {
    "22": ["SASRec §IV và báo cáo benchmark. Ví dụ điểm và thứ hạng là minh họa.", [
      "Chọn phim cần tìm từ kho phim, chọn K trong menu rồi bấm hoặc kéo thẻ phim để đổi hạng. Với 1 target, HR@K và Recall@K bằng nhau.",
      "Nhấn P đi từng bước trong chuỗi ngoài Top-K → hạng 3 → hạng 1. Hai độ đo hit giữ nguyên khi hạng 3 lên 1, NDCG và RR tăng.",
      "Chọn RR/MRR để đặt phim cần tìm và đổi hạng riêng cho cả 3 người. MRR là trung bình RR, kể cả lượt không tìm thấy phim trong Top-K."
    ]],
    "23": ["SASRec §IV-A; BERT4Rec §4.1–4.2; TIGER §3.2, §4 và App. C; FENRec §4; CRAMER §4.1–4.2 và App. B.1.", [
      "Chọn paper để xem dữ liệu và quy trình. Bấm vào một bước để xem ngay hoặc nhấn P để đi từng bước qua các paper.",
      "SASRec và CRAMER lấy 100 negatives ngẫu nhiên. BERT4Rec ưu tiên item phổ biến khi lấy mẫu. FENRec xếp trên toàn kho. TIGER sinh Semantic ID rồi tra ngược ra item.",
      "CRAMER dùng request để thay đổi điểm trên mẫu đã chọn. Slide sau trình bày thiết kế full catalogue của nhóm."
    ]],
    "24": ["Course Final Report §2–4, split và cấu hình đã chốt ngày 27/11/2026.", [
      "Nhấn P qua 7 giai đoạn từ Amazon Beauty đến Experimental Design. Khi cần giải thích sâu, bấm vào mô hình hoặc chọn Xem chi tiết.",
      "Giữ 2 tương tác cuối cho validation và test. Chọn 1 trong 3 cấu hình của mỗi mô hình neural theo Validation NDCG@10.",
      "E1 có 16 runs, E2 có 12 runs. Mô hình neural chạy với 3 seeds. Hai nhánh dùng chung giao thức full-catalogue."
    ]],
    "25": ["Official test full cohort. Mean và sample SD từ metric_summary.csv. Paired CI từ paired_bootstrap.csv.", [
      "E1, NDCG@10: SASRec-BCE → SASRec-CE khoảng +92,55%. SASRec-CE vượt BERT4Rec; FENRec cao hơn SASRec-CE khoảng 5,60%. Thanh sai số là sample SD, MostPopular chỉ chạy 1 lần.",
      "E2 là matched setting khác E1. A1→A2 thay objective kèm negative coverage và normalization. A2→A3 thay gói corruption và supervision. A3→A4 chỉ mở visibility trong masked-item regularization đã dùng.",
      "A2 đạt điểm cao nhất ở E2. Bootstrap ghép user trên 3 fitted seeds, pointwise, chưa hiệu chỉnh đa so sánh và có điều kiện trên các mô hình đã fit."
    ]],
    "26": ["E7 từ số đo Kaggle đã lưu. E8 từ dự đoán E1 đã lưu, không chạy thêm thực nghiệm.", [
      "So FENRec với SASRec-CE. Hai latency scoring gần như bằng nhau, còn training gần 20× và peak allocated GPU memory cao hơn. Đây là số đo đã ghi, không phải GPU profiling chuyên dụng.",
      "E8: ~83,86% user không có hit@10 ở cả 6 mô hình, trung bình qua seeds. Điểm trên slide minh họa tỷ lệ, không phải từng user.",
      "Cả hai có Recall@10 bằng 0 ở cold targets. Chênh lệch ở nhóm 1–5 tương tác là quan sát phân đoạn. E4 chưa chạy nên chưa bóc tách được đóng góp từng thành phần."
    ]],
    "27": ["Tổng hợp 5 paper và benchmark của nhóm. TIGER và CRAMER chỉ có bằng chứng từ paper.", [
      "Nhấn P để lần lượt thấy SASRec, BERT4Rec, TIGER, FENRec và CRAMER tác động vào khâu nào trên pipeline.",
      "Ở chế độ Khả năng kết hợp, sơ đồ nét liền thể hiện kết hợp đã thử trong paper. Nét đứt thể hiện hướng đề xuất."
    ]],
    "28": ["Tổng hợp course-final; phối hợp kỹ thuật là đề xuất nghiên cứu.", [
      "Quay lại lịch sử xem phim. Nhấn P qua kiến trúc, objective, ngữ nghĩa và ý định. Lần nhấn tiếp theo hiện thông điệp kết luận.",
      "Khép lại bằng 4 giới hạn thực nghiệm và hướng kết hợp chưa được thực nghiệm đầy đủ."
    ]],
    "29": ["6 paper gốc.", [
      "Mời câu hỏi."
    ]],
  };
  Object.entries(notes).forEach(([number, [locator, script]]) => {
    Object.assign(slidesMetadata[number], { locator, time: courseData.times[Number(number)-22]+" giây", notes: script });
  });

  function el(tag, text = "", cls = "") {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    node.textContent = text;
    return node;
  }
  function textSVG(parent, x, y, text, cls = "course-svg-small", anchor = "start") {
    const child = svgElement("text", { x, y, class: cls, "text-anchor": anchor });
    child.textContent = text;
    parent.append(child);
    return child;
  }
  function lineSVG(parent, x1, y1, x2, y2, attrs = {}) {
    const node = svgElement("line", { x1, y1, x2, y2, ...attrs });
    parent.append(node);
    return node;
  }
  const num = (x, d = 6) => x == null ? "N/A" : x.toFixed(d);
  const pct = (x,d=2) => num(100*x,d)+"%";
  const signed = (x,d=6) => (x >= 0 ? "+" : "−")+num(Math.abs(x),d);
  const integer = x => new Intl.NumberFormat("vi-VN").format(x);
  const reset = (number, callback) => { fullDeck.onReset(number, callback); callback(); };
  const clean = number => motion.clear(number);
  const ratio = (model, base, metric = "ndcg@10") =>
    courseData.metrics.E1[model][metric][0] / courseData.metrics.E1[base][metric][0] - 1;

  function story(number, create, after = () => clean(number), checkpoint) {
    const controls = el("div", "", "course-transport");
    const caption = el("output");
    controls.append(el("kbd", "P"), el("span", "Bước tiếp"), caption);
    motion.slide(number).append(controls);
    motion.register(number, {
      checkpoint,
      run(paused) {
        caption.textContent = "";
        motion.start(number, create(), { paused, complete: after, cancel: after });
      },
    });
    const live = $(".motion-status", motion.slide(number));
    new MutationObserver(() => { caption.textContent = live.textContent; }).observe(live, { childList: true });
    fullDeck.onReset(number, () => { caption.textContent = ""; });
  }
  const onStep = motion.setStepper;

  return { names, variants, el, textSVG, lineSVG, num, pct, signed, integer, reset, story, onStep, clean, ratio };
})();

(() => {
  const number = "23";
  const pool = $("#course-pool"), beam = $("#course-beam"), board = $("#course-protocol-demo");
  const flow = $("#course-protocol-flow");
  const posters = $$(".demo-item", pool);
  const items = Object.fromEntries(posters.map(poster => [poster.dataset.item, poster]));
  const target = items.titanic;
  const scores = { endgame:.85, dark:.44, odyssey:.82, godfather:.91, inception:.63, titanic:.76 };
  const popularity = { endgame:90, dark:50, odyssey:20, godfather:10 };
  const negatives = Object.keys(popularity);
  const test = ["Giữ lại phim cuối", "Lịch sử làm đầu vào, Titanic là phim test."];
  const randomSample = ["Lấy mẫu ngẫu nhiên", "Rút 100 phim chưa xem, ghép với phim test."];
  const paper = {
    sas: {
      name:"SASRec", method:"uniform", metric:"Hit@10 · NDCG@10",
      steps:[test, randomSample, ["Xếp theo điểm", "Xét hạng của phim test trong 101 phim."]],
      data:[
        ["Amazon Beauty", "Review mỹ phẩm và đồ chăm sóc cá nhân. Chuỗi ngắn nhất trong 4 bộ.", "52.024 người dùng · 7.6 tương tác/người"],
        ["Amazon Games", "Review trò chơi điện tử trên Amazon, dùng làm tương tác ngầm.", "31.013 người dùng · 9.3 tương tác/người"],
        ["Steam", "Tương tác với game trên Steam qua review có mốc thời gian.", "334.730 người dùng · 13.047 game"],
        ["MovieLens‑1M", "Rating phim chuyển thành tương tác ngầm. Chuỗi dài nhất trong 4 bộ.", "6.040 người dùng · 163.5 tương tác/người"],
      ],
    },
    bert: {
      name:"BERT4Rec", method:"weighted", metric:"HR@1/5/10 · NDCG@5/10 · MRR",
      steps:[test, ["Lấy mẫu theo độ phổ biến", "Rút 100 phim chưa xem. Phim phổ biến dễ được rút hơn."],
        ["Xếp theo điểm", "Chấm phim vào vị trí [MASK] cuối chuỗi."]],
      data:[
        ["Amazon Beauty", "Review mỹ phẩm Amazon. Mỗi review được tính là 1 tương tác.", "40.226 người dùng · 8.8 tương tác/người"],
        ["Steam", "Review game theo thời gian. Bản dùng trong BERT4Rec có 3.5 triệu tương tác.", "281.428 người dùng · 13.044 game"],
        ["MovieLens‑1M", "Khoảng 1 triệu rating phim, chuyển thành phản hồi ngầm.", "6.040 người dùng · 3.416 phim"],
        ["MovieLens‑20M", "Bản 20 triệu rating có nhiều người dùng và phim hơn.", "138.493 người dùng · 26.744 phim"],
      ],
    },
    tiger: {
      name:"TIGER", method:"beam", metric:"Recall@5/10 · NDCG@5/10",
      steps:[test, ["Sinh Semantic ID", "Beam search sinh từng token từ chuỗi đã xem."],
        ["Tra mã ra phim", "Lọc mã không tồn tại, giữ Top-K phim hợp lệ."]],
      data:[
        ["Amazon Beauty", "Review sản phẩm làm đẹp và chăm sóc cá nhân giai đoạn 1996–2014.", "22.363 người dùng · 12.101 sản phẩm"],
        ["Sports and Outdoors", "Review dụng cụ thể thao và đồ ngoài trời. Kho sản phẩm lớn nhất trong 3 bộ.", "35.598 người dùng · 18.357 sản phẩm"],
        ["Toys and Games", "Review đồ chơi và trò chơi, sắp theo thời gian như hai bộ còn lại.", "19.412 người dùng · 11.924 sản phẩm"],
      ],
    },
    fen: {
      name:"FENRec", method:"full", metric:"Hit@5/10/20 · NDCG@5/10/20",
      steps:[test, ["Chấm toàn bộ kho", "Mô hình tính điểm trên toàn bộ tập item."],
        ["Xếp hạng và lấy Top-K", "Tìm hạng của phim test trên danh sách đã sắp."]],
      data:[
        ["Amazon Sports", "Chuỗi review dụng cụ thể thao và sản phẩm dùng ngoài trời."],
        ["Amazon Beauty", "Chuỗi review mỹ phẩm và sản phẩm chăm sóc cá nhân."],
        ["Amazon Toys", "Chuỗi review đồ chơi và trò chơi."],
        ["Yelp", "Review cơ sở kinh doanh như nhà hàng và dịch vụ. Paper dùng bản ghi sau 01/01/2019."],
      ],
    },
    cramer: {
      name:"CRAMER", method:"request", metric:"HR, NDCG, MRR @10 và @20",
      steps:[["Giữ phim cuối và request", "Mỗi lượt test có 1 phim đúng và 1 yêu cầu bằng văn bản."],
        randomSample, ["Xếp theo yêu cầu", "Request mask điều chỉnh cách mô hình chấm điểm."]],
      data:[
        ["ReDial", "Hội thoại gợi ý phim, giữ tương tác tích cực về các phim được đề cập.", "5.207 phim · 36.460 tương tác"],
        ["KuaiSAR", "Nhật ký tìm kiếm và gợi ý video ngắn trên Kuaishou.", "174.895 video · 260.243 tương tác sau lọc và lấy mẫu"],
        ["Amazon Beauty", "Review mỹ phẩm từ Amazon Reviews 2023. Giữ rating ≥ 4.", "44.977 sản phẩm sau lọc và lấy mẫu"],
        ["CDs & Vinyl", "Review đĩa CD và vinyl, có metadata, nội dung và thời gian. Giữ rating ≥ 4.", "76.368 sản phẩm sau lọc và lấy mẫu"],
      ],
    },
  };
  const labels = new Map(posters.map(poster => {
    const label = course.el("span", "", "demo-score");
    poster.append(label);
    if (popularity[poster.dataset.item]) {
      const bar = course.el("span", "", "protocol-weight");
      bar.setAttribute("aria-hidden", "true");
      bar.style.setProperty("--weight", popularity[poster.dataset.item] / Math.max(...Object.values(popularity)) * 100 + "%");
      poster.append(bar);
    }
    return [poster, label];
  }));
  target.classList.add("true-target");
  const paperOrder = Object.keys(paper);
  let selected = "sas", activeStage = -1;

  function showStage(title, headline, detail) {
    board.dataset.stage = activeStage;
    $("#course-protocol-view").textContent = title;
    $("#course-protocol-position").textContent = headline;
    $("#course-protocol-note").textContent = detail;
    [...flow.children].forEach((step, i) => {
      const button = $("button",step);
      step.classList.toggle("past", i < activeStage);
      if (i === activeStage) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
  }
  function showPosters(visible, labelFor) {
    beam.hidden = true;
    pool.hidden = false;
    pool.style.setProperty("--count", visible.length);
    pool.append(...visible);
    posters.forEach(poster => {
      poster.hidden = !visible.includes(poster);
      poster.classList.remove("protocol-picked","protocol-skipped");
    });
    visible.forEach((poster,i) => {
      labels.get(poster).textContent = labelFor(poster.dataset.item,i);
    });
  }
  function preview() {
    const { method } = paper[selected];
    const generative = method === "beam", full = method === "full";
    showPosters(generative ? [items.inception, items.dark, target] : posters, key => {
      if (key === "titanic") return "Phim test";
      if (generative || (!full && key === "inception")) return "Đã xem";
      return "Chưa xem";
    });
    showStage(generative ? "Chuỗi xem phim → phim test" : "Kho phim minh họa",
      "Phim cần tìm · Titanic",
      method === "request" ? "Yêu cầu minh họa: «Muốn xem phim tình cảm»." :
        generative ? "Encoder nhận lịch sử xem. Decoder sinh mã để tìm phim tiếp theo." :
        full ? "Giữ phim test trong kho để đo hạng sau khi chấm điểm." :
        "Phim đã xem không tham gia rút mẫu. Titanic được giữ làm phim đúng.");
  }
  function choose(key) {
    selected = key;
    activeStage = -1;
    const protocol = paper[key];
    board.dataset.method = protocol.method;
    setPressed("course-protocol",key);
    $("#course-dataset-title").textContent = "Dữ liệu trong " + protocol.name;
    $("#course-paper-datasets").replaceChildren(...protocol.data.map(([name, description, stats]) => {
      const row = course.el("li");
      row.append(course.el("h3",name), course.el("p",description));
      if (stats) row.append(course.el("small",stats));
      return row;
    }));
    $("#course-protocol-metrics").textContent = protocol.metric;
    flow.replaceChildren(...protocol.steps.map(([title, description], index) => {
      const step = course.el("li");
      const button = course.el("button");
      button.type = "button";
      button.setAttribute("aria-controls","course-protocol-demo");
      button.append(course.el("strong", title), course.el("span", description));
      button.addEventListener("click", () => go(index));
      step.append(button);
      return step;
    }));
    preview();
  }
  function drawNegatives(weighted) {
    const remaining = [...negatives];
    const weight = key => weighted ? popularity[key] : 1;
    // Fixed draws make the example repeatable. Each draw removes the selected film.
    return [.14, .76].map(quantile => {
      let offset = quantile * remaining.reduce((total,key) => total + weight(key), 0);
      const index = remaining.findIndex(key => (offset -= weight(key)) < 0);
      return remaining.splice(index,1)[0];
    });
  }
  function showBeam() {
    pool.hidden = true;
    beam.hidden = false;
    beam.replaceChildren(...[
      ["(2)", "(2, 9)", "(2, 9, 1, 0)", "The Godfather"],
      ["(7)", "(7, 1)", "(7, 1, 4, 0)", "Titanic"],
      ["(7)", "(7, 3)", "(7, 3, 2, 0)", "Mã không tồn tại"],
    ].map(([first, prefix, code, match], i) => {
      const row = course.el("div", "", i === 2 ? "beam-invalid" : "");
      row.append(course.el("code",first), course.el("span","→"), course.el("code",prefix), course.el("span","→"),
        course.el("code",code), course.el("span","→"), course.el("b",match));
      return row;
    }));
    showStage("Từ token đầu đến mã hoàn chỉnh", "Beam search sinh các mã có xác suất cao",
      "Tra từng chuỗi token hoàn chỉnh trong bảng ánh xạ Semantic ID → phim.");
  }
  function showEvaluation(stage) {
    if (stage === 0) { preview(); return; }
    const { method, steps } = paper[selected];
    const full = method === "full", weighted = method === "weighted";
    const request = method === "request", generative = method === "beam";
    const sample = full || generative ? [] : drawNegatives(weighted);
    const score = key => scores[key] + (request && key === "titanic" ? .18 : 0);

    if (stage === 1) {
      if (generative) { showBeam(); return; }
      if (full) {
        showPosters(posters, key => "Điểm " + score(key).toFixed(2));
        showStage("Chấm điểm cả kho phim", "6/6 phim được chấm điểm", "Trong paper, mô hình xếp trên toàn bộ tập item.");
        return;
      }
      showPosters([...negatives.map(key => items[key]),target], key => {
        if (key === "titanic") return "Phim test";
        return weighted ? "Trọng số " + popularity[key] : "Cùng cơ hội";
      });
      sample.forEach(key => items[key].classList.add("protocol-picked"));
      negatives.filter(key => !sample.includes(key)).forEach(key => items[key].classList.add("protocol-skipped"));
      showStage(steps[stage][0], "Rút 2 trong 4 phim chưa xem",
        (weighted ? "Trọng số cao tăng khả năng được chọn. " : "Các phim chưa xem có cùng cơ hội. ") +
        "Paper rút 100 negatives, ví dụ rút 2.");
      return;
    }

    const chosen = generative ? [items.godfather, target] : full ? posters : [...sample.map(key => items[key]), target];
    const ranking = generative ? chosen : [...chosen].sort((a,b) => score(b.dataset.item) - score(a.dataset.item));
    const oldRank = request ? 1 + sample.filter(key => scores[key] > scores.titanic).length : 0;
    showPosters(ranking, (key,i) => "#" + (i+1) + (generative ? " · Mã hợp lệ" : " · " + score(key).toFixed(2)));
    const rank = ranking.indexOf(target)+1;
    showStage(generative ? "Top phim có Semantic ID hợp lệ" : "Danh sách xếp theo điểm",
      "Titanic · hạng " + rank + "/" + ranking.length,
      generative ? "Một mã không có phim tương ứng đã bị loại." :
        request ? "Yêu cầu «phim tình cảm» đưa Titanic từ hạng " + oldRank + " lên hạng " + rank + " trên cùng mẫu." :
        full ? "Hạng phim đúng tính trên cả kho phim minh họa." :
          "Chỉ xếp phim test cùng những phim vừa rút mẫu.");
  }
  function go(stage) {
    activeStage = stage;
    showEvaluation(stage);
    animate(beam.hidden ? pool : beam, [{opacity:.55, transform:"translateY(6px)"}, {opacity:1, transform:"none"}], 230);
  }
  function advance() {
    if (activeStage + 1 < paper[selected].steps.length) {
      go(activeStage + 1);
      return;
    }
    choose(paperOrder[(paperOrder.indexOf(selected) + 1) % paperOrder.length]);
    go(0);
  }

  course.onStep(number, advance, () => {
    const key = selected, stage = activeStage;
    return () => {
      choose(key);
      if (stage >= 0) go(stage);
    };
  });
  $$("[data-course-protocol]").forEach(button => button.addEventListener("click", () => choose(button.dataset.courseProtocol)));
  course.reset(number, () => choose("sas"));

})();
