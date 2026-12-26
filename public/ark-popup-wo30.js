/* 작업지시서 30·31 · 첫 화면 팝업(본사·직원 공용). ARK-1222-WEBFIX-P3: 사은품 → 아파트 → 오피스텔 → 상업시설 → 행사, 사은품 카드 디자인 그대로 작게 나열.
   직원 사이트는 <script data-phone data-visit data-register> 로 번호와 열려 있는 등록 방식만 바꾼다. */
(function () {
  "use strict";
  if (window.__akpWO30) return;
  window.__akpWO30 = 1;

  function path() {
    var p = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") p = p.slice(0, -1);
    return p || "/";
  }
  if (/^\/(register|visit|privacy|admin|fcfs)(\/|$)/.test(path())) return;

  try {
    var until = Number(localStorage.getItem("akp_wo30_hide_until") || 0);
    if (until && Date.now() < until) return;
  } catch (e) {}
  // 상단 오피스텔 배너를 누른 탭에서는 다시 띄우지 않는다(plan-open-bar.js 가 akp_wo30_skip 을 남긴다).
  function skipped() {
    try { return !!sessionStorage.getItem("akp_wo30_skip"); } catch (e) { return false; }
  }
  if (skipped()) return;

  // ARK-1222-WEBFIX: 5장 같은 틀(사은품 카드 기준). 문구는 P3 지시서 3절 원장만 쓴다. 날짜는 한국시간(미리보기·로컬은 ?lv1date=YYYY-MM-DD).
  function today() {
    var h = location.hostname;
    if (h === "localhost" || h === "127.0.0.1" || /\.vercel\.app$/.test(h)) {
      var q = new URLSearchParams(location.search).get("lv1date");
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    }
    var k = new Date(Date.now() + 9 * 3600e3);
    return k.toISOString().slice(0, 10);
  }
  var D = today();
  var S = document.currentScript || document.querySelector("script[src*='ark-popup-wo30']");
  var STAFF = !!(S && S.getAttribute("data-phone"));
  var TEL = STAFF ? S.getAttribute("data-phone") : "";
  var TELURL = "tel:" + TEL.replace(/\D/g, "");
  // 4-3: 버튼은 그 사이트에서 지금 열려 있는 방식. 본사는 온라인 전부, 직원은 data-visit / data-register 가 on 인 것만 온라인.
  var VISIT_ON = !STAFF || S.getAttribute("data-visit") === "on";
  var REG_ON = !STAFF || S.getAttribute("data-register") === "on";
  var V_GO = VISIT_ON ? "/visit" : TELURL, V_LB = VISIT_ON ? "방문고객등록" : "전화 방문예약";
  function regGo(product) { return REG_ON ? "/register?product=" + product : V_GO; }
  var cards = [];
  var CURVES = '<g fill="none" stroke="#fff" stroke-width="5" opacity=".1"><path d="M-10 118C40 84 96 76 210 92"/><path d="M-10 132C46 98 100 90 210 106"/></g>';
  // 그림 칸: 카드 가로 63% · 높이는 쿠폰 그림과 같음(같은 viewBox) · 상품 색 바탕 + 흰 글자 2줄
  function art(color, big, small, size) {
    return '<svg class="g-art g-art--p" viewBox="0 0 200 128" aria-hidden="true"><defs><clipPath id="g-c' + cards.length + '"><rect x="0" y="4" width="200" height="108" rx="10"/></clipPath></defs>' +
      '<rect x="0" y="4" width="200" height="108" rx="10" fill="' + color + '"/><g clip-path="url(#g-c' + cards.length + ')">' + CURVES + '</g>' +
      '<text x="100" y="60" text-anchor="middle" fill="#fff" font-size="' + (size || 30) + '" font-weight="800" letter-spacing="-.6">' + big + '</text>' +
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
      '<a class="g-go" href="' + o[8] + '">' + (o[8] === "/visit" || o[7] === "전화 방문예약" ? CAL_ICON : "") + o[7] + '</a></div></div></div>'
    );
  }
  // ARK-1226-MAGIC: 어린이 마술학교. 지난 회차는 다음 날 0시(한국시간)부터 빠지고, 2027-01-17부터 카드를 띄우지 않는다.
  function magicCard() {
    var all = [["2027-01-06", "6", "수"], ["2027-01-09", "9", "토"], ["2027-01-13", "13", "수"], ["2027-01-16", "16", "토"]];
    var left = all.filter(function (d) { return D <= d[0]; });
    if (!STAFF || !left.length) return;
    var days = "1." + left.map(function (d) { return d[1]; }).join(" · ");
    var week = left.map(function (d) { return d[2]; }).join(" · ") + (left.length === all.length ? " 총 " : " 남은 ") + left.length + "회";
    var STAR = '<path fill="#FFD166" d="M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z" transform="translate(';
    var tile = '<svg class="g-art g-art--p" viewBox="0 0 200 128" role="img" aria-label="' + days + ", " + week + '">' +
      '<rect x="0" y="4" width="200" height="108" rx="10" fill="#3B2F7A"/>' + STAR + '9 12) scale(1.3)"/>' + STAR + '181 13)"/>' +
      '<text class="g-days" x="100" y="60" text-anchor="middle" fill="#FFD166" font-size="28" font-weight="800" letter-spacing="-.4" style="white-space:nowrap">' + days + '</text>' +
      '<text x="100" y="86" text-anchor="middle" fill="#fff" class="g-sm" font-size="13" font-weight="700" opacity=".92">' + week + '</text></svg>';
    card(["magic", "어린이 마술학교", tile, "6~10세 어린이", "회당 40명", "사전예약 필수",
      ["전화 예약 " + TEL, "일정은 운영사정에 따라 바뀔 수 있습니다"], "&#9742;&#65038; 전화로 사전예약", TELURL]);
  }
  magicCard();
  if (STAFF) {
    card(["gift", "커피 쿠폰 증정", GIFT_ART, "스타벅스 커피 쿠폰", "이미지컷", "방문고객등록 후 방문",
      ["방문고객등록 후 모델하우스 방문 시", "스타벅스 커피 쿠폰 증정"], V_LB, V_GO]);
  } else {
    card(["gift", "방문예약 고객 사은품 증정", GIFT_ART, "스타벅스 커피 쿠폰", "이미지컷", "방문고객등록 후 모델하우스 방문",
      ["받으신 문자를 보여주시면 쿠폰 발송", "지급 조건 문의 " + TEL], "방문고객등록", "/visit"]);
  }
  // ARK-1226-MAGIC: 아파트 카드(12.26 선착순 / 계약 상담)는 뺐다.
  card(["ot", "오피스텔 지금 계약 가능", art("#32555B", "987실", "전용 105 · 121 · 136㎡"), "청약통장 없이 계약", "만 19세 이상", "방문 상담 후 계약",
    ["타입 · 호실은 방문 상담 때 안내", "3개 동 · 최고 49층"], V_LB, V_GO]);
  card(["cm", "상업시설 관심고객등록", art("#2A2760", "96개 점포", "아크원 43 · 피크원 53"), "청라 아크원 푸르지오 애비뉴", "근린생활시설 1~2층", "지금 계약 가능",
    ["28m · 20m 도로변, 1층 층고 6m", "점포는 등록 후 담당자 안내"], REG_ON ? "상업시설 관심고객등록" : VISIT_ON ? "방문예약 신청" : V_LB, regGo("commercial")]);
  // ARK-1225-STAFF3: 쓸 수 있는 이벤트 문구는 커피 쿠폰 한 줄뿐이라 행사 카드는 코드만 두고 띄우지 않는다.
  var EVENT_CARD = false;
  if (EVENT_CARD && D <= "2026-12-27") {
    var santa = D <= "2026-12-25";
    card(["ev", "12월 모델하우스 행사", art("rgb(21,66,55)", '12.27<tspan font-size="20">(일)</tspan>', "경품 추첨 14시 · 16시"), "연말 감사 경품 추첨", "행사 일정은 예정입니다", santa ? "12.24 · 12.25 산타 방문" : "12.27(일) 연말 경품 추첨",
      santa ? ["산타 방문은 사전예약, 하루 100명", "12.25(금)까지 케이크 증정, 선착순"] : ["경품 추첨은 14시 · 16시 두 번", "참여 방법은 현장에서 안내"], V_LB, V_GO]);
  } else if (EVENT_CARD && D <= "2027-01-03") {
    card(["ev", "1월 모델하우스 행사", art("rgb(21,66,55)", "1.2 · 1.3", "신년 타로점"), "1.3(일) 경품 추첨", "행사 일정은 예정입니다", "어린이 미술학교",
      ["1.6 · 1.9 · 1.13 · 1.16, 6~10세", "회당 40명, 현장에서 안내"], V_LB, V_GO]);
  }
  // 마술학교 → 오피스텔 → 나머지(커피 쿠폰, 상업시설)
  function rank(h) { return h.indexOf("akp-magic-t") > 0 ? 0 : h.indexOf("akp-ot-t") > 0 ? 1 : 2; }
  cards.sort(function (a, b) { return rank(a) - rank(b); });
  if (!cards.length) return;

  if (!document.querySelector('link[data-akp-css]')) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/ark-popup-wo30.css?v=20261226m";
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
    if (lastFocus && lastFocus.focus) lastFocus.focus();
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
        try { localStorage.setItem("akp_wo30_hide_until", String(kstEndOfDay())); } catch (e) {}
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
    try { closeBtn.focus({ focusVisible: false }); } catch (e) { closeBtn.focus(); }
  }
  setTimeout(open, 1200);
})();
