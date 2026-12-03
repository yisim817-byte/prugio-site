import { useEffect } from "react";

// 오피스텔·상업시설 '오픈예정(COMING SOON)' 팝업은 삭제했다(2026-12-03 PM 지시, 상세 페이지로 대체).
// 옛 해시·링크(#popup_soon_officetel / #popup_soon_commercial, data-popup-soon)는 각 상세 페이지로 보낸다.
const DETAIL: Record<string, string> = { officetel: "/officetel", commercial: "/commercial" };

export function SoonPopups() {
  useEffect(() => {
    const fromHash = () => {
      const m = /^#popup_soon_(officetel|commercial)$/.exec(location.hash);
      if (m) location.replace(DETAIL[m[1]]);
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a[data-popup-soon]");
      if (!link) return;
      const to = DETAIL[link.getAttribute("data-popup-soon") ?? ""];
      if (!to) return;
      event.preventDefault();
      location.assign(to);
    };
    fromHash();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", fromHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);
  return null;
}
