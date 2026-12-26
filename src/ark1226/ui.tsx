import { CLOSED_LINE, RESERVE, eventRows, fc, type FcKey } from "./state";
import "./ark1226.css";

/** 상태 문구. 브라우저에서 public/ark1226.js 가 한국시간에 맞춰 바꾼다. */
export function Fc({ k = "now" }: { k?: FcKey }) {
  return <span data-fc={k} suppressHydrationWarning>{fc(k)}</span>;
}

/** 방문예약 고지(크게) */
export function ReserveNotice() {
  return (
    <aside className="fc-reserve" aria-label="방문예약 안내">
      <strong>{RESERVE}</strong>
      <span>방문 일시를 먼저 정해 주세요. 예약 없이 오시면 상담이 어렵습니다.</span>
    </aside>
  );
}

/** 청약안내 세 쪽 맨 위 한 줄 */
export function ClosedNotice() {
  return <p className="ak-wrap fc-closed"><span>{CLOSED_LINE}</span></p>;
}

/** 진행 중 행사 목록. 남은 행사가 없으면 묶음째 숨긴다. */
export function EventList() {
  const html = eventRows(true);
  return (
    <section className="fc-events" data-ev-wrap="" hidden={!html} suppressHydrationWarning aria-labelledby="fc-events-t">
      <h2 id="fc-events-t">진행 중인 행사</h2>
      <ul data-ev-rows="full" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
      <p>※ 행사 일정은 운영사정에 따라 바뀔 수 있습니다.</p>
    </section>
  );
}
