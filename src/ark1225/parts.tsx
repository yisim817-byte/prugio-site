import { useRef, useState } from "react";
import { BASIS, DOOR, FINISH, LOAN_NOTE, OPTION_NOTE, PAYMENT, PLANS, PLAN_NOTE, TYPES, UNITS, floorGroups, plain, unitSrc, viewSrc, viewText, won, type Mode, type OtType } from "./data";

export const MODE_LABEL: Record<Mode, string> = { basic: "기본형", option: "옵션형" };

/** 코드로 그린 평면(SVG). 색은 사이트 CSS 변수 --pl-* 가 정한다. dot 은 도면 좌표. */
export function Plan({ type, mode, dot }: { type: string; mode: Mode; dot?: number[] }) {
  const p = PLANS[type][mode];
  return (
    <svg className="pl" viewBox={p.vb} role="img" aria-label={`오피스텔 ${type} ${MODE_LABEL[mode]} 평면도`} data-plan={`${type}-${mode}`}>
      <g dangerouslySetInnerHTML={{ __html: p.body }} />
      {dot ? <circle className="pl-dot" cx={dot[0]} cy={dot[1]} r="30" /> : null}
    </svg>
  );
}

export function PlanZoom({ type, mode }: { type: string; mode: Mode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="nx-zoom" onClick={() => { setOpen(true); ref.current?.showModal(); }} aria-label={`${type} ${MODE_LABEL[mode]} 평면 크게 보기`}>크게 보기</button>
      <dialog ref={ref} className="nx-dlg nx-dlg--plan" aria-label={`${type} ${MODE_LABEL[mode]} 평면 크게 보기`} onClose={() => setOpen(false)}>
        <div className="nx-dlg__h"><b>{type} · {MODE_LABEL[mode]}</b><button type="button" onClick={() => ref.current?.close()}>닫기</button></div>
        <div className="nx-dlg__b">{open ? <Plan type={type} mode={mode} /> : null}</div>
      </dialog>
    </>
  );
}

/** 기본형 · 옵션형을 바꿔 보는 도면 한 장 */
export function PlanSheet({ type }: { type: string }) {
  const [mode, setMode] = useState<Mode>("basic");
  return (
    <figure className="nx-sheet">
      <Plan type={type} mode={mode} />
      <figcaption>
        <span className="nx-seg" role="group" aria-label="평면 종류">
          {(["basic", "option"] as const).map((m) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{MODE_LABEL[m]}</button>)}
        </span>
        <PlanZoom type={type} mode={mode} />
      </figcaption>
    </figure>
  );
}

/** 기본형과 옵션형을 나란히 */
export function PlanPair({ type }: { type: string }) {
  return (
    <div className="nx-pair">
      {(["basic", "option"] as const).map((m) => (
        <figure key={m} className="nx-sheet"><Plan type={type} mode={m} /><figcaption><span>{type} · {MODE_LABEL[m]}</span><PlanZoom type={type} mode={m} /></figcaption></figure>
      ))}
      <p className="nx-note">{PLAN_NOTE}</p>
    </div>
  );
}

export function UnitImg({ u, eager = false }: { u: (typeof UNITS)[number]; eager?: boolean }) {
  return <img src={unitSrc(u.file)} width={u.w} height={u.h} alt={`견본주택 ${u.type} 유닛 ${u.room}`} data-unit={u.type} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

export function AreaTable({ t }: { t: OtType }) {
  const m = (n: number) => `${n.toFixed(4)}㎡`;
  return (
    <table className="nx-t"><caption>{t.type} 면적</caption><tbody>
      <tr><th scope="row">전용면적</th><td>{m(t.exclusive_m2)}</td></tr>
      <tr><th scope="row">공급면적</th><td>{m(t.supply_m2)}</td></tr>
      <tr><th scope="row">계약면적</th><td>{m(t.contract_m2)}</td></tr>
      <tr><th scope="row">공급 실수</th><td>{t.units}실</td></tr>
    </tbody></table>
  );
}

/** 층별 금액표: 접어 두고 누르면 펼친다 */
export function FloorPrices({ type }: { type: string }) {
  return (
    <div className="nx-fold">
      {floorGroups(type).map((g) => (
        <details key={g.dong + g.line}>
          <summary><span>{g.dong} {g.line}</span><small>층별 공급금액</small></summary>
          <table className="nx-t"><thead><tr><th scope="col">층</th><th scope="col">공급금액</th></tr></thead>
            <tbody>{g.rows.map((r) => <tr key={r.floor}><th scope="row">{r.floor}</th><td>{won(r.price)}원</td></tr>)}</tbody></table>
        </details>
      ))}
      <p className="nx-note">{BASIS}</p>
    </div>
  );
}

export function OptionTable() {
  return (
    <>
      <table className="nx-t nx-t--opt"><caption>유상옵션 금액</caption>
        <thead><tr><th scope="col">타입</th><th scope="col">현관 중문</th><th scope="col">벽 · 바닥 마감재 특화 2안</th></tr></thead>
        <tbody>{TYPES.map((t) => { const f = FINISH[t.type]; return <tr key={t.type}><th scope="row">{t.type}</th><td>{plain(DOOR[t.type])}</td><td>{f ? plain(f) : "상담 때 안내"}</td></tr>; })}</tbody>
      </table>
      <p className="nx-note">{OPTION_NOTE}</p>
    </>
  );
}

export function PaymentTable() {
  const cut = (s: string) => { const i = s.indexOf(" ("); return [s.slice(0, i), s.slice(i + 2, -1)]; };
  return (
    <>
      <table className="nx-t nx-t--pay"><caption>납부 조건</caption><tbody>
        {([["계약금", PAYMENT.deposit], ["중도금", PAYMENT.middle], ["잔금", PAYMENT.balance]] as const).map(([k, v]) => { const [a, b] = cut(v); return <tr key={k}><th scope="row">{k}</th><td><b>{a}</b><small>{b.replaceAll("10,000,000원", "1,000만원")}</small></td></tr>; })}
        <tr><th scope="row">중도금 납부일</th><td><small>{PAYMENT.middle_dates.join(" · ")}</small></td></tr>
        <tr><th scope="row">입주</th><td><b>2031년 08월 예정</b></td></tr>
      </tbody></table>
      <p className="nx-note">{LOAN_NOTE}</p>
    </>
  );
}

/** 사진을 누르면 크게 보기 */
export function Zoom({ src, alt, title, children, className = "" }: { src: string; alt: string; title: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`nx-ph ${className}`} aria-label={`${alt} 크게 보기`} onClick={() => { setOpen(true); ref.current?.showModal(); }}>{children}</button>
      <dialog ref={ref} className="nx-dlg nx-dlg--img" aria-label={title} onClose={() => setOpen(false)}>
        <div className="nx-dlg__h"><b>{title}</b><button type="button" onClick={() => ref.current?.close()}>닫기</button></div>
        {open ? <img src={src} alt={alt} /> : null}
      </dialog>
    </>
  );
}

/** 높이별 조망 사진. 휴대폰은 세로 장면을 쓴다. */
export function ViewPic({ floor, side, eager = false }: { floor: number; side: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(max-width:767px)" srcSet={viewSrc(floor, side, true)} width={1080} height={1600} />
      <img src={viewSrc(floor, side)} width={1600} height={1067} alt={viewText(floor)} data-view={floor} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
    </picture>
  );
}
