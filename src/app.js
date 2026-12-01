const byId = id => document.getElementById(id);
const model = window.PORTFOLIO;
const format = new Intl.NumberFormat("en-US", {maximumFractionDigits: 0});
const filePath = "data/processed/";
function link(parent, label, url, download=false) {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = window.PREVIEW_FILES?.[url] || url;
  if(download || a.href.startsWith("data:")) a.download = url.split("/").pop();
  parent.append(a);
  return a;
}
for (const [file,label] of Object.entries({loan_portfolio:"Financing snapshot",annual_financial_flows:"Annual flows",project_reference:"Project reference",operational_review_flags:"Review flags",data_dictionary:"Field dictionary"}))
  link(byId("files"),label,filePath+file+".csv",true);
for (const [path,label] of [["docs/metric_definitions.md","Metric definitions"],[filePath+"data_quality_report.md","Validation report"],["docs/tableau_build_guide.md","Tableau build guide"],["docs/refresh_instructions.md","Monthly refresh"]]) {
  link(byId("docs"),label,path,true); byId("docs").append("　");
}
let apiLoaded = false;
for (const box of document.querySelectorAll("[data-view]")) {
  const raw = window.TABLEAU_VIEWS?.[box.dataset.view];
  if (!raw) continue;
  let url;
  try { url = new URL(raw); } catch {}
  if (!url || url.origin !== "https://public.tableau.com" || !/^\/views\/[^/]+\/[^/]+\/?$/.test(url.pathname)) {
    box.lastElementChild.textContent="Invalid Tableau view address. Check the dashboard configuration."; continue;
  }
  if (!apiLoaded) {
    const script=document.createElement("script");script.type="module";script.src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js";
    document.head.append(script);apiLoaded=true;
  }
  box.lastElementChild.textContent="Loading Tableau. If the view is unavailable, use the workbook link.";
  const viz=document.createElement("tableau-viz");viz.setAttribute("src",url.href);viz.setAttribute("toolbar","bottom");
  viz.addEventListener("firstinteractive",()=>{box.querySelector("span").hidden=true;});
  link(box,"Open workbook on Tableau Public",url.href);box.append(viz);
}
let page=0;
function renderQueue() {
  const reason=byId("reason").value, windowDays=Number(byId("days").value), term=byId("search").value.trim().toLowerCase();
  byId("days").disabled=reason!=="Closing window" && reason!=="All reasons";
  const found=(model?.queue||[]).filter(r=>(reason==="All reasons"||reason===r.review_flag) &&
    (r.review_flag!=="Closing window"||r.days_until_closing<=windowDays) && (byId("inst").value==="All"||r.institution===byId("inst").value) &&
    [r.financing_id,r.project_id,r.country,r.region].some(v=>String(v).toLowerCase().includes(term)));
  byId("result").textContent=!model?"Preview data unavailable. See the downloadable source tables.":found.length?
    (page*8+1)+"–"+Math.min(page*8+8,found.length)+" of "+format.format(found.length)+" checks":"No matching records. Try a broader filter.";
  byId("rows").replaceChildren();
  for (const r of found.slice(page*8,page*8+8)) {
    const row=byId("rows").insertRow();
    for(const [value,sub] of [[r.financing_id,r.project_id],[r.country,r.status],[r.closing_date],[r.days_until_closing],[r.undisbursed_usd==null?null:format.format(r.undisbursed_usd)],[r.review_flag,r.suggested_action]]) {
      const cell=row.insertCell();cell.textContent=value??"Unknown";if(sub){const s=document.createElement("small");s.textContent=sub;cell.append(s);}
    }
  }
  byId("prev").disabled=page===0;byId("next").disabled=(page+1)*8>=found.length;
}
for(const id of ["reason","days","inst","search"])byId(id).addEventListener("input",()=>{page=0;renderQueue();});
byId("next").onclick=()=>{page++;renderQueue();};byId("prev").onclick=()=>{page--;renderQueue();};
if(model){byId("records").textContent=format.format(model.count);byId("projects").textContent=format.format(model.projects);byId("period").textContent=model.period;byId("refresh").textContent=model.processed.replace("T"," ").replace("+00:00"," UTC");}
renderQueue();window.renderSupport(byId("support"));
const sections=[...document.querySelectorAll("main section[id]")];
function activeNav(){const active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop()||sections[0];for(const a of document.querySelectorAll("nav a"))a.classList.toggle("active",a.hash==="#"+active.id);}
addEventListener("scroll",activeNav,{passive:true});activeNav();

// Release hosting: assemble the two unchanged UTF-8 CSV chunks for download.
const portfolioDownload=[...document.querySelectorAll("#files a")].find(a=>a.getAttribute("href")==="data/processed/loan_portfolio.csv");
if(portfolioDownload){portfolioDownload.href="data/processed/loan_portfolio.part1.csv";portfolioDownload.addEventListener("click",async e=>{e.preventDefault();const original=portfolioDownload.textContent;portfolioDownload.textContent="Preparing download…";try{const chunks=await Promise.all([1,2].map(async n=>{const r=await fetch(filePath+"loan_portfolio.part"+n+".csv");if(!r.ok)throw Error("Download unavailable");return r.arrayBuffer();}));const url=URL.createObjectURL(new Blob(chunks,{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="loan_portfolio.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}catch(err){alert("Download unavailable. Please try again.");}finally{portfolioDownload.textContent=original;}});}
