/* ARK-1223-A2RENEW 공용 동작: 알림 넘김 · 타입 칩 · 이미지 확대 · 메인 인트로와 영상. 메뉴 여닫기는 app.js 가 맡는다. */
(function () {
  "use strict";
  var D = document, H = D.documentElement;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function all(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }

  // 알림 한 줄: 5초마다 다음 건. 누르거나 초점이 있으면 멈춘다.
  var nt = D.querySelector(".nt");
  if (nt && !reduced) {
    var at = 0, hold = false;
    ["pointerenter", "focusin"].forEach(function (e) { nt.addEventListener(e, function () { hold = true; }); });
    ["pointerleave", "focusout"].forEach(function (e) { nt.addEventListener(e, function () { hold = false; }); });
    setInterval(function () {
      if (hold || D.hidden) return;
      var list = all("a", nt).filter(function (a) { return getComputedStyle(a).display !== "none"; });
      if (!list.length) return;
      at = (at + 1) % list.length;
      all("a", nt).forEach(function (a) { a.classList.toggle("is-on", a === list[at]); });
    }, 5000);
  }

  // 열린 메뉴 · 경로 목록: 바깥을 누르면 닫는다.
  D.addEventListener("click", function (e) {
    all(".crumb details[open]").forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
  });

  // 타입 칩: 고른 타입 한 장만 보인다. 스크립트가 꺼지면 모두 보인다.
  all("[data-types]").forEach(function (box) {
    var tabs = all("[data-type]", box), panels = all("[data-panel]", box);
    function pick(t, focus) {
      tabs.forEach(function (b) {
        var on = b.getAttribute("data-type") === t;
        b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== t; });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function (e) { e.preventDefault(); pick(b.getAttribute("data-type")); });
      b.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (n === null) return;
        e.preventDefault();
        pick(tabs[(n + tabs.length) % tabs.length].getAttribute("data-type"), true);
      });
    });
    var h = location.hash.slice(1).toUpperCase();
    if (tabs.length) pick(tabs.some(function (b) { return b.getAttribute("data-type") === h; }) ? h : tabs[0].getAttribute("data-type"));
  });

  // 층별 조망: 방향 칸을 누르거나 옆으로 밀면 같은 자리에서 방향이 바뀐다.
  all("[data-rail]").forEach(function (box) {
    var v = box.querySelector(".vw"), dr = all(".dr a", box);
    function mark() { var n = Math.round(v.scrollLeft / v.clientWidth); dr.forEach(function (a, i) { i === n ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); }
    dr.forEach(function (a, i) { a.addEventListener("click", function (e) { e.preventDefault(); v.scrollTo({ left: i * v.clientWidth, behavior: reduced ? "auto" : "smooth" }); }); });
    v.addEventListener("scroll", mark, { passive: true });
  });

  // 이미지 확대: 누르면 원본 크기까지. 스크립트가 꺼지면 원본 파일이 열린다.
  D.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-zoom]");
    if (!a || typeof HTMLDialogElement !== "function") return;
    e.preventDefault();
    var img = a.querySelector("img"), dlg = D.createElement("dialog");
    dlg.className = "zoom"; dlg.setAttribute("aria-label", img ? img.alt : "");
    dlg.innerHTML = '<button type="button" class="zoom__x">닫기</button><div class="zoom__in"><img alt=""></div>';
    var big = dlg.querySelector("img");
    big.src = a.href; big.alt = img ? img.alt : "";
    big.onload = function () { big.style.width = Math.min(big.naturalWidth, Math.max(innerWidth, 1100)) + "px"; };
    dlg.addEventListener("click", function (x) { if (x.target !== big) dlg.close(); });
    dlg.addEventListener("close", function () { dlg.remove(); a.focus(); });
    D.body.appendChild(dlg); dlg.showModal();
  });

  // 현장 영상: 화면에 들어올 때만 받아 재생한다. 못 틀면 사진이 남는다.
  function slow() { var c = navigator.connection || {}; return reduced || c.saveData || /2g|3g/.test(c.effectiveType || ""); }
  if ("IntersectionObserver" in window && !slow()) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (!e.isIntersecting) { v.pause(); return; }
        if (!v.src) { v.muted = true; v.src = v.getAttribute("data-src"); v.addEventListener("playing", function () { v.classList.add("is-on"); }, { once: true }); }
        v.play().catch(function () {});
      });
    }, { threshold: 0.25 });
    all("video[data-src]").forEach(function (v) { io.observe(v); });
  }

  // ── 메인 ──
  var hero = D.querySelector(".hero");
  if (!hero) return;
  function heroVideo() {
    if (slow()) return;
    var v = D.createElement("video");
    v.muted = v.loop = v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
    v.src = matchMedia("(min-width: 1025px)").matches ? "/media/official/hero_video.mp4" : "/media/official/hero_video_m720.mp4";
    v.addEventListener("playing", function () { v.classList.add("is-on"); }, { once: true });
    hero.querySelector(".hero__bg").appendChild(v);
    v.play().catch(function () {}); // 못 틀면 투명한 채로 남아 포스터가 보인다
    if ("IntersectionObserver" in window) new IntersectionObserver(function (x) { x[0].isIntersecting ? v.play().catch(function () {}) : v.pause(); }).observe(hero);
  }
  // 인트로는 광고 주소가 아닌 첫 방문에만. 재방문은 이 브라우저의 a2_seen 으로 안다.
  var seen = true;
  try { seen = !!localStorage.getItem("a2_seen"); localStorage.setItem("a2_seen", "1"); } catch (e) {}
  var ad = /[?&](utm_[a-z]+|gclid|fbclid)=/i.test(location.search);
  function later(fn) { D.readyState === "complete" ? setTimeout(fn, 300) : addEventListener("load", function () { setTimeout(fn, 300); }); }
  if (seen || ad || reduced || location.hash) { later(heroVideo); return; }
  H.setAttribute("data-om-intro", "1");
  var box = D.createElement("div"), done = false;
  box.className = "intro is-loading";
  box.innerHTML = '<div class="intro__load" aria-hidden="true"><i></i><span>LOADING</span></div>' +
    '<div class="intro__scene" aria-hidden="true"><video muted loop playsinline preload="auto" src="/media/official/intro_video.mp4"></video>' +
    '<p class="c1">청라의 정점을 빛내는</p><p class="c2">푸르지오의 완성</p><p class="c3">청라 아크원 푸르지오<b>CHEONG NA ARK-ONE PRUGIO</b></p></div>' +
    '<button type="button" class="intro__skip" aria-label="인트로 건너뛰기">SKIP</button>';
  D.body.appendChild(box);
  var iv = box.querySelector("video"); iv.muted = true;
  function end() {
    if (done) return;
    done = true; box.classList.add("is-out");
    setTimeout(function () {
      iv.pause(); iv.removeAttribute("src"); iv.load(); box.remove();
      H.removeAttribute("data-om-intro"); window.dispatchEvent(new Event("om:intro-done")); later(heroVideo);
    }, 300);
  }
  box.querySelector("button").addEventListener("click", end);
  D.addEventListener("keydown", function (e) { if (e.key === "Escape") end(); });
  setTimeout(function () { box.classList.remove("is-loading"); iv.play().catch(function () {}); }, 350);
  setTimeout(end, 5600);
})();
