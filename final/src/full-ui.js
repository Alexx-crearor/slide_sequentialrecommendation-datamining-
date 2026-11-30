"use strict";

const fullDeck = (() => {
  $$("[data-movie-request]").forEach(node => {
    node.textContent = node.dataset.movieRequest === "plain" ? movieRequest : "?" + movieRequest + "?";
  });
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

  function openAsset(key, crop = null, lens = "", photo = null) {
    const [paperKey, , title] = originalAssets[key] || [];
    if (!paperKey) return;
    if (evidenceTables[key] && !photo) {
      openOverlay(title, body => {
        body.append(renderEvidenceTable(key, lens, true));
      });
      return;
    }
    openOverlay(title, body => {
      const svg = svgElement("svg", { class: "figure-zoom evidence-zoom", role: "img", "aria-label": title });
      const tools = document.createElement("div");
      tools.className = "zoom-controls";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "quiet";
      toggle.textContent = "Xem toàn bộ hình";
      const help = document.createElement("p");
      help.textContent = "Chọn vùng trên hình để phóng to.";
      tools.append(help, toggle);
      body.append(svg, tools);
      let full = !crop;
      let whole = null;
      let baseline = null;
      function draw(asset, region = null) {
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
          if (region) {
            const [x, y, rw, rh] = region;
            const left = Math.max(0, x - .02), top = Math.max(0, y - .045);
            baseline = [left * w, top * h, (Math.min(1, x + rw + .02) - left) * w,
              (Math.min(1, y + rh + .045) - top) * h];
            window.pilotMotion.zoom(svg, baseline, all);
          }
        };
        sample.src = assetPath(asset);
      }
      toggle.hidden = !crop;
      toggle.addEventListener("click", () => {
        full = !full;
        toggle.textContent = full ? "Về vùng đang phân tích" : "Xem toàn bộ hình";
        draw(full ? key : crop, full ? null : photo?.region);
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
      draw(crop || key, photo?.region);
    });
  }

  function renderTigerTable(key) {
    const benchmark = key === "tigT1";
    const { columns, datasets, underlined } = evidenceTables[key];
    const groups = Object.entries(datasets);
    const labels = {
      P5: "P5 [8]", Caser: "Caser [33]", HGN: "HGN [25]", GRU4Rec: "GRU4Rec [11]",
      BERT4Rec: "BERT4Rec [32]", FDSA: "FDSA [42]", SASRec: "SASRec [17]", "S3-Rec": "S³-Rec [44]",
      TIGER: "TIGER [Ours]", "LSH ID": "LSH SID", "RQ-VAE ID": "RQ-VAE SID",
    };
    const table = document.createElement("table");
    table.className = "academic evidence-table tiger-paper-table";
    table.dataset.table = key;
    table.createCaption().textContent = benchmark ? "Table 1 · Kết quả gợi ý tuần tự" : "Table 2 · So sánh phương pháp tạo ID";
    const labelColumn = document.createElement("colgroup");
    labelColumn.className = "tiger-method-column";
    table.append(labelColumn);
    groups.forEach(() => {
      const group = document.createElement("colgroup");
      group.span = columns.length - 1;
      table.append(group);
    });

    const header = table.createTHead();
    const groupRow = header.insertRow();
    const methodsHeader = document.createElement("th");
    methodsHeader.scope = "col";
    methodsHeader.rowSpan = 2;
    methodsHeader.textContent = "Methods";
    groupRow.append(methodsHeader);
    const metrics = header.insertRow();
    groups.forEach(([dataset]) => {
      const header = document.createElement("th");
      header.scope = "colgroup";
      header.colSpan = columns.length - 1;
      header.textContent = dataset;
      groupRow.append(header);
      columns.slice(1).forEach((metric, i) => {
        const [name, k] = metric.split("@");
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.classList.toggle("tiger-dataset-start", i === 0);
        cell.append(name, document.createElement("br"), "@" + k);
        metrics.append(cell);
      });
    });

    const body = table.createTBody();
    const firstDataset = groups[0][1];
    firstDataset.forEach(([method], rowIndex) => {
      const row = body.insertRow();
      const winner = method === (benchmark ? "TIGER" : "RQ-VAE ID");
      const improvement = benchmark && rowIndex === firstDataset.length - 1;
      row.classList.toggle("evidence-focus-row", winner);
      row.classList.toggle("tiger-gain-row", improvement);
      const label = document.createElement("th");
      label.scope = "row";
      if (improvement) label.setAttribute("aria-label", method);
      else label.textContent = labels[method] ?? method;
      row.append(label);
      groups.forEach(([dataset, scores]) => {
        scores[rowIndex].slice(1).forEach((value, i) => {
          const cell = row.insertCell();
          cell.textContent = value;
          cell.classList.toggle("tiger-dataset-start", i === 0);
          cell.classList.toggle("tiger-paper-underline", underlined?.[dataset][i] === method);
        });
      });
    });
    return table;
  }

  function renderEvidenceTable(key, lens = "", expanded = false) {
    if (key === "tigT1" || key === "tigT2") return renderTigerTable(key);
    const { columns, datasets } = evidenceTables[key];
    const dataset = Object.hasOwn(datasets, lens) ? lens :
      (Object.hasOwn(datasets, "Beauty") ? "Beauty" : Object.keys(datasets)[0]);
    let headers = columns;
    let rows = datasets[dataset];

    if (key === "cramT1" && (lens === "SASRec" || lens === "BERT4Rec")) {
      rows = rows.filter(([backbone]) => backbone === lens);
    }
    if (key === "fenT1" && !expanded) {
      headers = ["Chỉ số", "Baseline tốt nhất", "Điểm baseline", "FENRec", "Δ"];
      rows = rows.map(([metric, ...values]) => {
        const scores = values.slice(0, -2).map(Number);
        const best = scores.indexOf(Math.max(...scores));
        return [metric, columns[best + 1], values[best], ...values.slice(-2)];
      });
    }

    const table = document.createElement("table");
    table.className = "academic evidence-table";
    table.dataset.table = key;
    table.dataset.dataset = dataset;
    if (headers.length > 8) table.classList.add("evidence-table-dense");
    const caption = table.createCaption();
    caption.textContent = originalAssets[key][2] + (dataset ? " · " + dataset : "");
    const header = table.createTHead().insertRow();
    const markedColumn = key === "sas4" ? lens : "";
    headers.forEach(name => {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = name;
      cell.classList.toggle("evidence-focus", name === markedColumn);
      header.append(cell);
    });
    const body = table.createTBody();
    rows.forEach(row => {
      const tr = body.insertRow();
      const [label, method] = row;
      const strong = (
        key === "fenT3" && label === "FENRec" ||
        ["fenT1", "fenT2"].includes(key) && label === "NDCG@10" ||
        key === "cramT1" && method === "+CRAMER" ||
        ["cramT2", "cramT6"].includes(key) && label === "+CRAMER (Ours)" ||
        key === "bert3" && label === "BERT4Rec"
      );
      tr.classList.toggle("evidence-focus-row", strong);
      row.forEach((value, i) => {
        const isLabel = i === 0 || key === "cramT1" && i === 1;
        const cell = document.createElement(isLabel ? "th" : "td");
        if (isLabel) cell.scope = "row";
        if (headers[i] === markedColumn) cell.classList.add("evidence-focus");
        cell.textContent = value;
        tr.append(cell);
      });
    });
    return table;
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
    cramer: {
      lenses: ["ReDial", "KuaiSAR", "Beauty", "CDs&Vinyl", "SASRec", "BERT4Rec"],
      views: [
        ["Performance / Efficiency", [["cramT1"], ["cramT2"]]],
        ["Ngữ nghĩa yêu cầu", [["cramT3"]]],
      ],
    },
  };
  function sequenceEvidenceRegion(key, lens) {
    if (key === "sas-benchmark") {
      const row = groups.sequence.lenses.indexOf(lens);
      return row < 0 ? null : [.011, .215 + row * .191, .978, .191];
    }
    if (key === "sas-abl") {
      const col = groups.sequence.lenses.indexOf(lens);
      return col < 0 ? null : [.352 + col * .153, .015, .148, .96];
    }
    if (key === "bert-cloze") return lens === "Beauty" ? [.26, .06, .36, .92] : lens === "ML-1M" ? [.625, .06, .36, .92] : null;
    if (key === "bert2") {
      const row = ["Beauty", "Steam", "ML-1M"].indexOf(lens);
      return row < 0 ? null : [.02, .103 + row * .22, .959, .211];
    }
    return null;
  }
  const cramerSemantics = [
    "Ngữ nghĩa yêu cầu trên ReDial",
    "Với 100 người dùng, tỷ lệ phim lãng mạn trong top 10 là 28,6% khi không có yêu cầu, 43,2% khi yêu cầu rom-com và 13,5% khi yêu cầu tránh phim lãng mạn.",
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
          ["cramT1"],
          [lens === "BERT4Rec" ? "cramT6" : "cramT2"],
        ];
      }
      const reading = category === "cramer" && currentView === 1 ? cramerSemantics : null;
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
        const title = originalAssets[key][2];
        const photo = category === "sequence" ? { region: sequenceEvidenceRegion(asset, lens) } : null;
        if (evidenceTables[key] && !photo) {
          const caption = document.createElement("figcaption");
          const button = document.createElement("button");
          button.className = "quiet evidence-table-open";
          button.type = "button";
          button.textContent = "Phóng to bảng ↗";
          button.setAttribute("aria-label", "Phóng to " + title);
          button.addEventListener("click", () => openAsset(key, null, lens));
          caption.append(button);
          box.append(renderEvidenceTable(key, lens), caption);
        } else {
          const surface = document.createElement("button");
          surface.className = "evidence-surface";
          surface.type = "button";
          surface.setAttribute("aria-label", "Phóng to " + title);
          const image = new Image();
          image.src = assetPath(asset);
          image.alt = title;
          surface.append(image);
          if (photo?.region) {
            const [x, y, w, h] = photo.region;
            const mark = document.createElement("span");
            mark.className = "evidence-mark";
            Object.assign(mark.style, { left: x * 100 + "%", top: y * 100 + "%", width: w * 100 + "%", height: h * 100 + "%" });
            surface.append(mark);
          }
          surface.addEventListener("click", () => openAsset(key, asset, lens, photo));
          const caption = document.createElement("figcaption");
          caption.textContent = title;
          box.append(surface, caption);
        }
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
  $$("[data-evidence-table]").forEach(node => node.append(renderEvidenceTable(node.dataset.evidenceTable)));
  $$("[data-tiger-table]").forEach(node => node.append(renderTigerTable(node.dataset.tigerTable)));
  $$("[data-evidence]").forEach(buildEvidence);

  deck.addEventListener("click", event => {
    const destination = event.target.closest("button[data-jump]");
    const asset = event.target.closest("button[data-open-asset]");
    const calculation = event.target.closest("button[data-request-calculation]");
    if (destination) setSlide(slideIndex(destination.dataset.jump));
    if (asset) openAsset(asset.dataset.openAsset);
    if (calculation) {
      const type = calculation.dataset.requestCalculation;
      const template = $("#request-" + type + "-example");
      const title = type === "projection" ? "Projection · Từ embedding yêu cầu đến gate logits" :
        "Row–Column Vector · Từ logits đến gate hàng và cột";
      openOverlay(title, body => body.append(template.content.cloneNode(true)));
    }
  });

  ["survey", "sas", "bert", "tiger", "fen", "cramer"].forEach(key => {
    const li = document.createElement("li");
    li.append(sourceLink(paperPath(key), paper[key][0]), " ", sourceLink("https://arxiv.org/abs/" + paperArxiv[key], "arXiv:" + paperArxiv[key]));
    $("#references-list").append(li);
  });

  renderExperiment();
  window.fullDeck = { reset, arrive };
  return { itemTile, openAsset, onReset: (number, callback) => when(resets, number, callback),
    onArrive: (number, callback) => when(entry, number, callback) };
})();
