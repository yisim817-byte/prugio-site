import { DATA, get, open, optionTotal, prune, range, rows, short, tax, won } from "./cost.js";
const $ = (s) => document.querySelector(s), box = $("[data-cost]"), list = $("[data-cost-list]");
const name = (t) => t.replace(/^(\d+)([A-D])$/, "$1㎡$2");
const h = location.hash.slice(1).toUpperCase();
let kind = h in DATA.ot ? "ot" : "apt", type = h in DATA[kind] ? h : "103B", ext = true, picks = {};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function kinds() {
  box.querySelectorAll("[data-kind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kind === kind));
  $("[data-cost-types]").innerHTML = Object.keys(DATA[kind]).map((t) => `<button type="button" data-t="${t}" aria-pressed="${t === type}">${t}</button>`).join("");
  const bar = $("[data-cost-types]"), cur = bar.querySelector('[aria-pressed="true"]');
  bar.scrollLeft = cur.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2;
}
function items() {
  const x = get(kind, type), row = (key, i, label, price, on, off) =>
    `<label${off ? ' class="is-off"' : ""}><input type="checkbox" data-o="${esc(key)}" data-i="${i}"${on ? " checked" : ""}${off ? " disabled" : ""}><span>${label}</span><b>${won(price)}</b></label>`;
  list.innerHTML = (kind === "apt" ? `<div class="oc">${row("", 0, "발코니 확장", x.ext, ext)}</div>${ext ? "" : '<p class="nts">발코니 비확장 시 추가선택품목은 선택할 수 없습니다</p>'}` : "") +
    x.opt.map(([n, alts]) => `<div class="oc" role="group" aria-label="${esc(n)}">` + alts.map(([a, price, cond], i) =>
      row(n, i, n + (a ? ` <small>${a}</small>` : ""), price, picks[n] === i, (kind === "apt" && !ext) || !open(cond, picks))).join("") + "</div>").join("");
}
function prices() {
  const { min, max } = range(kind, type), units = [...new Set(rows(kind, type).map((r) => r.unit))];
  $("#cost-unit").innerHTML = `<option value="min">최저 ${short(min.total)}</option><option value="max">최고 ${short(max.total)}</option>` + units.map((u) => `<option>${u}</option>`).join("");
  floors();
}
function floors() {
  const u = $("#cost-unit").value, f = $("#cost-floor"), pick = /동/.test(u);
  f.closest("label").hidden = !pick;
  f.innerHTML = pick ? rows(kind, type).filter((r) => r.unit === u).map((r) => `<option value="${r.floor}">${r.floor}층 ${short(r.total)}</option>`).join("") : "";
}
function sum() {
  const total = optionTotal(kind, type, picks, ext), u = $("#cost-unit").value;
  const row = range(kind, type)[u] || rows(kind, type).find((r) => r.unit === u && r.floor === +$("#cost-floor").value);
  const t = tax(kind, type, row, total), line = (a, b, c = "") => `<div><dt>${a}</dt><dd${c}>${b}</dd></div>`;
  $("[data-cost-sum]").textContent = won(total);
  $("[data-cost-name]").textContent = (kind === "apt" ? name(type) : "오피스텔 " + type);
  $("[data-cost-tax]").innerHTML = line("공급금액", won(row.total)) + line("과세표준", won(t.base)) + line(`취득세 ${t.rate}%`, won(t.acquisition)) +
    line("지방교육세", won(t.education)) + line("농어촌특별세", won(t.rural)) + line("합계", won(t.total), ' class="pr"');
}
function all() { kinds(); items(); prices(); sum(); }

box.addEventListener("click", (e) => {
  const b = e.target.closest("[data-kind],[data-t]");
  if (!b) return;
  if (b.dataset.kind) { if (b.dataset.kind === kind) return; kind = b.dataset.kind; type = kind === "apt" ? "103B" : Object.keys(DATA.ot)[0]; } else type = b.dataset.t;
  ext = true; picks = {}; all();
  box.querySelector(b.dataset.kind ? `[data-kind="${kind}"]` : `[data-t="${type}"]`).focus({ preventScroll: true });
});
list.addEventListener("change", (e) => {
  const { o, i } = e.target.dataset;
  if (!o) { ext = e.target.checked; if (!ext) picks = {}; }
  else { if (e.target.checked) picks[o] = +i; else delete picks[o]; picks = prune(kind, type, picks); }
  items(); sum();
  list.querySelector(`[data-o="${CSS.escape(o)}"][data-i="${i}"]`).focus({ preventScroll: true });
});
$("#cost-unit").addEventListener("change", () => { floors(); sum(); });
$("#cost-floor").addEventListener("change", sum);
all();
