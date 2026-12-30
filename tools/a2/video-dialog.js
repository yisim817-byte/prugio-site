  // 3D 영상: 누르면 같은 화면의 창에서 재생한다(번호 없는 자체 파일). 스크립트가 꺼지면 파일이 바로 열린다.
  D.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-video]");
    if (!a || typeof HTMLDialogElement !== "function") return;
    e.preventDefault();
    var dlg = D.createElement("dialog"), name = (a.querySelector("b") || a).textContent;
    dlg.className = "player"; dlg.setAttribute("aria-label", name);
    dlg.innerHTML = '<div class="player__h"><b></b><button type="button">닫기</button></div><video controls autoplay playsinline preload="metadata"></video><p>3D 연출 영상이며 실제 시공과 다를 수 있습니다.</p>';
    dlg.querySelector("b").textContent = name;
    var v = dlg.querySelector("video"), pic = a.querySelector("img");
    if (pic) v.poster = pic.currentSrc || pic.src;
    v.src = a.href;
    dlg.addEventListener("click", function (x) { if (x.target === dlg || x.target.tagName === "BUTTON") dlg.close(); });
    dlg.addEventListener("close", function () { v.pause(); v.removeAttribute("src"); v.load(); dlg.remove(); a.focus(); });
    D.body.appendChild(dlg); dlg.showModal();
  });
