/* ARK-1226-FIRSTCOME 행사 목록 — 이 파일 하나만 고치면 팝업 · 메인 「예약 후」 구역 · /event 가 같이 바뀐다.
   · 추가: 아래 EVENTS 에 한 덩어리를 더한다. 삭제: 그 덩어리를 지운다.
   · start(보이기 시작) · end(내리는 시각)는 한국시간 "YYYY-MM-DDTHH:MM". end 시각이 되면 세 곳에서 저절로 빠진다.
   · 회차가 여러 번이면 sessions 를 적는다. 지난 회차는 다음 날 0시부터 빠지고, 날짜 글자는 남은 회차로 만든다.
   · 문구 안의 {tel} 은 그 사이트 대표번호로 바뀐다. href 가 "tel" 이면 전화 걸기. */
export type ArkEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  /** 날짜 글자(sessions 가 있으면 비워 둔다) */
  date?: string;
  sessions?: { d: string; day: string; week: string }[];
  /** 메인 · /event 목록의 둘째 줄 */
  sub: string;
  /** /event 에만 더 보이는 줄 */
  more: string;
  /** 팝업 카드: 타일(색 · 작은 글자) → 굵은 줄 → 작은 줄 → 소제목 → 아래 줄 */
  popup: { color: string; small?: string; stars?: boolean; item: string; cut: string; head: string; lines: string[] };
  button: { label: string; href: string };
};

export const EVENTS: ArkEvent[] = [
  {
    id: "festa", title: "경품 대축제", start: "2026-12-26T00:00", end: "2026-12-27T17:00", date: "12.27(일)",
    sub: "14시 · 16시", more: "아듀 2026 봉주르 2027 아크원 페스타 · 방문예약 후 참여",
    popup: { color: "#B5302C", small: "14시 · 16시 두 번 추첨", item: "아듀 2026 봉주르 2027", cut: "아크원 페스타", head: "방문예약 후 참여", lines: ["일정 · 경품은 운영사정에 따라", "바뀔 수 있습니다"] },
    button: { label: "방문예약", href: "/visit" },
  },
  {
    id: "magic", title: "어린이 마술학교", start: "2026-12-26T00:00", end: "2027-01-17T00:00",
    sessions: [{ d: "2027-01-06", day: "6", week: "수" }, { d: "2027-01-09", day: "9", week: "토" }, { d: "2027-01-13", day: "13", week: "수" }, { d: "2027-01-16", day: "16", week: "토" }],
    sub: "6~10세 · 사전예약 필수", more: "회당 40명 · 전화 예약 {tel}",
    popup: { color: "#3B2F7A", stars: true, item: "6~10세 어린이", cut: "회당 40명", head: "사전예약 필수", lines: ["전화 예약 {tel}", "일정은 운영사정에 따라 바뀔 수 있습니다"] },
    button: { label: "전화로 사전예약", href: "tel" },
  },
];
