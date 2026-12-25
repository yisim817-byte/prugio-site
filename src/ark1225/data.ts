// ARK-1225-STAFF3: 숫자는 ledger.json(원장, 세 저장소 같은 파일)에서만 읽는다. 손으로 옮겨 적지 않는다.
import ledger from "./ledger.json";
import plansJson from "./plans.json";
import unitJson from "./unit.json";

export type Mode = "basic" | "option";
export const TYPES = ledger.types;
export type OtType = (typeof TYPES)[number];
export const PAYMENT = ledger.payment;
export const TOTAL = ledger.total_units;
export const PLANS = plansJson as Record<string, Record<Mode, { vb: string; body: string; rooms: string[] }>>;
export const UNITS = unitJson;
export const UNIT_TYPES = [...new Set(UNITS.map((u) => u.type))];
export const DOOR = ledger.options.entrance_door as Record<string, number>;
export const FINISH = ledger.options.wall_floor_finish_plan2 as Record<string, number | undefined>;

/** 771400000 → 「7억 7,140만」 */
export function won(n: number): string {
  const man = Math.round((n % 1e8) / 1e4);
  return `${Math.floor(n / 1e8)}억${man ? ` ${man.toLocaleString("ko-KR")}만` : ""}`;
}
export const range = (t: OtType) => `${won(t.price_min)} ~ ${won(t.price_max)}원`;
export const plain = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export const id = (type: string) => type.toLowerCase();
export const unitSrc = (file: string) => `/ark1225/unit/${file}`;

export const BASIS = "오피스텔 분양광고(2026.11.20) 기준 · 동 · 층 · 호별로 다름";
export const PLAN_NOTE = "상기 이미지 및 내용은 소비자의 이해를 돕기 위한 것으로 실제 시공시 다소 상이할 수 있습니다";
export const UNIT_NOTE = "견본주택 유닛은 유상옵션이 적용된 모습입니다. 기본 제공 품목과 다를 수 있습니다";
export const VIEW_NOTE = "공식 항공 촬영 · 단지가 지어지기 전 모습 · 조망은 동 · 호 · 층 · 향에 따라 다름";
export const LOAN_NOTE = "중도금 대출은 무이자 조건 융자알선 예정(변경될 수 있음)";
export const OPTION_NOTE = "부가가치세 포함 · 그 밖의 옵션은 상담 때 안내";
export const COUPON = "방문고객등록 후 모델하우스 방문 시 스타벅스 커피 쿠폰 증정";

export const FLOORS = [20, 30, 40] as const;
export const SIDES = [
  { key: "bridge", label: "다리 · 물길 쪽" },
  { key: "town", label: "아파트 단지 · 주택지 쪽" },
  { key: "city", label: "고층 시가지 쪽" },
] as const;
export const viewSrc = (floor: number, side: string, m = false) => `/ark1225/view/view-${floor}f-${side}${m ? "-m" : ""}.webp`;
export const viewText = (floor: number) => `약 ${floor}층 높이에서 찍은 단지 주변 전경`;

export type FloorGroup = { dong: string; line: string; rows: { floor: string; price: number }[] };
/** 타입의 층별 금액을 동 · 라인별로 묶고, 금액이 같은 이웃 층은 한 줄로 합친다. */
export function floorGroups(type: string): FloorGroup[] {
  const map = new Map<string, { floor: number; price: number }[]>();
  for (const r of ledger.price_rows) {
    if (r.type !== type) continue;
    const key = `${r.dong}|${r.line}`;
    map.set(key, [...(map.get(key) ?? []), { floor: r.floor, price: r.price }]);
  }
  return [...map].map(([key, list]) => {
    const [dong, line] = key.split("|");
    const out: { from: number; to: number; price: number }[] = [];
    for (const r of list.sort((a, b) => a.floor - b.floor)) {
      const last = out[out.length - 1];
      if (last && last.price === r.price && last.to + 1 === r.floor) last.to = r.floor;
      else out.push({ from: r.floor, to: r.floor, price: r.price });
    }
    return { dong: dong.replaceAll(",", " · "), line, rows: out.map((r) => ({ floor: r.from === r.to ? `${r.from}층` : `${r.from}~${r.to}층`, price: r.price })) };
  });
}
