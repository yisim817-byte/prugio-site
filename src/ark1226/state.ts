/* ARK-1226-FIRSTCOME 판매 상태 · 예약 고지 · 금액 원장. 상태 문구를 바꿀 때는 이 파일만 고친다.
   정적 스크립트(public/ark1226.js · 팝업 · 상단 띠 · 랜딩)는 __root.tsx 가 넣는 #ark1226-data 로 같은 값을 읽는다. */
import { PROJECT_PHONE_DISPLAY } from "@/data/content";
import { kstStamp } from "@/lib/sales-state";
import { EVENTS } from "./events";

/** 선착순 분양 시작(한국시간). 이 시각 전후로 상태 문구가 바뀐다. */
export const OPEN_AT = "2026-12-27T00:00";
/** [시작 전, 시작 후]. now = 상태 문구, b1 · b2 = 둥근 배지 두 줄 */
export const FC = {
  now: ["12.27(일)부터 선착순 분양", "선착순 분양 중"],
  b1: ["12.27(일)부터", "선착순"],
  b2: ["선착순 분양", "분양 중"],
} as const;
export type FcKey = keyof typeof FC;
export const fc = (k: FcKey = "now", at: string = kstStamp()): string => FC[k][at >= OPEN_AT ? 1 : 0];

export const PRODUCTS = "아파트 · 오피스텔 · 상업시설";
export const RESERVE = "견본주택 방문은 반드시 방문예약 후 가능합니다";
export const PRICE_84 = "8억 3,780만~9억 2,070만원";
export const PRICE_103 = "10억 8,880만~11억 7,100만원";
/** 날짜에 매이지 않는 한 문장(검색 설명 · 문답용) */
export const SALE_LINE = "2026.12.27(일)부터 아파트 잔여 세대 전 타입 · 오피스텔 · 상업시설을 선착순으로 분양합니다.";
export const GUIDE_LINE = "계약 가능한 동 · 호 · 호실 · 점포는 방문 상담 때 안내합니다.";
export const CLOSED_LINE = "청약 일정은 종료됐고, 잔여 세대를 선착순으로 분양합니다. 아래는 입주자모집공고(2026.10.22) 당시 기준입니다.";

/** 정적 스크립트가 읽는 값 */
export const clientData = () => JSON.stringify({ open: OPEN_AT, fc: FC, products: PRODUCTS, reserve: RESERVE, tel: PROJECT_PHONE_DISPLAY, events: EVENTS }).replace(/</g, "\\u003c");

/** 지금 보일 행사 줄(HTML). public/ark1226.js 의 rows() 와 같은 모양이어야 한다. */
export function eventRows(full = false, at: string = kstStamp()): string {
  const telHref = `tel:${PROJECT_PHONE_DISPLAY.replace(/\D/g, "")}`;
  return EVENTS.filter((e) => at >= e.start && at < e.end).map((e) => {
    const left = e.sessions?.filter((s) => at.slice(0, 10) <= s.d) ?? [];
    if (e.sessions && !left.length) return "";
    const date = e.sessions ? `${+left[0].d.slice(5, 7)}.${left.map((s) => s.day).join(" · ")}` : e.date;
    const go = full ? `<em>${e.more.replace("{tel}", PROJECT_PHONE_DISPLAY)}</em><a href="${e.button.href === "tel" ? telHref : e.button.href}">${e.button.label}</a>` : "";
    return `<li><b>${date}</b><div><strong>${e.title}</strong><span>${e.sub}</span>${go}</div></li>`;
  }).join("");
}
