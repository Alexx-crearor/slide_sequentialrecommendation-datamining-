"use strict";

const fullDeck = (() => {
  $$("[data-movie-request]").forEach(node => { node.textContent = "?" + movieRequest + "?"; });
  $$("[data-movie-poster]").forEach(node => { node.src = mediaPath(node.dataset.moviePoster); });
  const resets = new Map();
  const entry = new Map();

  function itemTile(key, options = {}) {
    const node = document.createElement(options.select ? "button" : "div");
    node.className = "demo-item";
    if (options.select) node.type = "button";
    node.dataset.item = key;
    if (options.select) node.dataset.select = options.select;
    const photo = document.createElement("span");
    photo.className = "demo-photo";
    if (key === "?") {
      photo.classList.add("next-item");
      photo.textContent = "?";
    } else {
      const image = new Image();
      image.src = mediaPath(key);
      image.alt = "";
      image.draggable = false;
      photo.append(image);
    }
    const title = document.createElement("span");
    title.className = "demo-name";
    title.textContent = key === "?" ? "Phim tiếp theo" : moviesById[key].short;
    if (key !== "?") node.title = moviesById[key].title;
    node.append(photo, title);
    return node;
  }

  function reset(number) {
    (resets.get(number) || []).forEach(callback => callback());
  }

  function arrive(number) {
    (entry.get(number) || []).forEach(callback => callback());
  }

  function when(map, number, callback) {
    if (!map.has(number)) map.set(number, []);
    map.get(number).push(callback);
  }

  function openAsset(key, crop = null, region = null) {
    const [paperKey, page, title] = originalAssets[key] || [];
    if (!paperKey) return;
    openOverlay(title, body => {
      const svg = svgElement("svg", { class: "figure-zoom evidence-zoom", role: "img", "aria-label": title });
      const tools = document.createElement("div");
      tools.className = "zoom-controls";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "quiet";
      toggle.textContent = "Xem toàn bộ nguồn";
      const link = sourceLink(paper[paperKey][1] + "#page=" + page, "Mở paper · trang " + page);
      const help = document.createElement("p");
      help.textContent = "Chọn vùng trên hình để phóng to.";
      tools.append(link, help, toggle);
      body.append(svg, tools);
      let full = !crop;
      let whole = null;
      let baseline = null;
      function draw(asset, focus) {
        const sample = new Image();
        sample.onload = () => {
          if (!svg.isConnected) return;
          const w = sample.naturalWidth, h = sample.naturalHeight;
          const all = [0, 0, w, h];
          whole = all;
          baseline = all;
          delete svg.dataset.magnified;
          svg.setAttribute("viewBox", all.join(" "));
          svg.replaceChildren(svgElement("image", { href: assetPath(asset), width: w, height: h }));
          if (focus) {
            const [x, y, rw, rh] = focus;
            const box = [Math.max(0, x - .02) * w, Math.max(0, y - .045) * h,
              Math.min(1, rw + .04) * w, Math.min(1, rh + .09) * h];
            baseline = box;
            window.pilotMotion.zoom(svg, box, all);
          }
        };
        sample.src = assetPath(asset);
      }
      toggle.hidden = !crop;
      toggle.addEventListener("click", () => {
        full = !full;
        toggle.textContent = full ? "Về vùng đang phân tích" : "Xem toàn bộ nguồn";
        draw(full ? key : crop, full ? null : region);
      });
      svg.addEventListener("click", event => {
        if (!whole) return;
        if (svg.hasAttribute("data-magnified")) {
          delete svg.dataset.magnified;
          window.pilotMotion.zoom(svg, baseline, whole);
          return;
        }
        const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const width = baseline[2] * .56, height = baseline[3] * .56;
        const x = Math.max(0, Math.min(whole[2] - width, p.x - width / 2));
        const y = Math.max(0, Math.min(whole[3] - height, p.y - height / 2));
        svg.dataset.magnified = "";
        window.pilotMotion.zoom(svg, [x, y, width, height], whole);
      });
      draw(crop || key, region);
    });
  }

  const groups = {
    sequence: {
      lenses: ["Beauty", "Games", "Steam", "ML-1M"],
      views: [
        ["Benchmark / Cloze", [["sas3", "sas-benchmark"], ["bert3", "bert-cloze"]]],
        ["Ablation / Cloze", [["sas4", "sas-abl"], ["bert3", "bert-cloze"]]],
        ["BERT4Rec benchmark", [["bert2", "bert2"]]],
      ],
    },
    tiger: {
      lenses: ["Beauty", "Sports and Outdoors", "Toys and Games", "Random ID", "LSH ID", "RQ-VAE ID"],
      views: [
        ["Benchmark / ID ablation", [["tigT1", "tiger-benchmark"], ["tigT2", "tiger-abl"]]],
        ["Cold-start", [["tig5", "tig5"]]], ["Invalid IDs", [["tig6", "tig6"]]],
      ],
    },
    fen: {
      lenses: ["Beauty", "Yelp", "Sports", "Toys"],
      views: [
        ["Ablation", [["fenT3", "fen-abl"]]], ["Benchmark", [["fenT1", "fen-benchmark"]]],
        ["Độ dài chuỗi", [["fen4", "fen4"]]], ["Compatibility", [["fenT2", "fen-compatibility"]]],
      ],
    },
    cramer: {
      lenses: ["ReDial", "KuaiSAR", "Beauty", "CDs&Vinyl", "SASRec", "BERT4Rec"],
      views: [
        ["Performance / Efficiency", [["cramT1", "cram-recent"], ["cramT2", "cram-cost-sas"]]],
        ["Drop ratio", [["cram2", "cram-drop"]]], ["Request encoder", [["cram3", "cram-encoder"]]],
        ["Ngữ nghĩa yêu cầu", [["cramT3", "cram-request"]]], ["Scaling", [["cramT7", "cram-scaling"]]],
      ],
    },
  };

  function evidenceRegion(key, lens) {
    if (key === "sas-benchmark") {
      const row = ["Beauty", "Games", "Steam", "ML-1M"].indexOf(lens);
      return row < 0 ? null : [.011, .215 + row * .191, .978, .191];
    }
    if (key === "sas-abl") {
      const col = ["Beauty", "Games", "Steam", "ML-1M"].indexOf(lens);
      return col < 0 ? null : [.352 + col * .153, .015, .148, .96];
    }
    if (key === "bert-cloze") return lens === "Beauty" ? [.26, .06, .36, .92] : lens === "ML-1M" ? [.625, .06, .36, .92] : null;
    if (key === "bert2") {
      const row = ["Beauty", "Steam", "ML-1M"].indexOf(lens);
      return row < 0 ? null : [.02, .103 + row * .22, .959, .211];
    }
    if (["tiger-benchmark", "tiger-abl"].includes(key)) {
      const column = ["Sports and Outdoors", "Beauty", "Toys and Games"].indexOf(lens);
      if (column !== -1) return [.138 + .284 * column, .025, .283, .957];
      const row = ["Random ID", "LSH ID", "RQ-VAE ID"].indexOf(lens);
      return key === "tiger-abl" && row !== -1 ? [.004, .538 + row * .144, .993, .131] : null;
    }
    if (["fen-abl", "fen-benchmark"].includes(key)) {
      const row = ["Sports", "Beauty", "Toys", "Yelp"].indexOf(lens);
      return row < 0 ? null : [.01, .082 + row * .222, .979, .216];
    }
    if (["cram-recent", "cram-retail"].includes(key)) {
      const col = ["ReDial", "KuaiSAR", "Beauty", "CDs&Vinyl"].indexOf(lens);
      if (lens === "SASRec" || lens === "BERT4Rec") return [.01, lens === "SASRec" ? .145 : .55, .975, .40];
      return col < 0 ? null : [col % 2 ? .582 : .169, .01, .406, .98];
    }
    if (key === "fen-compatibility") {
      const row = ["Sports", "Beauty", "Toys", "Yelp"].indexOf(lens);
      return row < 0 ? null : [.006, .054 + row * .235, .987, .229];
    }
    if (key.startsWith("cram-cost")) return [.01, .84, .975, .151];
    return null;
  }

  const fenReadings = {
    Sports: { ablation: ["0,0361", "0,0339", "0,0354"], benchmark: ["0,0339", "6,49%"], compatible: ["5,47%", "5,32%"] },
    Beauty: { ablation: ["0,0608", "0,0585", "0,0593"], benchmark: ["0,0590", "3,05%"], compatible: ["0,24%", "3,73%"] },
    Toys: { ablation: ["0,0686", "0,0659", "0,0675"], benchmark: ["0,0662", "3,63%"], compatible: ["2,49%", "6,60%"] },
    Yelp: { ablation: ["0,0246", "0,0232", "0,0230"], benchmark: ["0,0220", "11,82%"], compatible: ["1,96%", "4,95%"] },
  };

  function fenExplanation(view, lens) {
    const { ablation: [full, noSoft, noHard], benchmark: [baseline, gain], compatible: [cl, duo] } = fenReadings[lens];
    return [
      [lens + " · Ablation", "NDCG@10 của FENRec đầy đủ: " + full + ".",
        "FENRec-S (" + noSoft + ") bỏ Time-Dependent Soft Labeling.",
        "FENRec-N (" + noHard + ") bỏ Enduring Hard Negatives Incorporation."],
      [lens + " · Benchmark", "NDCG@10 tăng từ " + baseline + " lên " + full + " (+" + gain + " so với baseline tốt nhất theo Table 1).",
        "Trên cả bốn tập, mức tăng trung bình so với baseline tốt nhất là 6,34% cho HIT và 5,99% cho NDCG."],
      [lens + " · Độ dài chuỗi", "Cột biểu diễn số người dùng theo độ dài lịch sử. Đường biểu diễn NDCG@20.",
        lens === "Yelp" ? "Các phương pháp contrastive cải thiện nhiều hơn ở nhóm chuỗi ngắn trên Yelp." :
          "Các phương pháp contrastive cải thiện nhiều hơn ở nhóm chuỗi dài trên các tập Amazon."],
      [lens + " · Compatibility", "Với NDCG@10, tích hợp FENRec cải thiện CL4SRec " + cl + " và DuoRec " + duo + " so với mô hình gốc."],
    ][view];
  }

  const cramerReadings = [
    null,
    ["Độ nhạy theo drop ratio", "Figure 2 đo NDCG@10 trung bình qua 5 lượt đánh giá cho mỗi cấu hình.",
      "Trong đa số trường hợp, ρ quanh 0,10 cân bằng tác động của yêu cầu và năng lực backbone. ρ quá thấp làm yêu cầu ảnh hưởng ít, còn ρ quá cao che quá nhiều trọng số."],
    ["Độ nhạy theo request encoder", "Figure 3 so sánh PLM dùng để khởi tạo request encoder theo NDCG@10.",
      "Theo bài báo, RoBERTa thường phù hợp với ReDial và Beauty, còn ModernBERT có lợi thế trên KuaiSAR và CDs&Vinyl."],
    ["Ngữ nghĩa yêu cầu trên ReDial", "Với 100 người dùng, tỷ lệ phim lãng mạn trong top 10 là 28,6% khi không có yêu cầu, 43,2% khi yêu cầu rom-com và 13,5% khi yêu cầu tránh phim lãng mạn."],
    ["Scaling trên KuaiSAR", "Table 7 tăng độ sâu BERT4Rec từ 4 đến 10 lớp. CRAMER cải thiện NDCG@10 ở cả bốn cấu hình.",
      "Chi phí tăng thêm tuyệt đối tăng theo độ sâu. So với backbone gốc, tỷ lệ tăng thời gian giảm từ 55,3% xuống 41,5%, tỷ lệ tăng bộ nhớ giảm từ 66,4% xuống 43,7%."],
  ];

  function buildEvidence(root) {
    const category = root.dataset.evidence;
    const group = groups[category];
    const number = root.closest(".slide").dataset.slide;
    const row = document.createElement("div");
    row.className = "row-heading evidence-controls";
    const tabs = document.createElement("div");
    tabs.className = "segmented";
    const select = document.createElement("select");
    select.className = "evidence-select";
    select.setAttribute("aria-label", "Dataset, cấu hình hoặc phương pháp cần tập trung");
    group.lenses.forEach(label => select.add(new Option(label, label)));
    const gallery = document.createElement("div");
    gallery.className = "evidence-gallery";
    const aside = $(".research-copy", root.closest(".slide"));
    const defaultSummary = category === "cramer" ? Array.from(aside.childNodes) : [];
    let currentView = 0;
    group.views.forEach(([label], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => { currentView = i; render(); });
      tabs.append(button);
    });
    row.append(tabs, select);
    root.append(row, gallery);

    function render(transition = true) {
      $$("button", tabs).forEach((button, i) => button.setAttribute("aria-pressed", String(i === currentView)));
      const lens = select.value;
      let assets = group.views[currentView][1];
      if (category === "cramer" && currentView === 0) {
        assets = [
          ["cramT1", ["Beauty", "CDs&Vinyl"].includes(lens) ? "cram-retail" : "cram-recent"],
          lens === "BERT4Rec" ? ["cramT6", "cram-cost-bert"] : ["cramT2", "cram-cost-sas"],
        ];
      }
      if (category === "fen" && currentView === 2) {
        assets = [["fen4", "fen-length-" + lens.toLowerCase()]];
      }
      const reading = category === "fen" ? fenExplanation(currentView, lens) :
        category === "cramer" ? cramerReadings[currentView] : null;
      if (reading) {
        aside.replaceChildren(...reading.map((line, i) => {
          const node = document.createElement(i === 0 ? "h2" : "p");
          node.textContent = line;
          return node;
        }));
      } else if (category === "cramer") {
        aside.replaceChildren(...defaultSummary);
        const bert = lens === "BERT4Rec";
        $("[data-efficiency-model]", aside).textContent = "Chi phí · " + (bert ? "BERT4Rec" : "SASRec") + " backbone";
        $("[data-efficiency-time]", aside).textContent =
          (bert ? "0,038 + 0,021 = 0,059" : "0,033 + 0,018 = 0,051") + " s mỗi yêu cầu.";
        $("[data-efficiency-memory]", aside).textContent =
          (bert ? "2.119,6 + 1.408,1 = 3.527,7" : "2.024,1 + 1.355,6 = 3.379,7") + " MiB peak GPU.";
      }
      select.hidden = category === "cramer" && currentView !== 0;
      gallery.dataset.view = String(currentView);
      gallery.replaceChildren();
      assets.forEach(([key, asset]) => {
        const box = document.createElement("figure");
        box.className = "evidence-figure";
        const surface = document.createElement("button");
        surface.className = "evidence-surface";
        surface.type = "button";
        surface.setAttribute("aria-label", "Phóng to " + originalAssets[key][2]);
        const image = new Image();
        image.src = assetPath(asset);
        image.alt = originalAssets[key][2];
        surface.append(image);
        const region = evidenceRegion(asset, lens);
        if (region) {
          const mark = document.createElement("span");
          mark.className = "evidence-mark";
          const [x, y, w, h] = region;
          Object.assign(mark.style, { left: x * 100 + "%", top: y * 100 + "%", width: w * 100 + "%", height: h * 100 + "%" });
          surface.append(mark);
        }
        surface.addEventListener("click", () => openAsset(key, asset, region));
        const caption = document.createElement("figcaption");
        caption.textContent = key === "fen4" ? "Figure 4 · (" + "abcd"[group.lenses.indexOf(lens)] + ") " + lens :
          asset === "cram-recent" ? "Table 1 · ReDial và KuaiSAR" :
          asset === "cram-retail" ? "Table 1 · Beauty và CDs&Vinyl" : originalAssets[key][2];
        box.append(surface, caption);
        gallery.append(box);
      });
      if (transition && !reducedMotion.matches) gallery.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 200 });
    }
    select.addEventListener("change", render);
    when(resets, number, () => { currentView = 0; select.selectedIndex = 0; render(false); });
    render(false);
  }

  function renderExperiment() {
    const values = JSON.parse($("#experimental-data")?.textContent || "{}");
    const asText = value => value == null ? "" : Array.isArray(value) ? value.join(", ") :
      typeof value === "object" ? Object.entries(value).map(([key, val]) => key + " " + val).join(" · ") : String(value);
    $$("[data-setup]").forEach(cell => { cell.textContent = asText(values.setup?.[cell.dataset.setup]); });
    const emptySections = [
      ["25", $$("[data-setup]").some(cell => cell.textContent.trim()), "Nhóm chưa điền cấu hình thực nghiệm."],
      ["26", values.benchmark?.length || values.insights?.length, "Nhóm chưa cập nhật kết quả xếp hạng."],
      ["27", values.efficiency?.length || values.cases?.length, "Nhóm chưa cập nhật số đo chi phí và các trường hợp dự đoán sai."],
    ];
    for (const [number, hasData, message] of emptySections) {
      if (hasData) continue;
      const note = document.createElement("p");
      note.className = "experiment-status";
      note.textContent = message;
      $(`.slide[data-slide="${number}"] .slide-heading`).append(note);
    }
    const formatMetric = value => typeof value === "object" && value !== null && Number.isFinite(value.mean) ?
      value.mean.toFixed(4) + (Number.isFinite(value.std) ? " ± " + value.std.toFixed(4) : "") : asText(value);
    function formatRows(target, rows, fields) {
      if (!rows?.length) return;
      const table = $(target + " tbody");
      table.replaceChildren();
      rows.slice(0, 6).forEach(record => {
        const row = table.insertRow();
        fields.forEach(field => { row.insertCell().textContent = formatMetric(record[field]); });
      });
    }
    formatRows("#experiment-benchmark", values.benchmark, ["model", "k", "hr", "recall", "ndcg", "mrr"]);
    formatRows("#experiment-efficiency", values.efficiency, ["model", "trainSeconds", "latencyMs", "peakVramMib"]);
    formatRows("#experiment-cases", values.cases, ["case", "groundTruth", "topK", "analysis"]);
    (values.insights || []).slice(0, 3).forEach(line => {
      const p = document.createElement("p");
      p.textContent = line;
      $("#experiment-insights").append(p);
    });
    const chartRows = (values.benchmark || []).filter(row => Number.isFinite(row.ndcg?.mean ?? row.ndcg)).slice(0, 6);
    const chart = $("#experiment-chart");
    if (chartRows.length) {
      const label = document.createElement("p");
      label.textContent = "NDCG theo mô hình và cutoff";
      chart.append(label);
      chartRows.forEach(row => {
        const wrapper = document.createElement("div");
        wrapper.className = "group-chart-row";
        const text = document.createElement("span");
        text.textContent = row.model + " · @" + row.k;
        const bar = document.createElement("i");
        bar.style.setProperty("--metric-width", Math.max(0, Math.min(1, row.ndcg.mean ?? row.ndcg)) * 100 + "%");
        const reading = document.createElement("strong");
        reading.textContent = formatMetric(row.ndcg);
        wrapper.append(text, bar, reading);
        chart.append(wrapper);
      });
    }
  }

  $$("[data-items]").forEach(container => {
    container.dataset.items.split(" ").forEach(key => container.append(itemTile(key, {
      select: container.dataset.select,
    })));
  });
  $$("img[data-asset]").forEach(img => { img.src = assetPath(img.dataset.asset); });
  $$("[data-evidence]").forEach(buildEvidence);

  deck.addEventListener("click", event => {
    const destination = event.target.closest("button[data-jump]");
    const asset = event.target.closest("button[data-open-asset]");
    if (destination) setSlide(slideIndex(destination.dataset.jump));
    if (asset) openAsset(asset.dataset.openAsset);
  });

  ["survey", "sas", "bert", "tiger", "fen", "cramer"].forEach(key => {
    const [title, path] = paper[key];
    const li = document.createElement("li");
    li.append(sourceLink(path, title), " ", sourceLink("https://arxiv.org/abs/" + paperArxiv[key], "arXiv:" + paperArxiv[key]));
    $("#references-list").append(li);
  });

  renderExperiment();
  window.fullDeck = { reset, arrive };
  return { itemTile, openAsset, onReset: (number, callback) => when(resets, number, callback),
    onArrive: (number, callback) => when(entry, number, callback) };
})();
