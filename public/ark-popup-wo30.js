/* 첫 화면 팝업(직원 사이트 공통). ARK-1226-FIRSTCOME: 전 상품 선착순 → 방문예약 필수(커피 쿠폰) → 행사(src/ark1226/events.ts 목록).
   상태 문구 · 행사 · 번호는 ark1226.js(window.ARK1226)에서만 읽는다. 행사는 끝난 시각부터 저절로 빠진다. */
(function () {
  "use strict";
  var A = window.ARK1226;
  if (!A || window.__akpWO30) return;
  window.__akpWO30 = 1;

  function path() {
    var p = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") p = p.slice(0, -1);
    return p || "/";
  }
  if (/^\/(register|visit|privacy|admin|fcfs)(\/|$)/.test(path())) return;

  try {
    var until = Number(localStorage.getItem("akp_ark1226_hide_until") || 0);
    if (until && Date.now() < until) return;
  } catch (e) {}
  // 상단 띠를 누른 탭에서는 다시 띄우지 않는다(plan-open-bar.js 가 akp_ark1226_skip 을 남긴다).
  function skipped() {
    try { return !!sessionStorage.getItem("akp_ark1226_skip"); } catch (e) { return false; }
  }
  if (skipped()) return;

  var cards = [];
  var CURVES = '<g fill="none" stroke="#fff" stroke-width="5" opacity=".1"><path d="M-10 118C40 84 96 76 210 92"/><path d="M-10 132C46 98 100 90 210 106"/></g>';
  // 그림 칸: 카드 가로 63% · 높이는 쿠폰 그림과 같음(같은 viewBox) · 상품 색 바탕 + 흰 글자 2줄
  function art(color, big, small, size) {
    var fcs = big === "fc";
    if (fcs) big = '<tspan data-fc="now">' + A.fc("now") + "</tspan>";
    return '<svg class="g-art g-art--p" viewBox="0 0 200 128" aria-hidden="true"><defs><clipPath id="g-c' + cards.length + '"><rect x="0" y="4" width="200" height="108" rx="10"/></clipPath></defs>' +
      '<rect x="0" y="4" width="200" height="108" rx="10" fill="' + color + '"/><g clip-path="url(#g-c' + cards.length + ')">' + CURVES + '</g>' +
      '<text x="100" y="60" text-anchor="middle" fill="#fff"' + (fcs ? ' class="g-fc"' : "") + ' font-size="' + (size || 30) + '" font-weight="800" letter-spacing="-.6">' + big + '</text>' +
      '<text x="100" y="86" text-anchor="middle" fill="#fff" class="g-sm" font-size="13" font-weight="700" opacity=".92">' + small + '</text></svg>';
  }
  var GIFT_ART =
    '<svg class="g-art" viewBox="0 0 200 128" aria-hidden="true">' +
    '<defs><clipPath id="g-cp"><rect x="0" y="4" width="168" height="108" rx="10"/></clipPath>' +
    '<linearGradient id="g-cupg" x1="0" x2="1"><stop offset="0" stop-color="#e9ecec"/><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#d9dddd"/></linearGradient></defs>' +
    '<ellipse cx="96" cy="120" rx="92" ry="5" fill="rgba(13,44,37,.13)"/>' +
    '<rect x="0" y="4" width="168" height="108" rx="10" fill="rgb(21,66,55)"/>' +
    '<g clip-path="url(#g-cp)" fill="none" stroke="rgb(126,206,182)" stroke-width="5" opacity=".2">' +
    '<path d="M-10 118C40 84 96 76 180 92"/><path d="M-10 132C46 98 100 90 180 106"/><path d="M-10 146C52 112 104 104 180 120"/></g>' +
    // 작은 카드는 글자 하한(11px) 때문에 한 줄이 컵에 가려지므로 두 줄로 나눈다(CSS 가 한쪽만 보인다).
    '<text class="g-cc1" x="14" y="52" fill="rgb(241,234,216)" font-size="12" font-weight="800" letter-spacing=".5">COFFEE COUPON</text>' +
    '<text class="g-cc2" fill="rgb(241,234,216)" font-weight="800"><tspan x="13" y="36">COFFEE </tspan><tspan x="13" y="52">COUPON</tspan></text>' +
    '<text x="13" y="74" fill="#fff" font-size="19" font-weight="800" letter-spacing="-.4">커피 쿠폰</text>' +
    '<path d="M122 42h62l-6.5 80a5 5 0 0 1-5 4.5h-39a5 5 0 0 1-5-4.5z" fill="url(#g-cupg)"/>' +
    '<rect x="117" y="30" width="72" height="13" rx="4" fill="#f4f5f5" stroke="#d3d8d8"/>' +
    '<ellipse cx="153" cy="30" rx="36" ry="8" fill="#fbfbfb" stroke="#d3d8d8"/>' +
    '<ellipse cx="153" cy="30" rx="29" ry="5.4" fill="#3b2418"/>' +
    '<ellipse cx="146" cy="29" rx="10" ry="1.6" fill="#6b4630" opacity=".8"/></svg>';
  var CAL_ICON =
    '<svg class="g-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2"/></svg>';
  // o: [key, ②큰제목, ③그림, ④핵심, ⑤작은표기, ⑥소제목, [⑦-1, ⑦-2], ⑧버튼, 연결]
  function card(o) {
    var id = "akp-" + o[0] + "-t";
    cards.push(
      '<div class="card gift g-' + o[0] + '" role="group" aria-labelledby="' + id + '"><div class="g-in">' +
      '<img class="g-logo" src="/resources/img/common/logotype.svg" alt="PRUGIO">' +
      '<p class="g-name">청라 아크원 푸르지오</p>' +
      '<p class="g-title" id="' + id + '">' + o[1] + '</p>' + o[2] +
      '<p class="g-item">' + o[3] + '</p><p class="g-cut">' + (o[4] || "&nbsp;") + '</p><hr class="g-line">' +
      '<p class="g-sub">' + o[5] + '</p>' +
      '<p class="g-txt"><span>' + o[6].join("</span><span>") + '</span></p>' +
      '<div class="g-btns"><button type="button" class="g-today" data-akp-act="today"><span class="g-wd">오늘 </span>하루 보지 않기</button>' +
      '<a class="g-go" href="' + o[8] + '">' + (o[8] === "/visit" ? CAL_ICON : "") + o[7] + '</a></div></div></div>'
    );
  }
  card(["sale", "전 상품 선착순 분양", art("#C0395B", "fc", A.data.products), "잔여 세대 전 타입", "84㎡ A·B·C·D · 103㎡ A·B", "방문예약 후 상담 · 계약",
    ["동 · 호 · 호실 · 점포는", "방문 상담 때 안내"], "방문예약", "/visit"]);
  card(["gift", "방문은 반드시 예약 후", GIFT_ART, "스타벅스 커피 쿠폰", "이미지컷", "견본주택은 사전 예약제",
    ["방문예약 후 방문하시면", "스타벅스 커피 쿠폰 증정"], "방문예약", "/visit"]);
  var STAR = '<path fill="#FFD166" d="M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z" transform="translate(';
  // 별이 있는 타일: 큰 글자 노란색(회차 날짜), 작은 글자는 요일과 남은 횟수
  function starTile(color, big, small) {
    return '<svg class="g-art g-art--p" viewBox="0 0 200 128" role="img" aria-label="' + big + ", " + small + '">' +
      '<rect x="0" y="4" width="200" height="108" rx="10" fill="' + color + '"/>' + STAR + '9 12) scale(1.3)"/>' + STAR + '181 13)"/>' +
      '<text class="g-days" x="100" y="60" text-anchor="middle" fill="#FFD166" font-size="28" font-weight="800" letter-spacing="-.4" style="white-space:nowrap">' + big + '</text>' +
      '<text x="100" y="86" text-anchor="middle" fill="#fff" class="g-sm" font-size="13" font-weight="700" opacity=".92">' + small + '</text></svg>';
  }
  A.events().forEach(function (e) {
    var p = e.popup, small = p.small || e.week || "";
    card([e.id, e.title, p.stars ? starTile(p.color, e.date, small) : art(p.color, e.date, small), p.item, p.cut, p.head, p.lines.map(A.tel),
      (e.href === "/visit" ? "" : "&#9742;&#65038; ") + e.button.label, e.href]);
  });
  if (!cards.length) return;

  if (!document.querySelector('link[data-akp-css]')) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/ark-popup-wo30.css?v=20261227a";
    link.setAttribute("data-akp-css", "1");
    document.head.appendChild(link);
  }

  var root, bg, lastFocus = null, opened = false;

  function nodes() {
    // PC 에서는 점 · 화살표가 숨겨지므로 보이는 것만 초점 대상으로 삼는다.
    return Array.prototype.filter.call(root.querySelectorAll("button, a, input"), function (e) { return e.getClientRects().length; });
  }
  function close() {
    if (!opened) return;
    opened = false;
    if (root) root.remove();
    if (bg) bg.remove();
    document.documentElement.classList.remove("akp-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.ArkPopupWO30 = { close: close };

  function kstEndOfDay() {
    var d = new Date(Date.now() + 9 * 3600000);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 15, 0, 0);
  }
  function open() {
    if (opened || skipped() || document.getElementById("akp-wo30")) return;
    opened = true;
    lastFocus = document.activeElement;
    bg = document.createElement("div");
    bg.className = "akp-bg";
    bg.addEventListener("click", function () { finish(false); });
    root = document.createElement("div");
    root.id = "akp-wo30";
    root.className = "akp";
    root.setAttribute("data-n", String(cards.length));
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", "청라 아크원 푸르지오 안내");
    var dots = cards.map(function (_, i) { return '<button type="button" data-dot="' + i + '" aria-label="' + (i + 1) + '번 카드"></button>'; }).join("");
    root.innerHTML =
      '<div class="akp-stage"><button type="button" class="akp-x" data-akp-act="close" aria-label="팝업 닫기"><span></span></button>' +
      '<ul class="akp-list">' + cards.map(function (html) { return "<li>" + html + "</li>"; }).join("") + "</ul>" +
      '<div class="akp-dots"><button type="button" class="akp-nav akp-prev" aria-label="이전 카드">‹</button>' + dots +
      '<button type="button" class="akp-nav akp-next" aria-label="다음 카드">›</button></div></div>';
    document.body.appendChild(bg);
    document.body.appendChild(root);
    document.documentElement.classList.add("akp-open");
    var list = root.querySelector(".akp-list");
    var closeBtn = root.querySelector(".akp-x");
    function step() {
      var card = list.querySelector(".card");
      if (!card) return 304;
      var gap = parseFloat(getComputedStyle(list).columnGap || getComputedStyle(list).gap) || 4;
      return card.getBoundingClientRect().width + gap;
    }
    function sync() {
      var all = list.querySelectorAll(".card");
      if (!all.length) return;
      var mid = list.scrollLeft + list.clientWidth / 2;
      var best = 0, bestD = 1e9;
      all.forEach(function (card, i) {
        var c = card.offsetLeft + card.offsetWidth / 2 - list.offsetLeft;
        var d = Math.abs(c - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      root.querySelectorAll("[data-dot]").forEach(function (dot, i) { dot.classList.toggle("is-on", i === best); });
    }
    root.querySelector(".akp-prev").addEventListener("click", function () { list.scrollBy({ left: -step(), behavior: "smooth" }); });
    root.querySelector(".akp-next").addEventListener("click", function () { list.scrollBy({ left: step(), behavior: "smooth" }); });
    root.querySelectorAll("[data-dot]").forEach(function (dot) {
      dot.addEventListener("click", function () {
        var card = list.querySelectorAll(".card")[Number(dot.getAttribute("data-dot"))];
        if (card) card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    });
    list.addEventListener("scroll", sync, { passive: true });
    setTimeout(sync, 50);
    function finish(today) {
      if (today) {
        try { localStorage.setItem("akp_ark1226_hide_until", String(kstEndOfDay())); } catch (e) {}
      }
      close();
    }
    root.addEventListener("click", function (e) {
      if (e.target === root) { finish(false); return; }
      var act = e.target.closest && e.target.closest("[data-akp-act]");
      if (act) finish(act.getAttribute("data-akp-act") === "today");
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); finish(false); return; }
      if (e.key === "Tab") root.classList.add("akp-kbd");
      if (e.key !== "Tab") return;
      var f = nodes();
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
    });
    // 열릴 때 초점은 닫기로 옮기되, 마우스·터치 사용자에게 초점 테두리는 보이지 않게 한다.
    try { closeBtn.focus({ focusVisible: false, preventScroll: true }); } catch (e) { closeBtn.focus(); }
  }
  setTimeout(open, 1200);
})();
