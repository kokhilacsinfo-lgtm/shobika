const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const progress = $("#progress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
});
$("#year").textContent = new Date().getFullYear();

const menuToggle = $("#menuToggle"), mobileMenu = $("#mobileMenu");
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  menuToggle.textContent = mobileMenu.classList.contains("open") ? "✕" : "☰";
});
$$(".mobile-menu a").forEach(a => a.addEventListener("click", () => {
  mobileMenu.classList.remove("open"); menuToggle.textContent = "☰";
}));

const skillContent = {
  seo: ["SKILL / 01","⌕","Search Engine Optimization","Applying on-page and off-page SEO strategies, keyword research and website ranking improvements.","RESEARCH → OPTIMIZE → MONITOR"],
  google: ["SKILL / 02","◉","Google Analytics & Search Console","Tracking website performance, understanding organic search visibility and using data to identify opportunities.","TRACK → ANALYZE → REPORT"],
  ads: ["SKILL / 03","↗","Google Ads & Meta Ads","Creating, optimizing and monitoring paid campaigns across advertising platforms.","PLAN → LAUNCH → OPTIMIZE"],
  research: ["SKILL / 04","⌖","Market & Competitor Research","Studying customer behavior, competitor activity and industry trends to support marketing decisions.","OBSERVE → COMPARE → INSIGHT"],
  data: ["SKILL / 05","▥","Data Analytics & SWOT","Working with advertising and performance data, structured reports and SWOT analysis.","COLLECT → INTERPRET → PRESENT"],
  content: ["SKILL / 06","✳","Content Writing","Creating clear marketing content informed by audience needs, keywords and campaign objectives.","UNDERSTAND → WRITE → REFINE"]
};
$$(".skill-tab").forEach(btn => btn.addEventListener("click", () => {
  $$(".skill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const d = skillContent[btn.dataset.skill];
  $("#skillDetail").innerHTML = `<span class="detail-no">${d[0]}</span><div class="detail-icon">${d[1]}</div><h3>${d[2]}</h3><p>${d[3]}</p><div class="detail-foot">${d[4]}</div>`;
}));
$("#copyEmail").addEventListener("click", async () => {
  const btn = $("#copyEmail");
  try {
    await navigator.clipboard.writeText("shobikak11@gmail.com");
    btn.lastChild.textContent = "Copied ✓";
  } catch {
    btn.lastChild.textContent = "Email: shobikak11@gmail.com";
  }
});
