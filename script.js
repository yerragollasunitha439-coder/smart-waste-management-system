const seedReports = [
  {id:"EW-1048",issue:"Overflowing dustbin",location:"Market Road, Ward 2",date:"2026-12-24",priority:"High",status:"Pending",description:"Community bin is nearly full."},
  {id:"EW-1047",issue:"Uncollected garbage",location:"Lake View Colony",date:"2026-12-23",priority:"Medium",status:"In Progress",description:"Waste has not been collected."},
  {id:"EW-1046",issue:"Street litter",location:"Bus Stand Junction",date:"2026-12-22",priority:"Low",status:"Completed",description:"Litter near the footpath."},
  {id:"EW-1045",issue:"Illegal dumping",location:"Park Entrance, Ward 5",date:"2026-12-21",priority:"High",status:"Pending",description:"Dumped waste reported by residents."}
];
const bins = [
  {id:"BIN-01",name:"Market Road",area:"Ward 2",level:92,last:"10:35 AM"},
  {id:"BIN-02",name:"Lake View Colony",area:"Ward 3",level:68,last:"10:28 AM"},
  {id:"BIN-03",name:"Bus Stand Junction",area:"Ward 1",level:84,last:"10:20 AM"},
  {id:"BIN-04",name:"Park Entrance",area:"Ward 5",level:37,last:"09:55 AM"},
  {id:"BIN-05",name:"School Road",area:"Ward 4",level:51,last:"09:42 AM"},
  {id:"BIN-06",name:"Community Centre",area:"Ward 6",level:97,last:"09:30 AM"}
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let reports = JSON.parse(localStorage.getItem("ecotrackReports") || "null") || seedReports;
let toastTimer;
function save(){localStorage.setItem("ecotrackReports",JSON.stringify(reports))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function esc(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function statusClass(s){return s.replace(/\s/g,"-")}
function statusBadge(s){return `<span class="status ${statusClass(s)}">${esc(s)}</span>`}
function priorityBadge(p){return `<span class="priority ${p}">${esc(p)}</span>`}
function counts(){return {total:reports.length,pending:reports.filter(r=>r.status!=="Completed").length,completed:reports.filter(r=>r.status==="Completed").length,attention:bins.filter(b=>b.level>=80).length}}
function renderOverview(){
 const c=counts();$("#statReports").textContent=c.total;$("#statPending").textContent=c.pending;$("#statBins").textContent=c.attention;$("#statCompleted").textContent=c.completed;$("#navReportCount").textContent=c.total;
 $("#recentReports").innerHTML=reports.slice(0,4).map(r=>`<tr><td class="report-id">${esc(r.id)}</td><td>${esc(r.location)}</td><td>${priorityBadge(r.priority)}</td><td>${statusBadge(r.status)}</td></tr>`).join("")||'<tr><td colspan="4">No reports yet.</td></tr>';
 $("#binOverview").innerHTML=bins.slice(0,4).map(b=>`<div class="bin-row"><strong>${esc(b.name)}</strong><small>${b.level}%</small><div class="progress"><span class="${b.level>=90?"danger":b.level>=80?"warn":""}" style="width:${b.level}%"></span></div></div>`).join("");
 const vals=[12,18,14,24,19,27,22],days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
 $("#weeklyChart").innerHTML=vals.map((v,i)=>`<div class="bar-group"><div class="bar" style="height:${v/30*100}%"></div><small>${days[i]}</small></div>`).join("");
}
function renderReports(){
 const q=$("#reportSearch").value.toLowerCase(),st=$("#statusFilter").value,pr=$("#priorityFilter").value;
 const rows=reports.filter(r=>(st==="all"||r.status===st)&&(pr==="all"||r.priority===pr)&&[r.id,r.issue,r.location].join(" ").toLowerCase().includes(q));
 $("#reportsTable").innerHTML=rows.map(r=>`<tr><td class="report-id">${esc(r.id)}</td><td>${esc(r.issue)}</td><td>${esc(r.location)}</td><td>${esc(r.date)}</td><td>${priorityBadge(r.priority)}</td><td>${statusBadge(r.status)}</td><td><select class="action-select" data-report="${esc(r.id)}" aria-label="Update status for ${esc(r.id)}"><option ${r.status==="Pending"?"selected":""}>Pending</option><option ${r.status==="In Progress"?"selected":""}>In Progress</option><option ${r.status==="Completed"?"selected":""}>Completed</option></select></td></tr>`).join("");
 $("#reportsEmpty").classList.toggle("hidden",rows.length!==0);
}
function renderBins(){
 $("#allBins").innerHTML=bins.map(b=>`<article class="bin-card"><div class="bin-card-top"><span class="bin-symbol">▤</span>${b.level>=80?'<span class="priority High">Needs collection</span>':'<span class="status Completed">Normal</span>'}</div><h3>${esc(b.name)}</h3><p>${esc(b.id)} · ${esc(b.area)}</p><div class="bin-level">${b.level}%</div><div class="progress"><span class="${b.level>=90?"danger":b.level>=80?"warn":""}" style="width:${b.level}%"></span></div><div class="bin-foot"><span>Fill level</span><span>Updated ${esc(b.last)}</span></div></article>`).join("");
}
function renderCollections(){
 const tasks=reports;$("#taskTotal").textContent=tasks.length;$("#taskProgress").textContent=tasks.filter(r=>r.status==="In Progress").length;$("#taskDone").textContent=tasks.filter(r=>r.status==="Completed").length;
 $("#collectionsTable").innerHTML=tasks.map(r=>`<tr><td class="report-id">TASK-${r.id.split("-")[1]}</td><td>${esc(r.location)}</td><td>Collection team</td><td>${statusBadge(r.status)}</td><td><select class="action-select" data-report="${esc(r.id)}"><option ${r.status==="Pending"?"selected":""}>Pending</option><option ${r.status==="In Progress"?"selected":""}>In Progress</option><option ${r.status==="Completed"?"selected":""}>Completed</option></select></td></tr>`).join("")||'<tr><td colspan="5">No collection tasks yet.</td></tr>';
}
function renderAnalytics(){
 const c=counts(),total=Math.max(reports.length,1),pending=reports.filter(r=>r.status==="Pending").length,progress=reports.filter(r=>r.status==="In Progress").length,done=reports.filter(r=>r.status==="Completed").length;
 const a=pending/total*100,b=progress/total*100,d=done/total*100;
 $("#statusChart").innerHTML=`<div class="donut" style="background:conic-gradient(#e9a342 0 ${a}%,#7189d8 ${a}% ${a+b}%,#39a878 ${a+b}% 100%)"><div class="donut-center"><strong>${reports.length}</strong><small>Reports</small></div></div><div class="legend"><div class="legend-item"><i class="legend-dot" style="background:#e9a342"></i>Pending · ${pending}</div><div class="legend-item"><i class="legend-dot" style="background:#7189d8"></i>In progress · ${progress}</div><div class="legend-item"><i class="legend-dot" style="background:#39a878"></i>Completed · ${done}</div></div>`;
 const priorities=["High","Medium","Low"];$("#priorityChart").innerHTML=priorities.map(p=>{const n=reports.filter(r=>r.priority===p).length;return `<div class="priority-line"><span>${p}</span><div class="progress"><span style="width:${n/total*100}%;background:${p==="High"?"#d95c58":p==="Medium"?"#e9a342":"#39a878"}"></span></div><strong>${n}</strong></div>`}).join("");
 const loc={};reports.forEach(r=>loc[r.location]=(loc[r.location]||0)+1);$("#locationStats").innerHTML=Object.entries(loc).map(([name,n])=>`<div class="location-item"><strong>${n}</strong><span>${esc(name)}</span></div>`).join("")||'<p class="muted">No location data yet.</p>';
}
function renderAll(){renderOverview();renderReports();renderBins();renderCollections();renderAnalytics()}
function showPage(name){
 $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 const labels={overview:"Overview",reports:"Waste Reports",bins:"Bin Monitoring",collections:"Collections",analytics:"Analytics"};
 $("#pageCrumb").textContent=labels[name]||"Overview";$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(){$("#reportModal").classList.remove("hidden")}
function closeModal(){$("#reportModal").classList.add("hidden");$("#reportForm").reset()}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$$("[data-open-report]").forEach(b=>b.addEventListener("click",openModal));
$("#quickReport").addEventListener("click",openModal);
$("#closeModal").addEventListener("click",closeModal);$("#cancelModal").addEventListener("click",closeModal);
$("#reportModal").addEventListener("click",e=>{if(e.target.id==="reportModal")closeModal()});
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#reportSearch").addEventListener("input",renderReports);$("#statusFilter").addEventListener("change",renderReports);$("#priorityFilter").addEventListener("change",renderReports);
document.addEventListener("change",e=>{
 if(e.target.matches("[data-report]")){const r=reports.find(x=>x.id===e.target.dataset.report);if(r){r.status=e.target.value;save();renderAll();toast(`${r.id} updated to ${r.status}.`)}}
});
$("#reportForm").addEventListener("submit",e=>{
 e.preventDefault();const fd=new FormData(e.currentTarget),file=fd.get("photo");
 const addReport=(photoName="")=>{
  const id="EW-"+(1049+reports.length-seedReports.length);
  reports.unshift({id,issue:fd.get("issue"),location:fd.get("location").trim(),date:new Date().toISOString().slice(0,10),priority:fd.get("priority"),status:"Pending",description:fd.get("description").trim(),photoName});
  save();renderAll();closeModal();showPage("reports");toast("Your waste report has been submitted.");
 };
 if(file&&file.size>0){if(file.size>2*1024*1024){toast("Please choose an image smaller than 2 MB.");return}addReport(file.name)}else addReport();
});
$("#exportBtn").addEventListener("click",()=>{
 const headers=["ID","Issue","Location","Date","Priority","Status","Description"];
 const lines=[headers,...reports.map(r=>headers.map(h=>r[({ID:"id",Issue:"issue",Location:"location",Date:"date",Priority:"priority",Status:"status",Description:"description"})[h]]||""))];
 const csv=lines.map(row=>row.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="ecotrack-waste-reports.csv";a.click();URL.revokeObjectURL(url);toast("CSV report exported.");
});
renderAll();
