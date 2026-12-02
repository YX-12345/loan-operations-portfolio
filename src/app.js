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
for (const [path, label] of [
  ["docs/metric_definitions.md", "Metric and review rule definitions"],
  [filePath+"data_quality_report.md", "Validation report"],
  ["docs/refresh_instructions.md", "Monthly refresh procedure"],
  ["docs/tableau_build_guide.md", "Tableau build guide"],
  ["demos/source-notes.md", "Client support references"],
]) {
  link(byId("docs"), label, path, true);
}
let tableauApi;
const compactDashboard = matchMedia("(max-width: 700px)");

for (const box of document.querySelectorAll("[data-view]")) {
  const view = window.TABLEAU_VIEWS?.[box.dataset.view];
  if (!view || !/^https:\/\/public\.tableau\.com\/views\/[\w-]+\/[\w-]+$/.test(view.url)) continue;

  const viewport = box.querySelector(".tableau-viewport");
  const status = box.querySelector(".tableau-status");
  const showButton = box.querySelector("button");
  let started = false;
  let ready = false;
  showButton.hidden = false;

  function resizeDashboard() {
    viewport.hidden = compactDashboard.matches && !started;
    if (viewport.hidden) return;
    const scale = compactDashboard.matches ? 1 : Math.max(0.82, Math.min(1, viewport.clientWidth / view.width));
    viewport.style.setProperty("--tableau-scale", scale);
    viewport.style.minHeight = Math.ceil(view.height * scale) + "px";
    if (ready) {
      status.textContent = Math.floor(view.width * scale) > viewport.clientWidth
        ? "Scroll horizontally to see the full dashboard."
        : "";
    }
  }

  const resizeObserver = new ResizeObserver(resizeDashboard);
  resizeDashboard();
  resizeObserver.observe(box);

  async function loadDashboard() {
    if (started) return;
    started = true;
    visibility.disconnect();
    showButton.hidden = true;
    resizeDashboard();
    viewport.setAttribute("aria-busy", "true");
    status.textContent = "Loading Tableau dashboard…";

    function showFallback() {
      clearTimeout(timeout);
      resizeObserver.disconnect();
      viewport.replaceChildren();
      viewport.hidden = true;
      viewport.removeAttribute("aria-busy");
      status.textContent = "The embedded dashboard could not load. Use the link above to open it in Tableau Public.";
    }

    const timeout = setTimeout(showFallback, 40000);
    try {
      tableauApi ??= import("https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js");
      const { TableauViz, TableauEventType } = await tableauApi;
      if (viewport.hidden) return;
      const viz = new TableauViz();
      viz.src = view.url;
      viz.width = viz.style.width = view.width + "px";
      viz.height = viz.style.height = view.height + "px";
      viz.device = "desktop";
      viz.toolbar = "bottom";
      viz.hideTabs = true;

      viz.addEventListener(TableauEventType.FirstInteractive, () => {
        clearTimeout(timeout);
        ready = true;
        viewport.removeAttribute("aria-busy");
        viewport.tabIndex = 0;
        resizeDashboard();
      }, { once: true });
      viz.addEventListener(TableauEventType.VizLoadError, showFallback, { once: true });
      viewport.append(viz);
    } catch {
      showFallback();
    }
  }

  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !compactDashboard.matches) loadDashboard();
  }, { rootMargin: "350px 0px" });
  visibility.observe(box);
  compactDashboard.addEventListener("change", () => {
    if (started) return;
    resizeDashboard();
    visibility.unobserve(box);
    visibility.observe(box);
  });
  showButton.addEventListener("click", loadDashboard);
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
