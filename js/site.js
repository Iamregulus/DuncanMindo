/* The family tree and the dark mode switch. The tree's people are in family.js. */
{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---- Dark mode: follows the phone or computer, unless the visitor flips the switch ---- */
const root = document.documentElement, mode = $("mode"), dark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : dark.matches;
const sync = () => mode.setAttribute("aria-checked", String(isDark()));
mode.onclick = () => {
  const t = isDark() ? "light" : "dark";
  root.dataset.theme = t;
  try { localStorage.setItem("guka-theme", t) } catch (e) {}
  sync();
};
dark.addEventListener?.("change", sync);
const themeWatch = new MutationObserver(sync);
themeWatch.observe(root, {attributes: true, attributeFilter: ["data-theme"]});
sync();

/* ---- Family tree ---- */
const byId = {};
PEOPLE.forEach(p => byId[p.id] = p);
PEOPLE.forEach(p => {
  p.parents = (p.parents || []).filter(x => byId[x]);
  p.partners = (p.partners || []).filter(x => byId[x]);
});
const ids = PEOPLE.map(p => p.id);
const kidsOf = id => ids.filter(k => byId[k].parents.includes(id));
const sibsOf = id => { const pa = byId[id].parents; return ids.filter(k => k !== id && byId[k].parents.some(x => pa.includes(x))) };
const label = id => byId[id].name + (byId[id].also ? ` (${byId[id].also})` : "");
/* Grandchildren share names, so where they appear out of their family they show whose child they are. */
const parentLine = o => o.relation === "Guka's grandchild" && o.parents[0] ? `${byId[o.parents[0]].name}'s child` : "";
const aboutOf = o => o.about || (parentLine(o) ? parentLine(o) + "." : "");
const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

const S = {view: "explore", focus: "mindo"};
const map = $("map"), panel = $("panel"), q = $("q"), hits = $("hits");

const card = (id, cls = "", withParent = false) => {
  const o = byId[id], sub = o.also || (withParent ? parentLine(o) : "");
  return `<button type="button" class="p ${cls}" data-id="${esc(id)}" aria-pressed="${id === S.focus}"><b>${esc(o.name)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
};

function explore() {
  const f = S.focus, o = byId[f];
  let h = "";
  if (o.parents.length) h += `<div class="lbl">Parents</div><div class="row">${o.parents.map(x => card(x)).join("")}</div><div class="v"></div>`;
  h += `<div class="focus"><div class="l"></div>${card(f, "me")}<div class="sp">${o.partners.map(x => `<span class="pw"><i aria-hidden="true"></i>${card(x, "part")}</span>`).join("")}</div></div>`;
  const ks = kidsOf(f);
  if (ks.length) h += `<div class="v"></div><div class="kids"><div class="grp"><div class="lbl">Children</div><div class="row">${ks.map(x => card(x)).join("")}</div></div></div>`;
  const sb = sibsOf(f);
  if (sb.length) h += `<div class="sibs"><div class="lbl">Brothers and sisters</div><div class="row">${sb.map(x => card(x)).join("")}</div></div>`;
  return h;
}
function everyone() {
  return `<div class="gens">` + GENERATIONS.map(([g, list]) =>
    `<div class="gen"><div class="lbl">${esc(g)}</div><div class="row">${list.filter(x => byId[x]).map(x => card(x, x === S.focus ? "on" : "", true)).join("")}</div></div>`
  ).join("") + `</div>`;
}
function side() {
  const o = byId[S.focus], t = aboutOf(o);
  const btn = S.view === "all" ? `<button type="button" class="back" data-id="${esc(S.focus)}" data-x="1">See their family</button>`
    : S.focus !== "mindo" ? `<button type="button" class="back" data-id="mindo" data-x="1">Back to Guka</button>` : "";
  return `<span class="rel">${esc(o.relation || "")}</span><h3>${esc(label(S.focus))}</h3>`
    + (o.years ? `<span class="yrs">${esc(o.years)}</span>` : "")
    + (t ? `<p>${esc(t)}</p>` : "")
    + (o.quote ? `<blockquote>“${esc(o.quote)}”<small>From <i>Without Fear or Favour</i></small></blockquote>` : "")
    + btn;
}
function render() {
  map.innerHTML = S.view === "all" ? everyone() : explore();
  map.classList.remove("fade"); void map.offsetWidth; map.classList.add("fade");
  panel.innerHTML = side();
  $("vExplore").setAttribute("aria-pressed", S.view === "explore");
  $("vAll").setAttribute("aria-pressed", S.view === "all");
}

document.addEventListener("click", e => {
  if (!e.target.closest(".find")) hits.classList.remove("on");
  const b = e.target.closest("[data-id]");
  if (!b || !byId[b.dataset.id]) return;
  const fromHits = !!b.closest("#hits"), fromMap = !!b.closest("#map");
  S.focus = b.dataset.id;
  if (fromHits || b.dataset.x) S.view = "explore";
  render();
  if (fromHits) { q.value = ""; hits.classList.remove("on") }
  if (fromHits || (fromMap && innerWidth < 900)) $("stage").scrollIntoView({behavior: smooth()});
});
$("vExplore").onclick = () => { S.view = "explore"; render() };
$("vAll").onclick = () => { S.view = "all"; render() };
q.addEventListener("input", () => {
  const v = q.value.trim().toLowerCase();
  if (!v) { hits.classList.remove("on"); hits.innerHTML = ""; return }
  const m = ids.filter(k => label(k).toLowerCase().includes(v)).slice(0, 7);
  hits.innerHTML = m.length
    ? m.map(k => `<button type="button" data-id="${esc(k)}">${esc(label(k))} <small>${esc([byId[k].relation, parentLine(byId[k])].filter(Boolean).join(", "))}</small></button>`).join("")
    : `<p class="none" style="padding:10px">No one by that name yet.</p>`;
  hits.classList.add("on");
});
q.addEventListener("keydown", e => {
  if (e.key === "Escape") { q.value = ""; hits.classList.remove("on") }
  if (e.key === "Enter") { const b = hits.querySelector("button"); if (b) b.click() }
});

/* Keeps the tree where it was when the Claude preview reloads; does nothing on the real site. */
window.claude?.hot?.snapshot?.(() => S);
const start = d => { if (d && byId[d.focus]) { S.focus = d.focus; S.view = d.view === "all" ? "all" : "explore" } render() };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
