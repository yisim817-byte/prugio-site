/* 상단 배너. 작업지시서 31: 직원(staff)은 전화 버튼 하나. 9014만 방문예약 안내 링크.
   ARK-1222-WEBFIX: 오피스텔 「지금 계약 가능」 · 쿠폰 문구 날짜 조건 삭제 · 12.26 줄은 날짜로만 · 모바일 스크롤 시 띠 2개 접기(D1). */
(function () {
  "use strict";
  if (window.__planOpenBar) return;
  window.__planOpenBar = 1;
  if (/\/admin|\/login/i.test(location.pathname)) return;
  var KEY = "topBar_20261128";
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var s = document.currentScript;
  var PHONE = (s && s.getAttribute("data-phone")) || "";
  var TEL = "tel:" + String(PHONE).replace(/\D/g, "");
  var VISIT = (s && s.getAttribute("data-visit")) === "on";
  function path() {
    var p = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") p = p.slice(0, -1);
    return p || "/";
  }
  function today() {
    var h = location.hostname;
    if (h === "localhost" || h === "127.0.0.1" || /\.vercel\.app$/.test(h)) {
      var q = new URLSearchParams(location.search).get("lv1date");
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    }
    return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  }
  // 3절 스위치(<html data-apt-all="1">)면 12.26 선착순 줄을 내린다.
  var FCFS = document.documentElement.getAttribute("data-apt-all") !== "1" && today() <= "2026-12-26";
  function run() {
    if (document.getElementById("plan-open-bar")) return;
    var p = path();
    var rows = [];
    // 오피스텔(메인 상품) 줄: 맨 위, 금색. 상세는 data-ot(기본 /officetel) 페이지 하나로 모은다.
    var OT = (s && s.getAttribute('data-ot')) || '/officetel';
    var onOt = p === OT;
    var otB = '계약', otH = '오피스텔 <b>987실</b> 지금 계약 가능', otHm = otH;
    // 버튼 앞 '클릭' 표시: 띠 장식이 아니라 누르는 배너임을 문구로 알린다(PM 지시 2026-12-03).
    var TAP = '<em class="pob-ot__tap">클릭</em>';
    var otMain = onOt
      ? '<a class="pob-ot__cta" href="/compare" aria-label="아파트와 비교"><span class="pob-ot__cw">' + TAP + '<span class="pob-ot__ct"><span class="pc">아파트와 비교</span><span class="mo">아파트 비교</span></span></span><i aria-hidden="true">→</i></a>'
      : '<a class="pob-ot__cta" href="' + OT + '" aria-label="오피스텔 공급금액·평면 보기"><span class="pob-ot__cw">' + TAP + '<span class="pob-ot__ct">오피스텔<span class="pob-ot__l1"> 공급금액·평면</span> 보기</span></span><i aria-hidden="true">→</i></a>' +
        (p !== '/compare' ? '<a class="pob-ot__sub" href="/compare">아파트와 비교 ›</a>' : '');
    var otImg = (s && s.getAttribute('data-ot-img')) || '/ot/ot-banner.webp';
    rows.push({
      cls: 'pob-ot',
      html: '<div class="pob-ot__card">' +
        '<a class="pob-ot__hit" href="' + (onOt ? '#top' : OT) + '" aria-label="' + (onOt ? '오피스텔 안내 맨 위로' : '클릭하여 오피스텔 보기: 타입별 공급금액·평면') + '"></a>' +
        '<span class="pob-ot__ph" style="background-image:url(' + otImg + ')" aria-hidden="true"><span class="pob-ot__badge">' + otB + '</span><span class="pob-ot__cap">견본주택</span></span>' +
        '<span class="pob-ot__txt"><span class="pob-ot__eye">OFFICETEL · 987실 · 8개 타입 · 전용 105~136㎡</span>' +
        '<span class="pob-ot__h"><span class="pob-ot__brand">청라 아크원 푸르지오 </span><span class="pc">' + otH + '</span><span class="mo">' + otHm + '</span></span>' +
        '<span class="pob-ot__f">청약통장 없이 계약<span class="pob-ot__more"> · 동·층별 공급금액·평면·유상옵션을 한 번에</span></span></span>' +
        '<span class="pob-ot__btns">' + otMain + '</span></div>'
    });

    // B12: 쿠폰 문구는 기간 없이 상시(본사 7곳과 같은 글자)
    var txt = '<span class="pc">방문고객등록 후 모델하우스 방문 시 </span><b>스타벅스 커피 쿠폰 증정</b>';
    var visitBtn = VISIT ? '<a class="pob-btn pob-btn--visit" href="/visit">방문예약 안내 ›</a>' : "";
    rows.push({
      cls: "pob-lg pob-lg--split",
      html: '<span class="pob-lg__txt">' + txt + "</span>" +
        '<span class="pob-lg__btns"><a class="pob-btn pob-btn--tel" href="' + TEL + '">전화 등록·예약 ' + PHONE + " ›</a>" + visitBtn + "</span>"
    });
    if (FCFS) {
      rows.push({
        cls: "pob-sm",
        html: false
          ? '<a class="pob-sm pob-fcfs" href="/register?product=apt"><span class="pc">12.26(토) 아파트 선착순 계약 예정 · 선착순 참여 고객등록 ›</span><span class="mo">12.26(토) 선착순 계약 예정 · 고객등록 ›</span></a>'
          : '<a class="pob-sm pob-fcfs" href="' + TEL + '"><span class="pc">12.26(토) 아파트 선착순 계약 예정 · 전화 상담 ' + PHONE + ' ›</span><span class="mo">12.26(토) 선착순 계약 예정 · 전화 상담 ›</span></a>'
      });
    }
    if (!rows.length) return;
    var css = document.createElement("style");
    css.textContent = ""
      + "#plan-open-bar{position:fixed;top:0;left:0;right:0;z-index:2147483100;display:flex;flex-direction:column;background:#0f2a26;color:#fff;font-family:Pretendard,'Noto Sans KR','Apple SD Gothic Neo',sans-serif;box-shadow:0 1px 0 rgba(0,0,0,.12);max-width:100%}"
      + "#plan-open-bar a{color:#fff;text-decoration:none}"
      + "#plan-open-bar a.pob-sm{display:flex;align-items:center;justify-content:center;text-align:center;min-height:34px;padding:0 44px;box-sizing:border-box;width:100%;font-size:13px;font-weight:600;background:#173a34;border-top:1px solid rgba(255,255,255,.08)}"
      + "#plan-open-bar .pob-lg--split{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px;box-sizing:border-box;width:100%;min-height:46px;padding:6px 48px;font-size:14px;font-weight:700;line-height:1.3;text-align:center}"
      + "#plan-open-bar .pob-lg__txt{min-width:0;max-width:100%}#plan-open-bar .pob-lg__txt b{color:#e8c98f}"
      + "#plan-open-bar .pob-lg__btns{display:flex;flex:none;gap:8px;align-items:center;max-width:100%}"
      + "#plan-open-bar .pob-btn{display:inline-flex;align-items:center;justify-content:center;width:auto;height:30px;min-height:30px;padding:0 14px;border:0;border-radius:15px;background:#e9e3d6;color:#1c2b28;font-size:13px;font-weight:700;white-space:nowrap;line-height:1;text-decoration:none}"
      + "#plan-open-bar .pob-btn--tel{background:#e8c98f}"
      + "#plan-open-bar .mo{display:none}"
      + "#plan-open-bar .pob-x{position:absolute;right:8px;top:8px;z-index:3;background:none;border:0;color:#fff;font-size:22px;line-height:1;width:36px;height:36px;cursor:pointer}"
      + "@media(max-width:768px){#plan-open-bar .pc{display:none}#plan-open-bar .mo{display:inline}#plan-open-bar .pob-lg--split{justify-content:space-between;gap:8px;padding:8px 40px 8px 12px;font-size:12px}#plan-open-bar .pob-btn{height:28px;min-height:28px;padding:0 10px;font-size:12px}#plan-open-bar a.pob-sm{font-size:12.5px;padding:6px 36px 6px 10px;height:auto}}"
      + "#plan-open-bar .pob-ot{position:relative;display:flex;justify-content:center;box-sizing:border-box;width:100%;padding:7px 56px 7px 16px;line-height:1.25;text-align:left}#plan-open-bar .pob-ot__card{position:relative;display:flex;align-items:center;gap:16px;box-sizing:border-box;width:100%;max-width:1120px;min-height:72px;padding:0 10px 0 0;border:1px solid #f6e2b1;border-radius:12px;background:linear-gradient(100deg,#c99f58 0%,#ecd6a3 38%,#f8ebc9 52%,#e8cb92 76%,#c99f58 100%);color:#1a1916;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.65);transition:transform .2s ease,box-shadow .2s ease}#plan-open-bar .pob-ot__card:hover{transform:translateY(-1px);box-shadow:0 12px 26px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.65)}#plan-open-bar .pob-ot__card:after{content:'';position:absolute;top:0;bottom:0;left:-30%;width:20%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);animation:pobShine 4.5s ease-in-out infinite;pointer-events:none}@keyframes pobShine{0%,55%{left:-30%}100%{left:130%}}#plan-open-bar .pob-ot a{color:inherit}#plan-open-bar .pob-ot__hit{position:absolute;inset:0;z-index:1;cursor:pointer}#plan-open-bar .pob-ot__ph{position:relative;flex:none;align-self:stretch;width:156px;background:#2a241a 50% 45%/cover no-repeat}#plan-open-bar .pob-ot__ph:after{content:'';position:absolute;top:0;right:0;bottom:0;width:26px;background:linear-gradient(90deg,rgba(201,159,88,0),#c99f58)}#plan-open-bar .pob-ot__badge{position:absolute;left:8px;top:8px;z-index:1;display:inline-flex;align-items:center;justify-content:center;height:26px;padding:0 8px;border-radius:6px;background:#a3202f;color:#fff;font-size:14px;font-weight:800;letter-spacing:.02em;box-shadow:0 0 0 0 rgba(163,32,47,.55);animation:pobPulse 2.2s ease-out infinite}@keyframes pobPulse{0%{box-shadow:0 0 0 0 rgba(163,32,47,.55)}70%{box-shadow:0 0 0 9px rgba(163,32,47,0)}100%{box-shadow:0 0 0 0 rgba(163,32,47,0)}}#plan-open-bar .pob-ot__cap{position:absolute;left:6px;bottom:5px;z-index:1;padding:1px 5px;border-radius:3px;background:rgba(0,0,0,.5);color:#fff;font-size:10px;font-weight:700}#plan-open-bar .pob-ot__txt{position:relative;display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}#plan-open-bar .pob-ot__eye{font-size:11px;font-weight:800;letter-spacing:.12em;color:#5b4416}#plan-open-bar .pob-ot__h{font-size:20px;font-weight:800;letter-spacing:-.02em}#plan-open-bar .pob-ot__h b{color:#8a1d2c}#plan-open-bar .pob-ot__f{font-size:13px;font-weight:600;color:#3d3221}#plan-open-bar .pob-ot__eye,#plan-open-bar .pob-ot__h,#plan-open-bar .pob-ot__f{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#plan-open-bar .pob-ot__btns{position:relative;z-index:2;display:flex;flex:none;gap:8px;align-items:center}#plan-open-bar .pob-ot__cta{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 7px 0 20px;border-radius:23px;background:#1a1916;color:#f8e7bd!important;font-size:15px;font-weight:800;white-space:nowrap;text-decoration:none;box-shadow:0 6px 14px rgba(26,25,22,.35);transition:background .2s}#plan-open-bar .pob-ot__cta i{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#e8c98f;color:#1a1916;font-style:normal;font-size:17px;font-weight:800;line-height:1;animation:pobNudge 1.6s ease-in-out infinite}@keyframes pobNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}#plan-open-bar .pob-ot__cta:hover{background:#000}#plan-open-bar .pob-ot__cw{display:inline-flex;align-items:center;gap:8px}#plan-open-bar .pob-ot__tap{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:5px;background:#a3202f;color:#fff;font-style:normal;font-size:12px;font-weight:800;letter-spacing:.04em;line-height:1}#plan-open-bar .pob-ot__sub{display:inline-flex;align-items:center;height:40px;padding:0 14px;border-radius:20px;border:1.5px solid rgba(26,25,22,.5);font-size:13px;font-weight:700;white-space:nowrap;text-decoration:none}#plan-open-bar .pob-ot__sub:hover{background:rgba(26,25,22,.08)}#plan-open-bar .pob-ot__card:focus-within{outline:2px solid #fff;outline-offset:2px}@media(max-width:1100px){#plan-open-bar .pob-ot__sub{display:none}}@media(max-width:1023px){#plan-open-bar .pob-ot__brand,#plan-open-bar .pob-ot__l1{display:none}#plan-open-bar .pob-ot__ph{width:120px}#plan-open-bar .pob-ot__h{font-size:18px}}@media(max-width:768px){#plan-open-bar .pob-ot{padding:5px 44px 5px 8px}#plan-open-bar .pob-ot__card{gap:9px;min-height:58px;padding:0 5px 0 0;border-radius:10px}#plan-open-bar .pob-ot__ph{width:66px}#plan-open-bar .pob-ot__ph:after{width:12px}#plan-open-bar .pob-ot__badge{left:4px;top:4px;height:20px;padding:0 5px;border-radius:4px;font-size:11.5px}#plan-open-bar .pob-ot__cap{left:3px;bottom:3px;padding:0 3px;font-size:8.5px}#plan-open-bar .pob-ot__eye,#plan-open-bar .pob-ot__more,#plan-open-bar .pob-ot__l2{display:none}#plan-open-bar .pob-ot__h{font-size:15px}#plan-open-bar .pob-ot__f{font-size:11.5px}#plan-open-bar .pob-ot__cta{height:36px;gap:6px;padding:0 4px 0 11px;font-size:13px}#plan-open-bar .pob-ot__cta i{width:26px;height:26px;font-size:14px}#plan-open-bar .pob-ot__cw{flex-direction:column;align-items:flex-start;gap:2px}#plan-open-bar .pob-ot__tap{height:14px;padding:0 4px;border-radius:3px;font-size:9.5px;letter-spacing:.02em}#plan-open-bar .pob-ot__ct{font-size:12.5px;line-height:1.1}#plan-open-bar .pob-ot__cta{padding:0 11px}#plan-open-bar .pob-ot__cta i{display:none}}@media(max-width:374px){#plan-open-bar .pob-ot__h{font-size:14px}#plan-open-bar .pob-ot__ph{width:56px}#plan-open-bar .pob-ot__cta{padding-left:9px;font-size:12px}}@media(prefers-reduced-motion:reduce){#plan-open-bar .pob-ot__card:after,#plan-open-bar .pob-ot__badge,#plan-open-bar .pob-ot__cta i{animation:none}#plan-open-bar .pob-ot__card{transition:none}}"
      + "#plan-open-bar a.pob-sm.pob-fcfs{background:#c3395a;color:#fff;font-weight:800;border-top:0}"
      + "@media(max-width:768px){#plan-open-bar .pob-ot__cta{padding:0 5px;gap:0}#plan-open-bar .pob-ot__cta>span{display:none}}"
      + "@media(max-width:768px){#plan-open-bar.pob-min .pob-ot,#plan-open-bar.pob-min a.pob-sm{display:none}#plan-open-bar.pob-min .pob-lg--split{min-height:38px;padding-top:4px;padding-bottom:4px}#plan-open-bar.pob-min .pob-x{top:1px}#plan-open-bar.pob-min .pob-lg__txt{display:none}#plan-open-bar.pob-min .pob-lg--split{justify-content:flex-start;padding-left:8px}#plan-open-bar.pob-min .pob-lg__btns{gap:5px}#plan-open-bar.pob-min .pob-btn{padding-left:9px;padding-right:9px}}" // D1 직원형: 접히면 쿠폰 글자 줄을 숨겨 버튼 한 줄(38px)
      + "html.pob-on body{padding-top:var(--pob-h,140px)!important}";
    document.head.appendChild(css);
    var bar = document.createElement("div");
    bar.id = "plan-open-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "오피스텔·방문·일정 안내");
    bar.innerHTML = rows.map(function (r) {
      if (r.html && r.cls.indexOf("pob-sm") === 0 && r.html.indexOf("<a") === 0) return r.html;
      if (r.html) return '<div class="' + r.cls + '">' + r.html + "</div>";
      return '<a class="' + r.cls + '" href="' + r.href + '">' + r.text + "</a>";
    }).join("") + '<button type="button" class="pob-x" aria-label="닫기">×</button>';
    document.documentElement.appendChild(bar);
    document.documentElement.classList.add("pob-on");
    // 상단 오피스텔 배너를 누르면 이 탭에서는 첫 화면 팝업(ark-popup-wo30.js)을 다시 띄우지 않는다.
    var otRow = bar.querySelector('.pob-ot');
    if (otRow) otRow.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest || !e.target.closest('a')) return;
      try { sessionStorage.setItem('akp_wo30_skip', '1'); } catch (x) {}
      if (window.ArkPopupWO30 && window.ArkPopupWO30.close) window.ArkPopupWO30.close();
    });
    var moved = [];
    // D1: 본문 여백(--pob-h)은 펼친 높이 그대로, 고정 머리글 위치만 지금 높이에 맞춘다.
    function shift() {
      var h = bar.offsetHeight || 0;
      if (!bar.classList.contains("pob-min")) document.documentElement.style.setProperty("--pob-h", h + "px");
      moved.forEach(function (el) { el.style.setProperty("top", h + "px", "important"); });
      var els = document.body.querySelectorAll("header,[class*=header],[class*=Header],[id*=header]");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el === bar || el.__pob) continue;
        var cs = getComputedStyle(el);
        if ((cs.position === "fixed" || cs.position === "sticky") && (parseFloat(cs.top) === 0 || cs.top === "0px") && el.offsetHeight > 0 && el.offsetHeight < 220) {
          el.__pob = 1;
          el.style.setProperty("top", h + "px", "important");
          moved.push(el);
        }
      }
    }
    shift();
    setTimeout(shift, 400);
    setTimeout(shift, 1600);
    window.addEventListener("resize", shift);
    var mq = window.matchMedia ? window.matchMedia("(max-width:768px)") : null;
    function fold() {
      var min = !!(mq && mq.matches) && (window.scrollY || 0) > 40;
      if (min === bar.classList.contains("pob-min")) return;
      bar.classList.toggle("pob-min", min);
      shift();
    }
    window.addEventListener("scroll", fold, { passive: true });
    window.addEventListener("resize", fold);
    fold();
    bar.querySelector(".pob-x").onclick = function () {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      bar.remove();
      document.documentElement.classList.remove("pob-on");
      document.documentElement.style.removeProperty("--pob-h");
      moved.forEach(function (el) { el.style.removeProperty("top"); });
      window.removeEventListener("scroll", fold);
    };
  }
  if (document.readyState === "complete") setTimeout(run, 50);
  else window.addEventListener("load", function () { setTimeout(run, 50); });
})();
