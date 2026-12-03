import { useEffect, useRef } from "react";

// 오피스텔 상세 위젯(public/ot/otd.js) 마운트. 7개 도메인이 같은 위젯·데이터(public/ot/*.json)를 쓴다.
// 위젯·데이터 원본과 생성 스크립트: arkone-cheongna-staff 저장소 docs/ot-detail (build_ot_data.py).
// 전화번호·tel 링크는 위젯이 다루지 않고, 페이지가 기존 PROJECT_PHONE_* 로 직접 그린다.

type OtdInstance = { destroy: () => void };
type OtdApi = {
  mount: (el: HTMLElement, opts?: { base?: string; headerSelector?: string; stickyTop?: number }) => OtdInstance;
};

declare global {
  interface Window {
    OTD?: OtdApi;
  }
}

export const OTD_BASE = "/ot/";
export const OTD_CSS = `${OTD_BASE}otd.css?v=1`;
const OTD_JS = `${OTD_BASE}otd.js?v=1`;

let loading: Promise<OtdApi> | null = null;

function loadOtd(): Promise<OtdApi> {
  if (window.OTD) return Promise.resolve(window.OTD);
  if (loading) return loading;
  loading = new Promise<OtdApi>((resolve, reject) => {
    if (!document.querySelector(`link[data-otd-css]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = OTD_CSS;
      link.setAttribute("data-otd-css", "");
      document.head.appendChild(link);
    }
    const s = document.createElement("script");
    s.src = OTD_JS;
    s.async = true;
    s.onload = () => (window.OTD ? resolve(window.OTD) : reject(new Error("OTD missing")));
    s.onerror = () => {
      loading = null;
      reject(new Error("otd.js load failed"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export function OtDetail({ headerSelector }: { headerSelector?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inst: OtdInstance | null = null;
    let cancelled = false;
    loadOtd()
      .then((api) => {
        if (!cancelled && ref.current) inst = api.mount(ref.current, { base: OTD_BASE, headerSelector });
      })
      .catch(() => {
        if (!cancelled && ref.current) {
          ref.current.textContent = "오피스텔 상세 정보를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.";
        }
      });
    return () => {
      cancelled = true;
      inst?.destroy();
    };
  }, [headerSelector]);
  return <div ref={ref} className="otd-host" style={{ minHeight: 480 }} />;
}
