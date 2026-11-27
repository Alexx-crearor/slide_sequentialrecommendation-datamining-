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
        ["Độ dài chuỗi", [["fen4", "fen4"]]], ["Compatibility", [["fenT2", "fenT2"]]],
      ],
    },
    cramer: {
      lenses: ["ReDial", "KuaiSAR", "Beauty", "CDs&Vinyl", "SASRec", "BERT4Rec"],
      views: [
        ["Performance / Efficiency", [["cramT1", "cram-recent"], ["cramT2", "cram-cost-sas"]]],
        ["Sensitivity", [["cram2", "cram2"], ["cram3", "cram3"]]],
        ["Request và scaling", [["cramT3", "cramT3"], ["cramT7", "cramT7"]]],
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
      if (column !== -1) return [.142 + .282 * column, .02, .274, .966];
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
    if (key.startsWith("cram-cost")) return [.01, .84, .975, .151];
    return null;
  }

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
        caption.textContent = originalAssets[key][2];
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
