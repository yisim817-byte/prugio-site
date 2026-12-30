/* ARK-1223-A2RENEW W10 · 날짜가 걸린 항목은 이 파일 한 곳에서만 고친다(한국시간).
   HTML 의 data-on="이름" 은 종료 시각까지 보이고, data-after="이름" 은 종료 뒤에 보인다. */
(function () {
  "use strict";
  var AS_OF = "2026.12.27"; // 분양 현황 기준일. 화면의 data-asof 자리에 모두 이 값이 들어간다.
  var END = {
    evDraw: "2026-12-28T00:00:00+09:00",    // /event 12.27 경품 대축제
    evGift1: "2027-01-01T00:00:00+09:00",   // /event 계약 고객 사은품 1
    evGift2: "2027-01-04T00:00:00+09:00",   // /event 계약 고객 사은품 2 · 신년 타로점(evGift1 종료 뒤부터)
    evMagic1: "2027-01-07T00:00:00+09:00",  // /event 어린이 마술학교 회차(지난 회차는 빠진다)
    evMagic2: "2027-01-10T00:00:00+09:00",
    evMagic3: "2027-01-14T00:00:00+09:00",
    evMagic4: "2027-01-17T00:00:00+09:00"
  };
  // 만든 시각. 방문자 기기 시계가 이보다 느리면 이 시각으로 본다.
  var BUILT = Date.parse("2026-12-23T22:00:00+09:00");
  function now() {
    var h = location.hostname;
    if (h === "localhost" || h === "127.0.0.1" || /\.vercel\.app$/.test(h)) {
      var q = new URLSearchParams(location.search).get("lv1date"); // 미리보기 확인용
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return Date.parse(q + "T00:10:00+09:00");
    }
    return Math.max(Date.now(), BUILT);
  }
  function ended(k) { return now() >= Date.parse(END[k]); }
  var css = document.createElement("style");
  document.head.appendChild(css);
  function apply() {
    var t = Object.keys(END).map(function (k) {
      return "[data-" + (ended(k) ? "on" : "after") + '="' + k + '"]{display:none!important}';
    }).join("");
    if (css.textContent !== t) css.textContent = t;
  }
  // /fcfs 는 통합 관심고객등록(아파트 선택)으로 넘긴다. 유입 정보(utm · src)는 그대로 둔다.
  if (/^\/fcfs(\/|\/index\.html)?$/.test(location.pathname)) {
    var q = new URLSearchParams(location.search); q.set("product", "apt"); location.replace("/register?" + q);
  }
  document.documentElement.classList.add("js");
  apply();
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-asof]").forEach(function (e) { e.textContent = AS_OF; }); });
  setInterval(apply, 30000);
  window.A2 = { now: now, ended: ended };
})();
