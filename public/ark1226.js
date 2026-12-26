/* ARK-1226-FIRSTCOME: 상태 문구(data-fc)와 행사 목록(data-ev-rows)을 한국시간에 맞춰 바꾼다. 값은 #ark1226-data(src/ark1226/state.ts · events.ts)에서만 온다.
   미리보기 · 로컬에서만 ?lv1date=2026-12-27 또는 ?lv1date=2026-12-27T18:00 으로 시각을 바꿔 볼 수 있다. */
(function () {
  "use strict";
  if (window.ARK1226) return;
  var D;
  try { D = JSON.parse(document.getElementById("ark1226-data").textContent); } catch (e) { return; }
  var TELURL = "tel:" + D.tel.replace(/\D/g, "");
  function stamp() {
    if (/^(localhost|127\.0\.0\.1)$|\.vercel\.app$/.test(location.hostname)) {
      var q = /^(\d{4}-\d\d-\d\d)(T\d\d:\d\d)?$/.exec(new URLSearchParams(location.search).get("lv1date") || "");
      if (q) return q[1] + (q[2] || "T12:00");
    }
    return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16);
  }
  function fc(k) { return D.fc[k || "now"][stamp() >= D.open ? 1 : 0]; }
  function tel(s) { return s.replace("{tel}", D.tel); }
  function events() {
    var t = stamp();
    return D.events.filter(function (e) { return t >= e.start && t < e.end; }).map(function (e) {
      var o = {}, k;
      for (k in e) o[k] = e[k];
      o.href = e.button.href === "tel" ? TELURL : e.button.href;
      if (!e.sessions) return o;
      o.left = e.sessions.filter(function (s) { return t.slice(0, 10) <= s.d; });
      if (!o.left.length) return null;
      o.date = +o.left[0].d.slice(5, 7) + "." + o.left.map(function (s) { return s.day; }).join(" · ");
      o.week = o.left.map(function (s) { return s.week; }).join(" · ") + (o.left.length === e.sessions.length ? " 총 " : " 남은 ") + o.left.length + "회";
      return o;
    }).filter(Boolean);
  }
  function rows(full) {
    return events().map(function (e) {
      var go = full ? "<em>" + tel(e.more) + '</em><a href="' + e.href + '">' + e.button.label + "</a>" : "";
      return "<li><b>" + e.date + "</b><div><strong>" + e.title + "</strong><span>" + e.sub + "</span>" + go + "</div></li>";
    }).join("");
  }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function apply() {
    var st = stamp() >= D.open ? "open" : "before";
    if (document.documentElement.getAttribute("data-fc-stage") !== st) document.documentElement.setAttribute("data-fc-stage", st);
    each("[data-fc]", function (e) {
      var v = fc(e.getAttribute("data-fc"));
      if (e.textContent === v) return;
      if (e.firstChild && e.firstChild.nodeType === 3) e.firstChild.nodeValue = v; else e.textContent = v;
    });
    each("[data-ev-rows]", function (e) {
      var full = e.getAttribute("data-ev-rows") === "full", v = rows(full), key = stamp().slice(0, 13) + v.length;
      if (e.__ev !== key) { e.__ev = key; e.innerHTML = v; }
      var w = e.closest("[data-ev-wrap]");
      if (w && w.hidden !== !v) w.hidden = !v;
    });
  }
  window.ARK1226 = { data: D, stamp: stamp, fc: fc, events: events, tel: tel, telUrl: TELURL, apply: apply };
  apply();
  var q = 0;
  new MutationObserver(function () {
    if (q) return;
    q = setTimeout(function () { q = 0; apply(); }, 60);
  }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(apply, 15000);
})();
