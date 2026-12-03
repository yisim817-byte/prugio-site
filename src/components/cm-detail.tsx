import { useEffect, useRef } from "react";

// 상업시설(근린생활시설) 상세 위젯(public/cm/cmd.js) 마운트. 7개 도메인이 같은 위젯·데이터(public/cm/cm-data.json)를 쓴다.
// 위젯·데이터 원본과 생성 스크립트: arkone-cheongna-staff 저장소 docs/cm-detail (build_cm_data.py).
// 전화번호는 위젯에 적지 않는다. tel 링크가 필요하면 페이지가 기존 PROJECT_PHONE_TEL 을 registerHref 로 넘긴다.

type CmdInstance = { destroy: () => void };
type CmdApi = {
  mount: (
    el: HTMLElement,
    opts?: { base?: string; headerSelector?: string; stickyTop?: number; registerHref?: string; ctaText?: string },
  ) => CmdInstance;
};

declare global {
  interface Window {
    CMD?: CmdApi;
  }
}

export const CMD_BASE = "/cm/";
export const CMD_CSS = `${CMD_BASE}cmd.css?v=3`;
const CMD_JS = `${CMD_BASE}cmd.js?v=3`;

let loading: Promise<CmdApi> | null = null;

function loadCmd(): Promise<CmdApi> {
  if (window.CMD) return Promise.resolve(window.CMD);
  if (loading) return loading;
  loading = new Promise<CmdApi>((resolve, reject) => {
    // 라우트 head 가 이미 넣은 stylesheet 가 있으면 다시 넣지 않는다.
    if (!document.querySelector(`link[data-cmd-css], link[href^="${CMD_BASE}cmd.css"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = CMD_CSS;
      link.setAttribute("data-cmd-css", "");
      document.head.appendChild(link);
    }
    const s = document.createElement("script");
    s.src = CMD_JS;
    s.async = true;
    s.onload = () => (window.CMD ? resolve(window.CMD) : reject(new Error("CMD missing")));
    s.onerror = () => {
      loading = null;
      reject(new Error("cmd.js load failed"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** registerHref·ctaText: 점포 패널 버튼의 링크와 문구(기본 "/register?product=commercial" · "상담 신청"). */
export function CmDetail({
  headerSelector,
  registerHref = "/register?product=commercial",
  ctaText = "상담 신청",
}: {
  headerSelector?: string;
  registerHref?: string;
  ctaText?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inst: CmdInstance | null = null;
    let cancelled = false;
    loadCmd()
      .then((api) => {
        if (!cancelled && ref.current) inst = api.mount(ref.current, { base: CMD_BASE, headerSelector, registerHref, ctaText });
      })
      .catch(() => {
        if (!cancelled && ref.current) {
          ref.current.textContent = "상가 정보를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.";
        }
      });
    return () => {
      cancelled = true;
      inst?.destroy();
    };
  }, [headerSelector, registerHref, ctaText]);
  return <div ref={ref} className="cmd-host" style={{ minHeight: 480 }} />;
}
