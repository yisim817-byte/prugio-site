import { useEffect, useRef } from "react";

// 오피스텔 상세 위젯(public/ot/otd.js) 마운트. 7개 도메인이 같은 위젯·데이터(public/ot/*.json)를 쓴다.
// 위젯·데이터 원본과 생성 스크립트: arkone-cheongna-staff 저장소 docs/ot-detail (build_ot_data.py).
// 전화번호·tel 링크는 위젯이 다루지 않고, 페이지가 기존 PROJECT_PHONE_* 로 직접 그린다.

type OtdInstance = { destroy: () => void };
type OtdApi = {
  mount: (
    el: HTMLElement,
    opts?: { base?: string; headerSelector?: string; stickyTop?: number; hero?: boolean },
  ) => OtdInstance;
};

declare global {
  interface Window {
    OTD?: OtdApi;
  }
}

export const OTD_BASE = "/ot/";
export const OTD_CSS = `${OTD_BASE}otd.css?v=2`;
const OTD_JS = `${OTD_BASE}otd.js?v=2`;

let loading: Promise<OtdApi> | null = null;

function loadOtd(): Promise<OtdApi> {
  if (window.OTD) return Promise.resolve(window.OTD);
  if (loading) return loading;
  loading = new Promise<OtdApi>((resolve, reject) => {
    // 라우트 head 가 이미 넣은 stylesheet 가 있으면 다시 넣지 않는다.
    if (!document.querySelector(`link[data-otd-css], link[href^="${OTD_BASE}otd.css"]`)) {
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

/** hero=false: 위젯 맨 위 일정 요약을 숨긴다(페이지에 이미 일정 표가 있을 때). */
export function OtDetail({ headerSelector, hero = true }: { headerSelector?: string; hero?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inst: OtdInstance | null = null;
    let cancelled = false;
    loadOtd()
      .then((api) => {
        if (!cancelled && ref.current) inst = api.mount(ref.current, { base: OTD_BASE, headerSelector, hero });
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
  }, [headerSelector, hero]);
  return <div ref={ref} className="otd-host" style={{ minHeight: 480 }} />;
}
