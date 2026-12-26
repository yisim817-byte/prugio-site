/* 기준일과 한국시간. 상태 문구 · 금액 · 행사는 src/ark1226/state.ts · events.ts 에 있다.
   날짜는 한국시간. 미리보기(*.vercel.app)·로컬에서만 ?lv1date=YYYY-MM-DD(또는 YYYY-MM-DDTHH:MM)로 시각을 바꿔 볼 수 있다. */
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { APT_ALL_TYPES_NOW } from "@/lib/sales-switch";

export { APT_ALL_TYPES_NOW };

/** 판매 현황 기준일 */
export const AS_OF = "2026.12.27";
export const AS_OF_ISO = "2026-12-27";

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

/** 한국시간 "YYYY-MM-DDTHH:MM" */
export function kstStamp(): string {
  try {
    const u = new URL(readUrl());
    const h = u.hostname;
    if (h === "localhost" || h === "127.0.0.1" || h.endsWith(".vercel.app")) {
      const q = u.searchParams.get("lv1date");
      const m = /^(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2})?$/.exec(q ?? "");
      if (m) return m[1] + (m[2] ?? "T12:00");
    }
  } catch {
    /* 주소를 못 읽으면 실제 날짜 */
  }
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16);
}

export const kstToday = (): string => kstStamp().slice(0, 10);

export type AptMode = "fcfs" | "consult" | "all";
/** 옛 화면(지금은 그리지 않는 컴포넌트)용. 12.27부터 전 타입 선착순이라 상태는 하나다. */
export const aptMode = (_d?: string): AptMode => "all";
const ALL = "아파트 선착순 분양";
export const APT_PHRASE: Record<AptMode, string> = { fcfs: ALL, consult: ALL, all: ALL };
export const OT_NOW = "오피스텔은 선착순으로 분양합니다. 계약 가능한 타입 · 호실은 방문 상담 때 안내합니다.";
export const B103_NOW = "103㎡B를 포함한 아파트 잔여 세대를 선착순으로 분양합니다. 계약 가능한 동 · 호는 방문 상담 때 안내합니다.";
