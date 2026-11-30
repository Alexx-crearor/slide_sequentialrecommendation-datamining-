"use strict";

(() => {
  const {el,row,block,flow,view,tag,kick,travel,register} = setup25;
  const items = ["cleanser","toner","serum","cream","sunscreen","remover"];
  const day = new Intl.DateTimeFormat("sv-SE",{timeZone:"UTC"});
  const count = n => new Intl.NumberFormat("vi-VN").format(n);
  const {reviews} = setupData;

  function table(headers, records, classes = []) {
    const out = el("table","","setup-table academic");
    const head = el("thead"), heading = el("tr"), body = el("tbody");
    headers.forEach(value => heading.append(el("th",value)));
    head.append(heading);
    records.forEach((values,i)=>{
      const tr=el("tr","",""+(classes[i] ?? ""));
      values.forEach(value=>{
        const td=el("td");
        if (value instanceof Node) td.append(value);
        else td.textContent=value;
        tr.append(td);
      });
      body.append(tr);
    });
    out.append(head,body);
    return out;
  }
  function animated(node,selector) {
    node.play=()=>kick($$(selector,node),65);
    return node;
  }
  function reviewTable() {
    return table(["User ID (bí danh)","Product ID / ASIN","Rating","Timestamp (UTC)"],
      reviews.records.map(([user,asin,rating,time])=>[user,asin,rating+"/5",day.format(new Date(time*1000))]));
  }
  function originalReviews() {
    const note=el("div","","setup-keyline");
    note.append(tag("Bản ghi thực"),el("span","User ID được đặt bí danh. ASIN, điểm và ngày giữ nguyên từ tệp nguồn."));
    return animated(view(block("Review sản phẩm Beauty trên Amazon",reviewTable()),note),"tbody tr");
  }
  function implicit() {
    const review=block("Review gốc · ví dụ",table(["User","Sản phẩm","Rating"],[
      ["U01",beauty.picture("cleanser"),"5/5"],["U01",beauty.picture("toner"),"3/5"],["U01",beauty.picture("serum"),"4/5"],
    ]));
    const events=block("Tương tác ngầm",table(["User","Sản phẩm","Đã tương tác"],[
      ["U01",beauty.picture("cleanser"),"1"],["U01",beauty.picture("toner"),"1"],["U01",beauty.picture("serum"),"1"],
    ]));
    const history=block("Lịch sử của U01",row(items.slice(0,3)),tag("t₁  →  t₂  →  t₃"));
    const root=view(flow(review,events,history),el("p","Recommender học từ việc người dùng đã tương tác và thứ tự tương tác.","setup-scene-note"));
    root.classList.add("setup-conversion");
    return animated(root,".setup-action-flow > *");
  }
  function population() {
    const populations=table(["Phạm vi","Users","Items","Interactions"],[
      ["Tệp đầu vào · Beauty 5-core",count(reviews.input.users),count(reviews.input.items),count(reviews.input.interactions)],
      ["Sau preprocessing","22.363","12.101","198.502"],
    ],["","setup-row-keep"]);
    const sample=el("div","","setup-sparse-grid");
    sample.setAttribute("role","img");
    sample.setAttribute("aria-label","Ma trận user–item minh họa. Đa số ô trống");
    const marked = new Set([1,57,81,121,174,219,237,263,303,396,458,601]);
    for(let i=0;i<640;i++) sample.append(el("i","",marked.has(i) ? "observed" : ""));
    const matrix=block("Ma trận user–item · minh họa",sample);
    const metrics=block("Tập đã xử lý",el("strong","8,88"),el("span","tương tác trung bình / user"),
      el("strong","99,927%"),el("span","ô chưa có tương tác"));
    metrics.classList.add("setup-population-metrics");
    const bottom=el("div","","setup-population-grid");
    bottom.append(matrix,metrics);
    return view(populations,bottom,el("p","Tệp đầu vào công khai đã là bản 5-core, nên các tổng số trùng nhau.","setup-scene-note"));
  }
  function datasetSummary() {
    const stats = el("div","","setup-summary-stats");
    [[reviews.input.users,"Users"],[reviews.input.items,"Items"],[reviews.input.interactions,"Interactions"]].forEach(([value,label])=>{
      stats.append(block(label,el("strong",count(value))));
    });
    const products = block("Sản phẩm minh họa",row(["cleanser","toner","serum"]),row(["cream","sunscreen","remover"]));
    const grid = el("div","","setup-summary-dataset");
    grid.append(block("Bản ghi review thật",reviewTable()), products);
    return animated(view(stats,grid,el("p","User ID đặt bí danh. ASIN, rating và thời điểm lấy từ tệp Amazon Beauty.","setup-scene-note")),
      ".setup-summary-stats > section");
  }
  register("dataset",[{name:"Dữ liệu",steps:[["Review gốc",originalReviews],["Review → lịch sử",implicit],["Quy mô và độ thưa",population]]}],datasetSummary);

  const duplicateRecords=[
    ["U01","ASIN A","t₁","5"],["U02","ASIN B","t₂","4"],["U01","ASIN A","t₃","3"],
    ["U01","ASIN C","t₄","5"],["U01","ASIN A","t₅","4"],
  ];
  const duplicateHeader=["User","ASIN","Timestamp","Rating"];
  function dedup(phase) {
    const input=block("Đầu vào · bản ghi minh họa",table(duplicateHeader,duplicateRecords,
      phase===0 ? [] : ["setup-row-keep","","setup-row-remove","","setup-row-remove"]));
    let out;
    if (phase===2) {
      out=block("Đầu ra · 1 bản ghi cho mỗi cặp",table(duplicateHeader,duplicateRecords.filter((_,i)=>i!==2&&i!==4),["setup-row-keep"]),
        tag("5 → 3 bản ghi"));
    } else {
      out=block(phase ? "Cùng cặp U01 × ASIN A" : "Khóa khử trùng",tag("User ID × ASIN"),
        el("p",phase ? "t₁ sớm nhất; t₃ và t₅ được loại." : "Cùng một người có thể đánh giá lại cùng sản phẩm."));
    }
    const root=view(flow(input,out));
    root.classList.add("setup-dedup");
    root.classList.toggle("is-pruned",phase===2);
    return animated(root,phase===2 ? ".setup-action-flow > section:last-child tbody tr" : ".setup-row-remove,.setup-row-keep");
  }
  const users=["U1","U2","U3","U4","U5","U6","U7"];
  const products=["I1","I2","I3","I4","I5","I6"];
  const stable = users.slice(0,5).flatMap(u=>products.slice(0,5).map(p=>[u,p]));
  const extra = [...products.slice(0,4).map(p=>["U6",p]),["U6","I6"],["U1","I6"],["U2","I6"],["U3","I6"],
    ["U7","I6"],["U7","I1"],["U7","I2"],["U7","I3"]];
  const removals=["U7","I6","U6"];
  const coreNotes=[
    ["Đếm bậc ở đầu vòng 1","U7 có 4 cạnh. I6 đang đủ 5 nhờ cạnh U7–I6."],
    ["Loại U7 · đếm lại","I6 mất cạnh với U7, từ 5 còn 4. Một item mới vi phạm ngưỡng."],
    ["Loại I6 · đếm lại","U6 mất cạnh với I6, từ 5 còn 4. Cần lọc thêm một vòng."],
    ["Loại U6 · 5-core ổn định","Còn 5 users × 5 items. Mỗi node có đúng 5 cạnh trong ví dụ."],
  ];
  function core(phase) {
    const gone=new Set(removals.slice(0,phase)), latest=removals[phase-1], next=removals[phase];
    const pairs=[...stable,...extra], visible=pairs.filter(pair=>!pair.some(id=>gone.has(id)));
    const degree=id=>visible.filter(pair=>pair.includes(id)).length;
    const svg=svgElement("svg",{viewBox:"0 0 780 447",class:"setup-core-graph",role:"img",
      "aria-label":"Đồ thị hai phía user–item. Vòng "+(phase+1)});
    const x=id=>id.startsWith("U") ? 146 : 634;
    const y=id=>57+(Number(id.slice(1))-1)*54;
    course.textSVG(svg,x("U1"),18,"Users","setup-graph-header","middle");
    course.textSVG(svg,x("I1"),18,"Items","setup-graph-header","middle");
    pairs.forEach(([u,p])=>{
      if ((gone.has(u)&&u!==latest)||(gone.has(p)&&p!==latest)) return;
      const kind=[u,p].includes(latest) ? "pruned" : [u,p].includes(next) ? "critical" : "normal";
      course.lineSVG(svg,x(u)+23,y(u),x(p)-23,y(p),{class:"setup-core-edge "+kind});
    });
    [...users,...products].forEach(id=>{
      if(gone.has(id)&&id!==latest) return;
      const kind=id===latest ? "pruned" : id===next ? "critical" : "normal";
      const group=svgElement("g",{class:"setup-core-node "+kind,"data-core-node":id,"data-degree":degree(id)});
      group.append(svgElement("circle",{cx:x(id),cy:y(id),r:21}));
      course.textSVG(group,x(id),y(id)+6,id,"setup-graph-label","middle");
      course.textSVG(group,x(id)+(id.startsWith("U") ? -38 : 38),y(id)+6,id===latest ? "×" : degree(id),
        "setup-graph-label",id.startsWith("U") ? "end" : "start");
      svg.append(group);
    });
    const info=block(coreNotes[phase][0],tag(phase===3 ? "Mọi bậc ≥ 5" : next+" có 4 < 5",phase===3?"":"setup-warning"),
      el("p",coreNotes[phase][1]),tag(visible.length+" cạnh còn lại"));
    const layout=el("div","","setup-core-layout");
    layout.append(svg,info);
    return view(layout,el("p","Đồ thị minh họa. Mỗi cạnh là một tương tác giữa user và item.","setup-scene-note"));
  }
  function idMapping(lookup) {
    const map=block("ID chuỗi → số nguyên",table(["Trường","Đầu vào","ID dùng trong mô hình"],[
      ["User","U01","1"],["User","U02","2"],["Item","ASIN A","41"],["Item","ASIN B","72"],["Item","ASIN C","96"],
    ]));
    const vectors=el("div","","setup-vector-board");
    [41,72,96].forEach((id,i)=>{
      const line=el("div","","setup-vector-row"+(i===0&&lookup?" vector-selected":""));
      line.append(el("b","E["+id+"]"));
      Array.from({length:7},(_,j)=>line.append(el("i","",((i*3+j*5)%7)<3?"vector-light":"")));
      vectors.append(line);
    });
    const root=view(flow(map,block("Embedding lookup",row(["cleanser"],["Item ID 41"]),vectors,
      tag("Hàng E[41]",lookup?"setup-warning":""))));
    root.classList.add("setup-id-mapping");
    return animated(root,lookup ? ".vector-selected" : ".setup-action-flow > section");
  }
  const unordered=[
    ["U01","cream","t₄"],["U02","shampoo","t₂"],["U01","cleanser","t₁"],
    ["U02","lipstick","t₁"],["U01","serum","t₃"],["U01","toner","t₂"],
  ];
  function sequence(sort) {
    const entry=block("Tương tác chưa sắp xếp",table(["User","Sản phẩm","Timestamp"],
      unordered.map(([u,id,t])=>[u,beauty.picture(id),t])));
    const histories=el("div","","setup-sequence-lanes");
    for(const user of ["U01","U02"]){
      const userEvents=unordered.filter(x=>x[0]===user);
      if(sort) userEvents.sort((a,b)=>a[2].localeCompare(b[2]));
      const r=row(userEvents.map(x=>x[1]),userEvents.map(x=>x[2]));
      histories.append(block(user,r));
    }
    const output=block(sort?"Sắp theo timestamp":"Gom nhóm theo User ID",histories);
    const root=view(flow(entry,output));
    root.classList.add("setup-sequence");
    root.play=()=>{
      const origins=$$(".setup-table .beauty-picture",entry);
      const target=$$(".beauty-picture",output);
      travel(origins,target,target.map(tile=>origins.findIndex(img=>img.dataset.beauty===tile.dataset.beauty)));
    };
    return root;
  }
  function pad(truncate) {
    const short=["cleanser","toner","serum"], long=["lipstick","shampoo","…","cream","sunscreen","remover"];
    const rail=el("div","","setup-pad-rail");
    rail.setAttribute("aria-label",truncate?"50 item cuối trong lịch sử":"47 PAD bên trái và 3 item thật");
    for(let i=0;i<50;i++) rail.append(el("i","",!truncate&&i<47?"pad-cell":"real-cell"));
    const input=block(truncate?"Input · 54 items":"Input · 3 items",row(truncate?long:short));
    if(truncate) Array.from($$(".beauty-tile",input)).slice(0,2).forEach(tile=>tile.classList.add("setup-removing"));
    const target=block("Input của mô hình · 50 vị trí",row(truncate?["…","cream","sunscreen","remover"]:["PAD","…","PAD",...short]),
      rail,tag(truncate?"Bỏ 4 item cũ nhất · giữ 50 gần nhất":"47 PAD bên trái · 3 item thật bên phải"));
    const root=view(input,target);
    root.classList.add("setup-padding");
    return animated(root,".setup-pad-rail i");
  }
  function preprocessingSummary(openDetail) {
    const items = el("div","","setup-summary-preprocess");
    const examples = [
      ["Khử trùng",["U01 · Item A · t₁","U01 · Item A · t₃"],"Giữ tương tác đầu tiên"],
      ["Iterative 5-core",["U7 có 4 cạnh → loại","I6 từ 5 còn 4 → lọc tiếp"],"Lặp tới khi bậc ≥ 5"],
      ["Mã hóa ID",["User U01 → 1","ASIN A → 41"],"ID số nguyên"],
      ["Tạo chuỗi",["t₃ · t₁ · t₂"],"t₁ → t₂ → t₃"],
    ];
    examples.forEach(([label,lines,result],i)=>{
      const card = el("button","","setup-summary-action");
      card.type = "button";
      card.append(el("strong",label));
      lines.forEach((line,j)=>card.append(el("span",line,i===0&&j===1 ? "setup-summary-discard" : "")));
      card.append(setup25.arrow("↓"), tag(result,"setup-positive"));
      if (i===3) card.append(row(["cleanser","toner","serum"],["t₁","t₂","t₃"]));
      card.addEventListener("click",()=>openDetail(i));
      items.append(card);
    });
    return animated(view(items),".setup-summary-action");
  }
  register("preprocess",[
    {name:"Khử trùng",steps:[["Đầu vào",()=>dedup(0)],["Nhóm trùng",()=>dedup(1)],["Giữ lần đầu",()=>dedup(2)]]},
    {name:"Iterative 5-core",steps:coreNotes.map((_,i)=>[["Đếm bậc","Vòng 1","Vòng 2","Vòng 3"][i],()=>core(i)])},
    {name:"ID Mapping",steps:[["Mã hóa ID",()=>idMapping(false)],["Embedding lookup",()=>idMapping(true)]]},
    {name:"Tạo chuỗi",steps:[["Gom theo user",()=>sequence(false)],["Sắp theo thời gian",()=>sequence(true)]]},
    {name:"PAD / Cắt ngắn",steps:[["Chuỗi ngắn",()=>pad(false)],["Chuỗi dài",()=>pad(true)]]},
  ],preprocessingSummary);

  function split() {
    const origin=block("6 sản phẩm theo thời gian",row(items));
    origin.classList.add("setup-split-origin");
    const groups=el("div","","setup-split-groups");
    [
      ["Train","153.776 tương tác",items.slice(0,4),"train"],
      ["Validation","22.363 targets",[items[4]],"val"],
      ["Test","22.363 targets",[items[5]],"test"],
    ].forEach(([title,total,part,type])=>{
      const box=block(title,row(part),el("strong",total));
      box.classList.add("setup-split-"+type);
      groups.append(box);
    });
    const root=view(origin,setup25.arrow("↓"),groups);
    root.classList.add("setup-split-visual");
    root.play=()=>travel($$(".beauty-tile",origin),$$(".beauty-tile",groups));
    return root;
  }
  function splitRole(kind) {
    if(kind==="train") {
      const x=block("Đầu vào train",row(items.slice(0,3)),tag("t₁, t₂, t₃"));
      const y=block("Tín hiệu next-item",row(items.slice(1,4)),tag("Target t₂, t₃, t₄"));
      const root=view(flow(x,y),el("p","Các mục tiêu học được xây từ tương tác trong Train. Masked-item dùng các vị trí được che trong cùng chuỗi Train.","setup-scene-note"));
      return animated(root,".beauty-tile");
    }
    const validation=kind==="val";
    const input=block(validation?"Đầu vào khi validation":"Đầu vào khi test",
      row(items.slice(0,validation?4:5)),tag(validation?"Train history":"Train + tương tác validation đã quan sát"));
    if(!validation) $(".beauty-row",input).lastElementChild.classList.add("setup-val-item");
    const target=block(validation?"Validation target":"Test target",row([items[validation?4:5]]),
      tag(validation?"Chọn cấu hình / checkpoint":"Giữ riêng tới đánh giá cuối",validation?"":"setup-warning"));
    target.classList.add(validation?"setup-split-val":"setup-split-test");
    const model=block("Checkpoint",tag("Tính điểm next item"));
    const root=view(flow(input,model,target));
    root.classList.add("setup-split-role");
    return animated(root,".setup-action-flow > *");
  }
  register("split",[{name:"Chia theo thời gian",steps:[
    ["Tách chuỗi",split],["Training",()=>splitRole("train")],["Validation",()=>splitRole("val")],["Test",()=>splitRole("test")],
  ]}],split);
})();
