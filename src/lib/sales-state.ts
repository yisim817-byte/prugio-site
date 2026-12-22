/* ARK-1222-WEBFIX 3절 판매 상태 원장 · 스위치 — 이 파일 한 곳만 고치면 화면·검색 문구가 같이 바뀐다.
   · APT_ALL_TYPES_NOW(src/lib/sales-switch.ts): PM이 「전 타입」이라고 하면 true. 아파트 문구가 「아파트 지금 계약 가능」으로 바뀐다(12.26 구절 삭제).
     정적 스크립트(팝업·상단 띠·랜딩)는 <html data-apt-all> 로 같은 값을 읽는다(src/routes/__root.tsx).
   · 날짜는 한국시간. 미리보기(*.vercel.app)·로컬에서만 ?lv1date=YYYY-MM-DD 로 날짜를 바꿔 볼 수 있다. */
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { APT_ALL_TYPES_NOW } from "@/lib/sales-switch";

export { APT_ALL_TYPES_NOW };

/** 판매 현황 기준일(지시서 5절: 「2026.11.29 기준」 → 2026.12.22) */
export const AS_OF = "2026.12.22";
export const AS_OF_ISO = "2026-12-22";

const readUrl = createIsomorphicFn()
  .server(() => getRequestUrl({ xForwardedHost: true }).href)
  .client(() => window.location.href);

/** 지금 주소의 쿼리 값(서버·브라우저 공통) */
export function searchParam(name: string): string | null {
  try {
    return new URL(readUrl()).searchParams.get(name);
  } catch {
    return null;
  }
}

export function kstToday(): string {
  try {
    const u = new URL(readUrl());
    const h = u.hostname;
    if (h === "localhost" || h === "127.0.0.1" || h.endsWith(".vercel.app")) {
      const q = u.searchParams.get("lv1date");
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    }
  } catch {
    /* 주소를 못 읽으면 실제 날짜 */
  }
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
}

export type AptMode = "fcfs" | "consult" | "all";

/** fcfs: ~12.26 「12.26(토) 선착순 계약 예정」 · consult: 12.27~ 「계약 상담」 · all: 스위치 */
export function aptMode(d: string = kstToday()): AptMode {
  if (APT_ALL_TYPES_NOW) return "all";
  return d <= "2026-12-26" ? "fcfs" : "consult";
}

export const APT_PHRASE: Record<AptMode, string> = {
  fcfs: "아파트 12.26(토) 선착순 계약 예정",
  consult: "아파트 계약 상담",
  all: "아파트 지금 계약 가능",
};

/** 지시서 6절 C1 문장(일정·청약 안내 페이지 공통). 12.27부터는 「12.26」 구절이 빠진다. */
export function nowSentence(apt: AptMode = aptMode()): string {
  if (apt === "all") return `${AS_OF} 기준 아파트 · 오피스텔 · 상업시설은 계약을 진행하고 있습니다.`;
  const head = `${AS_OF} 기준 아파트 103㎡B · 오피스텔 · 상업시설은 계약을 진행하고 있습니다.`;
  return apt === "fcfs" ? `${head} 84㎡ · 103㎡A는 12.26(토) 선착순 계약이 예정되어 있습니다.` : `${head} 84㎡ · 103㎡A는 계약 상담을 진행합니다.`;
}

/** 지시서 6절 C2 문장 */
export const OT_NOW = "오피스텔은 지금 계약 가능합니다. 계약 가능한 타입 · 호실은 방문 상담 때 안내합니다.";
/** 지시서 6절 C4 문장 */
export const B103_NOW = "103㎡B는 지금 계약할 수 있습니다. 계약 가능한 동 · 호는 방문 상담 때 안내합니다.";
