"use strict";

(() => {
  const {el,row,block,flow,arrow,view,tag,kick,register} = setup25;
  const history=["cleanser","toner","serum","cream"];
  function modelView(...nodes) {
    const root=view(...nodes);
    root.classList.add("setup-model-view");
    return root;
  }
  function hints(...labels) {
    const base=el("div","","setup-keyline");
    labels.forEach(label=>base.append(tag(label)));
    return base;
  }
  function vector(label, offset = 0) {
    const cells=el("div","","setup-embedding");
    cells.append(el("b",label));
    for(let i=0;i<7;i++) cells.append(el("i","",(i*3+offset)%7<3 ? "vector-light" : ""));
    return cells;
  }
  function attention(bidirectional, query = -1, size = 4) {
    const chart=el("div","","setup-visibility");
    chart.style.setProperty("--vis-size",size+1);
    chart.setAttribute("role","img");
    chart.setAttribute("aria-label",bidirectional?"Ma trận attention hai chiều":"Ma trận causal attention");
    chart.append(el("span","Q \\ K"));
    for(let i=1;i<=size;i++) chart.append(el("span",String(i)));
    for(let i=0;i<size;i++) {
      chart.append(el("span",String(i+1)));
      for(let j=0;j<size;j++) {
        const kind=bidirectional&&j>i?"future":j<=i?"visible":"blocked";
        chart.append(el("i","",kind+(i===query?" query":"")));
      }
    }
    return chart;
  }
  const sceneMotion = (root, selector) => {
    root.play=()=>kick($$(selector,root),80);
    return root;
  };
  function metricBars(rows, label) {
    const plot=el("div","","setup-mini-bars");
    plot.setAttribute("aria-label",label);
    rows.forEach(([id,fraction,value,style])=>{
      const line=el("div","","setup-mini-bar "+(style??""));
      const track=el("span");
      track.style.setProperty("--amount",fraction*100+"%");
      line.append(beauty.picture(id),el("span",beauty.names[id]),track,el("strong",value));
      plot.append(line);
    });
    return plot;
  }

  function popularity(ranking) {
    const eventsByUser=[
      ["serum","cream","cleanser"],["serum","cleanser","sunscreen"],
      ["serum","sunscreen","cream"],["lipstick","serum","cleanser"],
    ];
    const events=eventsByUser.flat();
    const counts=["serum","cleanser","cream","sunscreen","lipstick"].map(id=>{
      const count=events.filter(item=>item===id).length;
      return [id,count/4,String(count)];
    });
    if (!ranking) {
      const input=block("Tương tác Train · ví dụ",
        row(events.slice(0,6),["u₁","u₁","u₁","u₂","u₂","u₂"]),
        row(events.slice(6),["u₃","u₃","u₃","u₄","u₄","u₄"]));
      const stats=block("Đếm tần suất theo item",metricBars(counts,"Số lượt tương tác minh họa"));
      return sceneMotion(modelView(flow(input,stats),hints("Baseline thống kê","Điểm = tần suất Train","Thứ tự review không tham gia tính điểm")),".setup-mini-bar");
    }
    const excluded = counts.map((d,i)=>i===0||i===2?[...d,"seen-bar"]:d);
    const all=block("Hạng theo tần suất",metricBars(excluded,"Điểm phổ biến và item đã thấy"));
    const result=block("Top-3 sau khi bỏ item đã thấy",row(["cleanser","sunscreen","lipstick"],["#1","#2","#3"]),
      tag("Ví dụ đã xem: Serum, Kem dưỡng ẩm"));
    return sceneMotion(modelView(flow(all,result)),".setup-mini-bar,.beauty-tile");
  }
  function gru(scoring) {
    const curve=el("div","","setup-gru");
    history.slice(0,3).forEach((id,i)=>{
      if(i) curve.append(el("span","h"+i+" →","setup-recurrent-edge"));
      const column=el("div","","setup-gru-column");
      column.append(beauty.tile(id),vector("x"+(i+1),i),arrow("↓"),
        el("b","GRU","setup-gru-cell"),el("code","h"+(i+1)));
      if (scoring&&i===2) column.classList.add("setup-gru-final");
      curve.append(column);
    });
    const next=block(scoring?"Dự đoán item tiếp theo":"Truyền hidden state",
      scoring?beauty.tile("cream","Target đúng"):vector("hₜ",2),
      tag(scoring?"Item scores → full-softmax CE":"hₜ = GRU(xₜ, hₜ₋₁)"),
      el("p",scoring?"Output dùng chung bảng embedding item.":"Mỗi cell nhận item hiện tại và trạng thái từ bước trước."));
    return sceneMotion(modelView(flow(block("Item embeddings → GRU cells → hidden states",curve),next)),".setup-gru-column,.setup-recurrent-edge,.setup-action-flow > section:last-child");
  }

  function sasBackbone() {
    const input=block("Item + Positional Embeddings",
      row(history.slice(0,3)),vector("e(item₂)",1),vector("p₂",3),tag("Cộng tại từng vị trí"));
    const attn=block("Causal Self-Attention",attention(false,2),tag("Vị trí 3 thấy 1, 2, 3"));
    const layers=block("Feed Forward → Hidden",
      vector("h₃",4),tag("Lặp các SASRec blocks"),tag("Chấm điểm từ hₜ"));
    return sceneMotion(modelView(hints("Backbone dùng chung cho SASRec-BCE và SASRec-CE"),flow(input,attn,layers)),
      ".setup-action-flow > *, .setup-visibility .query");
  }
  function sasTargets() {
    const paired=el("div","","setup-aligned-pairs");
    paired.append(row(history.slice(0,3),["Đầu vào t₁","Đầu vào t₂","Đầu vào t₃"]),
      row(history.slice(1),["Target t₂","Target t₃","Target t₄"]));
    return sceneMotion(modelView(block("Dịch target sang tương tác kế tiếp",paired),
      hints("Mỗi hₜ dự đoán item tại t+1","Mẫu trong chuỗi Train")),".setup-aligned-pairs .beauty-tile");
  }
  function bce() {
    const scoring=block("Tại vị trí t₃",vector("h₃",4),tag("Chấm hai item"));
    const pair=el("div","","setup-bce-pair");
    pair.append(block("Positive",beauty.tile("cream","Item kế tiếp"),tag("↑ Tăng logit","setup-positive")),
      block("Sampled negative",beauty.tile("shampoo","Ngoài lịch sử Train"),tag("↓ Giảm logit","setup-warning")));
    const objective=block("Binary Cross-Entropy",tag("BCE(s⁺, 1) + BCE(s⁻, 0)"),el("p","Một mẫu âm cho mỗi target hợp lệ."));
    return sceneMotion(modelView(flow(scoring,pair,objective)),".setup-action-flow > *");
  }
  function ce() {
    const output=metricBars([
      ["cream",.83,"↑","winner-bar"],["lipstick",.50,""],["sunscreen",.29,""],["shampoo",.22,""],
    ],"Điểm minh họa. Kem dưỡng là target đúng.");
    const backbone=block("Cùng SASRec backbone",vector("h₃",4),tag("Item + Positional · Causal · Feed Forward"));
    const logits=block("Tính điểm toàn catalogue",output,tag("12.101 item logits"));
    const ce=block("Softmax → CE",beauty.tile("cream","Target"),tag("−log p(item đúng)","setup-positive"));
    return sceneMotion(modelView(flow(backbone,logits,ce)),".setup-action-flow > *");
  }
  function bert(inference) {
    const input=block(inference?"Lịch sử + [MASK] cuối":"Che một tương tác trong chuỗi Train",
      row(inference?[...history,"MASK"]:["cleanser","MASK","serum","cream"]),
      tag("Item + Positional Embeddings"));
    const enc=block("Bidirectional Transformer",attention(true,inference?4:1,inference?5:4),
      tag(inference?"[MASK] ở cuối đọc toàn bộ lịch sử":"Vị trí mask đọc cả hai phía"));
    const predict=block(inference?"Dự đoán next item":"Khôi phục tại vị trí [MASK]",
      beauty.tile(inference?"sunscreen":"toner",inference?"Một gợi ý minh họa":"Target tại vị trí 2"),
      tag(inference?"Item scores tại [MASK] cuối":"Cross-Entropy tại vị trí bị che"));
    const root=modelView(flow(input,enc,predict));
    root.classList.add("setup-bert-view");
    return sceneMotion(root,".setup-action-flow > *");
  }

  function softLabels() {
    const context=el("div","","setup-dual-row");
    context.append(block("Prefix trong Train",row(["cleanser","toner","serum"])),
      block("Tối đa 3 tương tác kế tiếp trong Train",row(["cream","sunscreen","remover"],["j=0","j=1","j=2"])));
    const weights=[1,.2,.04], sum=weights.reduce((a,b)=>a+b);
    const hard=block("Hard label",metricBars(["cream","sunscreen","remover"].map((id,i)=>[id,i===0?1:0,i===0?"100%":"0%"]),"Hard label"));
    const soft=block("Future-enhanced soft labels · γ = 0.2",metricBars(
      ["cream","sunscreen","remover"].map((id,i)=>[id,weights[i]/sum,(100*weights[i]/sum).toFixed(1)+"%"]),"Soft labels"));
    const compare=el("div","","setup-dual-row");
    compare.append(hard,soft);
    return sceneMotion(modelView(context,compare),".setup-mini-bar");
  }
  function embedding(kind) {
    const svg=svgElement("svg",{viewBox:"0 0 690 320",class:"setup-embedding-space",role:"img",
      "aria-label":"Không gian embedding mô phỏng của FENRec"});
    svg.append(svgElement("path",{d:"M38 275H657M75 285V32",class:"setup-embed-axis"}));
    function dot(x,y,label,cls,from) {
      const g=svgElement("g",{class:cls});
      g.append(svgElement("circle",{cx:x,cy:y,r:9}));
      course.textSVG(g,x+13,y-8,label,"setup-embedding-label");
      if(from){
        g.style.setProperty("--emb-x",from[0]-x+"px");
        g.style.setProperty("--emb-y",from[1]-y+"px");
        g.classList.add("setup-embed-move");
      }
      svg.append(g);
    }
    dot(275,170,"Anchor","embed-anchor");
    if(kind==="contrast") {
      dot(318,128,"Positive","embed-positive",[467,58]);
      dot(540,232,"Negative","embed-negative",[345,213]);
      dot(142,73,"Tâm cụm gần nhất","embed-cluster");
    } else {
      dot(522,233,"Easy negative","embed-negative");
      dot(385,91,"Negative trong batch","embed-negative");
      dot(351,124,"Enduring negative","embed-mixed",[385,91]);
      svg.append(svgElement("path",{d:"M279 166L349 124L381 94",class:"setup-embed-mix-path"}));
    }
    return svg;
  }
  function contrast() {
    const point=block("Không gian embedding · mô phỏng",embedding("contrast"));
    const explanation=block("Hai tín hiệu contrastive",tag("Coarse · Cùng next-item target"),
      row(["cleanser","toner","cream"],["Anchor","Positive","Target chung"]),
      tag("Fine · Tâm K-means gần nhất"),el("p","Tạo 256 cụm Lloyd từ prefix Train."));
    return modelView(flow(point,explanation));
  }
  function hardNegatives() {
    const chart=block("Tạo enduring negative · mô phỏng",embedding("hard"));
    const procedure=block("Hard negatives sau warm-up",
      tag("Epoch 1–20 · warm-up"),tag("Epoch ≥ 21 · nhánh hard negatives","setup-warning"),
      el("p","Chuẩn hóa, trộn anchor và negative hợp lệ trong batch, rồi khôi phục norm."),
      tag("λ mix = 0.4 · stop gradient"),el("p","Loss bổ sung nhánh mixed và noise negatives."));
    return modelView(flow(chart,procedure));
  }
  function fenLoss() {
    const encoded=block("Causal FENRec encoder",row(["cleanser","toner","serum"]),vector("h cuối",4));
    const branches=el("div","","setup-fen-branches");
    branches.append(block("Recommender",tag("Soft-label CE")),block("Coarse contrastive",tag("Cặp cùng target")),
      block("Fine contrastive",tag("Tâm K-means")));
    const total=block("Tối ưu chung",tag("Lrec + 0.30 Lcoarse + 0.05 Lfine","setup-positive"),
      el("p","Các hệ số dùng trong cấu hình E1 đã chọn."));
    return sceneMotion(modelView(flow(encoded,branches,total)),".setup-fen-branches > section");
  }

  function architectureSummary(openDetail) {
    const items = el("div","","setup-summary-models");
    const entries = [
      ["MostPopular",["Tần suất train","Xếp theo độ phổ biến","Top-K"]],
      ["GRU4Rec-CE",["Embedding","GRU · h₁ → h₂","Next-item CE"]],
      ["SASRec-BCE",["Embedding + vị trí","Causal Attention","Sampled BCE"]],
      ["SASRec-CE",["Embedding + vị trí","Causal Attention","Full-softmax CE"]],
      ["BERT4Rec",["[MASK]","Bidirectional Attention","Masked-item CE"]],
      ["FENRec",["Lịch sử","Causal encoder","Soft labels + Contrastive"]],
    ];
    entries.forEach(([model,steps],i)=>{
      const card=el("button","","setup-summary-action setup-model-summary");
      card.type="button";
      const title=el("span","","setup-model-summary-head");
      title.append(beauty.picture(["cleanser","toner","serum","serum","sunscreen","cream"][i]),el("strong",model));
      const path=el("span","","setup-model-summary-path");
      steps.forEach((step,j)=>{
        if (j) path.append(arrow());
        path.append(el("span",step));
      });
      card.append(title,path);
      card.addEventListener("click",()=>openDetail(i));
      items.append(card);
    });
    return sceneMotion(view(items),".setup-model-summary");
  }
  register("architecture",[
    {name:"MostPopular",steps:[["Đếm tần suất",()=>popularity(false)],["Lọc và xếp hạng",()=>popularity(true)]]},
    {name:"GRU4Rec-CE",steps:[["GRU theo thời gian",()=>gru(false)],["Hidden → item scores",()=>gru(true)]]},
    {name:"SASRec-BCE",steps:[["Backbone",sasBackbone],["Dịch target",sasTargets],["Positive / Negative",bce]]},
    {name:"SASRec-CE",steps:[["Backbone",sasBackbone],["Full-softmax CE",ce]]},
    {name:"BERT4Rec",steps:[["Training",()=>bert(false)],["Inference",()=>bert(true)]]},
    {name:"FENRec",steps:[["Soft labels",softLabels],["Contrastive",contrast],["Enduring negatives",hardNegatives],["Tối ưu chung",fenLoss]]},
  ],architectureSummary);
})();
