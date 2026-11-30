"use strict";

(() => {
  const {el,row,block,flow,arrow,view,tag,kick,register} = setup25;
  const neural = Object.keys(course.names).filter(key=>key!=="mostpopular");
  const runSeeds = ["7","42","2026"];
  const sequence=["cleanser","toner","serum","cream","sunscreen","remover"];

  function format(value,digits=3) { return Number(value).toFixed(digits); }
  function animateItems(root, selector) {
    root.play=()=>kick($$(selector,root),76);
    return root;
  }
  function chart(series,yLabel,label,width=760) {
    const H=293, left=69,right=width-26,top=21,bottom=239;
    const values=series.flatMap(s=>s.points);
    const maxY=Math.max(...values.map(point=>point[1]))*1.08;
    const maxEpoch=Math.max(...values.map(point=>point[0]));
    const x=epoch=>left+(epoch-1)/Math.max(maxEpoch-1,1)*(right-left);
    const y=value=>bottom-value/maxY*(bottom-top);
    const svg=svgElement("svg",{viewBox:"0 0 "+width+" "+H,role:"img","aria-label":label,class:"setup-line-chart"});
    for(let i=0;i<=4;i++){
      const value=maxY*i/4;
      course.lineSVG(svg,left,y(value),right,y(value),{class:"setup-chart-grid"});
      course.textSVG(svg,left-9,y(value)+5,format(value,maxY<1?3:1),"setup-axis-text","end");
      const epoch=Math.round(1+i*(maxEpoch-1)/4);
      course.textSVG(svg,x(epoch),262,String(epoch),"setup-axis-text","middle");
    }
    course.textSVG(svg,left,16,yLabel,"setup-axis-text");
    course.textSVG(svg,right,287,"Epoch","setup-axis-text","end");
    series.forEach(({points,color,best})=>{
      const p=svgElement("polyline",{points:points.map(([a,b])=>x(a)+","+y(b)).join(" "),
        stroke:color,class:"setup-chart-line"});
      svg.append(p);
      if(best){
        const point=points.find(([epoch])=>epoch===best);
        if(point){
          const mark=svgElement("circle",{cx:x(point[0]),cy:y(point[1]),r:6,fill:color,stroke:"white","stroke-width":1.7});
          const title=svgElement("title");
          title.textContent="Checkpoint tốt nhất · epoch "+best+" · "+format(point[1],5);
          mark.append(title);
          svg.append(mark);
        }
      }
    });
    return svg;
  }
  function drawCharts(root) {
    if(reducedMotion.matches) return;
    $$(".setup-chart-line",root).forEach((line,i)=>{
      const length=line.getTotalLength();
      line.style.strokeDasharray=length;
      const a=line.animate([{strokeDashoffset:length},{strokeDashoffset:0}],
        {duration:620,delay:65+i*60,fill:"backwards",easing:"ease-out"});
      a.finished.then(()=>{line.style.strokeDasharray="";},()=>{line.style.strokeDasharray="";});
    });
  }
  function tuning(model) {
    const entries = courseData.tuning[model], cards=el("div","","setup-tune-cards");
    const colors=["#366c93","#b16a3f","#7660a0"];
    const all=entries.map(({trial,batch,dropout,lr,score,selected},i)=>{
      const color=selected?"#007982":colors[i];
      const chip=block("Cấu hình "+(trial+1),el("span",
        "Batch "+batch+" · Dropout "+dropout+" · LR "+lr),el("strong",format(score,5)),
        el("span",selected?"✓ Chọn cấu hình":"Validation tốt nhất","setup-trial-key"));
      chip.classList.add("setup-trial");
      if(selected) chip.classList.add("best");
      chip.style.setProperty("--trial-color",color);
      cards.append(chip);
      const points=setupData.tuning[model][trial];
      const peak=points.reduce((a,b)=>a[1]>=b[1]?a:b);
      return {points,color,best:selected?peak[0]:0};
    });
    const plot=chart(all,"Validation NDCG@10","Ba đường validation NDCG@10 ghi nhận trong Phase 5C");
    const panel=el("div","","setup-tuning-chart");
    panel.append(plot);
    const root=view(el("div","Phase 5C · 5 mô hình × 3 cấu hình · 15 trials · seed 7","setup-tune-foot"),cards,panel);
    root.classList.add("setup-tuning-view");
    root.play=()=>drawCharts(root);
    return root;
  }
  function tuningSummary(openDetail) {
    const grid=el("div","","setup-summary-tuning");
    neural.forEach((model,i)=>{
      const control=el("button","","setup-summary-action setup-summary-trials");
      control.type="button";
      control.append(el("strong",course.names[model]));
      courseData.tuning[model].forEach(({trial,score,selected})=>{
        const chip=el("span","","setup-summary-trial"+(selected ? " best" : ""));
        chip.append(el("span","Cấu hình "+(trial+1)),el("b",format(score,5)+(selected?" ✓":"")));
        control.append(chip);
      });
      control.addEventListener("click",()=>openDetail(i));
      grid.append(control);
    });
    return animateItems(view(el("div","5 neural models × 3 cấu hình · seed 7","setup-tune-foot"),grid,
      tag("✓ Chọn cấu hình có Validation NDCG@10 cao nhất","setup-positive")),".setup-summary-trials");
  }
  register("tuning",neural.map(key=>({name:course.names[key],steps:[["3 cấu hình",()=>tuning(key)]]})),tuningSummary);

  function batch() {
    const pack=el("div","","setup-batch-table");
    [
      ["u₁",["PAD","PAD","cleanser","serum","cream"]],
      ["u₂",["PAD","shampoo","toner","remover","lipstick"]],
      ["u₃",["PAD","PAD","PAD","sunscreen","toner"]],
    ].forEach(([name,ids])=>{
      const line=el("div","","setup-batch-line");
      line.append(el("b",name),row(ids));
      pack.append(line);
    });
    const target=block("Tensor batch",tag("[B, 50] · item IDs"),tag("PAD = 0"),el("div","B × L","setup-tensor"));
    const root=view(flow(block("Chuỗi trong train · rút gọn 5 vị trí",pack),target));
    root.classList.add("setup-training-view");
    return animateItems(root,".setup-batch-line");
  }
  function network(reverse=false) {
    const pipeline=flow(block(reverse?"Gradient về embedding":"Embedding lookup",
      row(sequence.slice(0,3)),tag(reverse?"∂L/∂E":"ID → vector")),
      block("SASRec-CE blocks",
        el("div","Causal Attention","setup-layer"),el("div","Feed Forward","setup-layer"),tag("Residual + Norm")),
      block(reverse?"Đạo hàm qua item scores":"Hidden → item logits",
        tag("hₜ × Eᵀ"),el("div",reverse?"∂L/∂scores":"12.101 điểm","setup-tensor")),
      block(reverse?"Bắt đầu tại loss":"Dự đoán next item",beauty.tile("cream",reverse?"Target đúng · CE":"Item cần chấm")));
    const root=view(pipeline);
    root.classList.add("setup-training-view");
    if (reverse) {
      const mark=el("div","","setup-gradient");
      mark.append(el("span","← Backpropagation · gradient truyền qua các lớp"),el("i"));
      root.append(mark,tag("Gradient clipping trước bước optimizer"));
      return animateItems(root,".setup-action-flow .setup-block");
    }
    return animateItems(root,".setup-action-flow > *");
  }
  const candidates=["cream","sunscreen","lipstick","shampoo"], logits=[2.3,1.4,1.2,.4];
  const exp=logits.map(Math.exp), mass=exp.reduce((a,b)=>a+b,0), probs=exp.map(s=>s/mass);
  function loss(reveal) {
    const strips=el("div","","setup-score-strip");
    candidates.forEach((item,i)=>{
      const tile=beauty.tile(item,beauty.names[item]);
      tile.append(el("b",reveal?format(probs[i],3):format(logits[i],1)));
      if(i===0) tile.classList.add("setup-hit-item");
      strips.append(tile);
    });
    const left=block(reveal?"Softmax · xác suất":"Item scores · logits",strips,
      tag("Ví dụ tính trên 4 item · mô hình chấm 12.101 item"));
    const right=block(reveal?"Cross-Entropy loss":"Target của lần học",beauty.tile("cream","Item kế tiếp đúng"),
      tag(reveal?"−ln("+format(probs[0],3)+") ≈ "+format(-Math.log(probs[0]),3):"So sánh với điểm dự đoán","setup-positive"));
    const root=view(flow(left,right));
    root.classList.add("setup-training-view");
    return animateItems(root,".setup-score-strip .beauty-tile");
  }
  function update() {
    const previous=el("div","","setup-weights"), updated=el("div","","setup-weights updated");
    for(let i=0;i<24;i++){
      previous.append(el("i","",i%3===0?"dark-weight":""));
      updated.append(el("i","",(i*7)%11<5?"dark-weight":""));
    }
    const epoch=el("div","","setup-cycle");
    epoch.append(tag("Train theo epoch"),arrow(),tag("Validation NDCG@10"),arrow(),tag("Lưu best checkpoint","setup-positive"));
    const root=view(flow(block("Weights Wₜ",previous),block("Adam",tag("Gradient đã clip"),tag("Optimizer step")),
      block("Weights Wₜ₊₁",updated)),epoch,el("p","↻ Lặp với batch tiếp theo và đánh giá định kỳ theo lịch validation.","setup-cycle-loop"));
    root.classList.add("setup-training-view");
    return animateItems(root,".setup-action-flow > *, .setup-cycle .setup-tag");
  }
  function curves() {
    const picker=document.createElement("select");
    picker.setAttribute("aria-label","Mô hình hiển thị đường cong huấn luyện");
    neural.forEach(key=>picker.add(new Option(course.names[key],key)));
    picker.value="sasrec_ce";
    const bar=el("div","","setup-curve-top");
    const label=el("label","E1 · seed 7 ");
    label.append(picker);
    bar.append(label);
    const charts=el("div","","setup-training-curves"), marks=el("div","","setup-keyline");
    const root=view(bar,charts,marks);
    root.classList.add("setup-training-view");
    function refresh() {
      const record=setupData.training[picker.value];
      charts.replaceChildren(
        block("Training loss",chart([{points:record.loss,color:"#4f7091"}],"Mean training loss","Training loss thực tế",570)),
        block("Validation NDCG@10",chart([{points:record.validation,color:"#007982",best:record.best}],
          "NDCG@10","Validation NDCG@10 thực tế và best checkpoint",570)));
      marks.replaceChildren(tag("Best checkpoint · epoch "+record.best,"setup-positive"),
        tag(record.early?"Early stopping · epoch "+record.epochs:"Hết budget · epoch "+record.epochs),
        el("span","Patience · 10 lượt validation"));
      drawCharts(root);
    }
    picker.addEventListener("change",refresh);
    root.play=refresh;
    return root;
  }
  function trainingSummary() {
    const phases=[
      block("Forward pass",row(sequence.slice(0,3)),el("span","Chuỗi → neural encoder","setup-layer"),tag("Item scores")),
      block("Loss",row(["cream"],["Target"]),tag("Điểm dự đoán ↔ target"),tag("Tính loss theo objective")),
      block("Backpropagation",el("span","←","setup-summary-gradient"),tag("∂L/∂W"),el("p","Gradient đi ngược qua các lớp.")),
      block("Cập nhật trọng số",el("span","W → W′","setup-tensor"),tag("Optimizer · Adam"),tag("Batch tiếp theo","setup-positive")),
    ];
    const root=view(flow(...phases),tag("Validation NDCG@10 → best checkpoint"));
    root.classList.add("setup-training-summary");
    root.play=()=>{
      if (reducedMotion.matches) return;
      phases.forEach((card,i)=>card.animate([
        {background:"#fff",transform:"translateY(0)"},
        {background:"#d6eeeb",transform:"translateY(-5px)",offset:.40},
        {background:"#fff",transform:"translateY(0)"},
      ],{duration:570,delay:100+i*400,easing:"ease-in-out"}));
    };
    return root;
  }
  register("training",[{name:"Huấn luyện",steps:[
    ["Batch",batch],["Forward",()=>network()],["Prediction",()=>loss(false)],["Loss",()=>loss(true)],
    ["Backprop",()=>network(true)],["Optimizer",update],["Epoch & checkpoint",curves],
  ]}],trainingSummary);

  function e1() {
    const host=el("div","","setup-design-fork");
    const modelRows=el("div","","setup-design-models");
    Object.keys(course.names).forEach(key=>{
      const line=el("div","","setup-run-line");
      const seeds=el("span","","setup-seed-list");
      (key==="mostpopular"?["1 lần"]:runSeeds).forEach(seed=>seeds.append(el("b",seed)));
      line.append(el("span",course.names[key]),seeds);
      modelRows.append(line);
    });
    const e1=block("E1 · Mô hình hoàn chỉnh",modelRows,tag("5 neural × 3 seeds + MostPopular = 16 runs","setup-positive"));
    const e2=block("E2 · Đổi từng yếu tố",
      tag("Chung Transformer backbone"),tag("Chung hyperparameters"),tag("4 variants × 3 seeds = 12 runs"));
    host.append(block("Cùng dữ liệu, split và đánh giá",tag("Amazon Beauty")),el("div","↙                      ↘","setup-fork-arrows"),e1,e2);
    return animateItems(view(host),".setup-run-line,.setup-fork-arrows");
  }
  function e2(index) {
    const rows=el("div","","setup-ablation-variants");
    const details=[
      ["A1","Causal","Next-item","BCE"],
      ["A2","Causal","Next-item","Full-softmax CE"],
      ["A3","Causal","Masked-item","Full-softmax CE"],
      ["A4","Bidirectional","Masked-item","Full-softmax CE"],
    ];
    details.forEach((values,i)=>{
      const col=el("article","","setup-ablation-card"+(i===index?" active":""));
      col.append(el("strong",values[0]));
      values.slice(1).forEach((value,j)=>col.append(tag(value,i===index&&index>0&&j===3-index ? "setup-warning" : "")));
      rows.append(col);
    });
    const root=view(block("Giữ backbone và hyperparameters",tag("Post-norm Transformer · 64d · 2 layers · 2 heads · max length 50"),
      tag("Seeds 7, 42, 2026 · 12 runs")),rows,
      el("p",["Mốc A1 · causal next-item BCE.","A2 · thay loss và phạm vi negative.","A3 · thay input corruption và cách chọn target.","A4 · mở attention hai chiều, giữ masked-item CE."][index],"setup-scene-note"));
    return animateItems(root,".setup-ablation-card.active .setup-tag");
  }
  function designSummary() {
    const fork=el("div","","setup-design-fork setup-summary-designs");
    const seeds=el("div","","setup-seed-list");
    seeds.append(...runSeeds.map(seed=>el("b",seed)));
    fork.append(
      block("3 random seeds cho mô hình neural",seeds),
      el("div","↙                      ↘","setup-fork-arrows"),
      block("E1 · So sánh mô hình",el("strong","16 runs","setup-summary-run-count"),tag("5 mô hình neural × 3 seeds + MostPopular")),
      block("E2 · So sánh có kiểm soát",el("strong","12 runs","setup-summary-run-count"),tag("4 biến thể × 3 seeds")));
    return animateItems(view(fork,el("div","Giao thức chung · Full-catalogue Evaluation · 12.101 sản phẩm","setup-tune-foot")),
      ".setup-block, .setup-fork-arrows");
  }

  function ranking() {
    const top=row(["lipstick","remover","shampoo"],["Hạng 1","Hạng 2 · target","Hạng 3"]);
    top.children[1].classList.add("setup-hit-item");
    const metric=el("div","","setup-rank-metrics");
    [["Recall@10","1"],["NDCG@10","0.631"],["RR@10","0.5"]].forEach(([label,value])=>metric.append(block(label,el("strong",value))));
    const root=view(flow(block("Lịch sử test",row(sequence.slice(0,5)),tag("Train + Validation")),
      block("Predictor đã chốt",tag("Neural models · best checkpoint"),tag("Chấm toàn catalogue · 12.101 items"),tag("Lọc item đã xem · giữ target")),
      block("Top-10 · 3 vị trí đầu",top)),metric,
      el("p","Hạng minh họa. MRR@10 lấy trung bình RR@10 trên toàn bộ user đánh giá.","setup-scene-note"));
    root.classList.add("setup-ranking-view");
    return animateItems(root,".setup-action-flow > *, .setup-rank-metrics > section");
  }
  function analysis() {
    const boxes=el("div","","setup-analysis-grid");
    [
      ["E1","So sánh hiệu năng mô hình","▂▅▇","e1"],
      ["E2","Attention và objective","▦","e2"],
      ["E7","Chi phí từ số đo đã lưu","◴","e7"],
      ["E8","Nhóm lỗi dự đoán","⊙",null],
    ].forEach(([key,title,icon,jump])=>{
      const card=block(key,el("div",icon,"setup-analysis-icon"),el("b",title));
      if(jump){
        const button=el("button","Xem kết quả ↗","quiet");
        button.type="button"; button.dataset.courseJump=jump;
        card.append(button);
      } else {
        const button=el("button","Xem kết quả ↗","quiet");
        button.type="button";
        button.addEventListener("click",()=>{setSlide(slideIndex("26"));$("[data-course-analysis=e8]").click();});
        card.append(button);
      }
      boxes.append(card);
    });
    return animateItems(view(boxes,el("p","Cùng giao thức đánh giá · bốn đầu ra từ các run và dự đoán đã lưu.","setup-scene-note")),".setup-analysis-grid > section");
  }
  register("designs",[
    {name:"E1 · Benchmark",steps:[["Hai nhánh",e1]]},
    {name:"E2 · Controlled",steps:[0,1,2,3].map(i=>["A"+(i+1),()=>e2(i)])},
    {name:"Giao thức chung",steps:[["Full catalogue",ranking],["Đầu ra E1 / E2 / E7 / E8",analysis]]},
  ],designSummary);
})();
