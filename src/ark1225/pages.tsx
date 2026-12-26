import { Fc } from "@/ark1226/ui";
import { RESERVE } from "@/ark1226/state";
import { Shell, SubHero } from "@/components/layout";
import { BASIS, FLOORS, SIDES, TOTAL, TYPES, UNITS, UNIT_NOTE, VIEW_NOTE, id, range, unitSrc, viewSrc, viewText } from "./data";
import { AreaTable, FloorPrices, OptionTable, PaymentTable, PlanPair, UnitImg, ViewPic, Zoom } from "./parts";
import "./official.css";

const UNIT_ORDER = ["136OB", "121OA", "105OD", "105OB"];
/** 타입의 유닛 사진. 복도는 뒤 */
const photos = (type: string) => UNITS.filter((u) => u.type === type).sort((a, b) => Number(a.room === "복도") - Number(b.room === "복도"));
const PlanFold = ({ type }: { type: string }) => <details className="o-fold"><summary>평면 보기</summary><PlanPair type={type} /></details>;

export function Officetel() {
  return (
    <Shell>
      <SubHero en="OFFICETEL" title="오피스텔" crumbs="오피스텔 / 층별 금액 · 평면 · 옵션" />
      <div className="nx">
        <section className="o-sec o-green"><div className="nx-w">
          <p className="o-en">PRICE</p><h2>타입별 공급금액</h2>
          <p className="o-lead">총 {TOTAL}실 · 8개 타입 | <Fc /> · 계약 가능한 호실은 방문 상담 때 안내<br />{RESERVE}</p>
          <div className="o-price">{TYPES.map((t) => <a key={t.type} href={`#${id(t.type)}`}><b>{t.type}</b><span>{range(t)}</span></a>)}</div>
          <p className="nx-note">{BASIS}</p>
        </div></section>
        <section className="o-sec"><div className="nx-w">
          {TYPES.map((t) => (
            <article key={t.type} id={id(t.type)} className="o-type">
              <h2>{t.type}<small>전용 {t.exclusive_m2.toFixed(4)}㎡ · {t.units}실</small></h2>
              <p className="o-won">{range(t)}</p>
              <PlanFold type={t.type} />
              <div className="o-two"><AreaTable t={t} /><FloorPrices type={t.type} /></div>
              <a className="nx-btn" href="/visit">방문예약</a>
            </article>
          ))}
        </div></section>
        <section className="o-sec o-sand"><div className="nx-w">
          <p className="o-en">OPTION · PAYMENT</p><h2>유상옵션 · 납부 조건</h2>
          <div className="o-two" style={{ marginTop: 30 }}><div id="option"><OptionTable /></div><div id="payment"><PaymentTable /></div></div>
        </div></section>
      </div>
    </Shell>
  );
}

export function Unit() {
  return (
    <Shell>
      <SubHero en="MODEL HOUSE UNIT" title="견본주택 유닛" crumbs="오피스텔 / 유닛 사진" />
      <div className="nx"><section className="o-sec"><div className="nx-w">
        {UNIT_ORDER.map((ty) => (
          <section key={ty} id={id(ty)} className="o-type">
            <h2>{ty}<small>전용 {TYPES.find((x) => x.type === ty)!.exclusive_m2.toFixed(2)}㎡</small></h2>
            <div className="o-rooms">{photos(ty).map((u) => <figure key={u.file}><Zoom src={unitSrc(u.file)} alt={`견본주택 ${ty} 유닛 ${u.room}`} title={`${ty} · ${u.room}`}><UnitImg u={u} /></Zoom><figcaption>{u.room}</figcaption></figure>)}</div>
            <p className="nx-note">{UNIT_NOTE}</p>
            <a className="nx-btn nx-btn--l" href={`/officetel#${id(ty)}`}>{ty} 공급금액 · 평면 보기</a>
          </section>
        ))}
      </div></section></div>
    </Shell>
  );
}

export function View() {
  return (
    <Shell>
      <SubHero en="VIEW" title="높이별 주변 전경" crumbs="오피스텔 / 높이별 주변 전경" />
      <div className="nx">
        <section className="o-sec"><div className="nx-w">
          {[...FLOORS].reverse().map((f) => (
            <section key={f} className="o-type"><h2>약 {f}층 높이</h2>
              <div className="o-rooms">{SIDES.map((s) => <figure key={s.key}><Zoom src={viewSrc(f, s.key)} alt={`${viewText(f)}, ${s.label}`} title={`약 ${f}층 높이 · ${s.label}`}><ViewPic floor={f} side={s.key} /></Zoom><figcaption>{s.label}</figcaption></figure>)}</div>
              <p className="nx-note">{VIEW_NOTE}</p></section>
          ))}
        </div></section>
        <section className="o-sec o-sand"><div className="nx-w">
          <p className="o-en">SITE PLAN</p><h2>단지 1층 배치</h2>
          <figure className="o-map"><img src="/cm/img/m5-1f.webp" width={1400} height={1026} loading="lazy" alt="단지 1층 배치 그림. 앞쪽 101~118호는 상업시설" /></figure>
          <p className="nx-note">101~118은 상업시설 점포 번호입니다. 이해를 돕기 위한 그림으로 실제와 다를 수 있습니다</p>
        </div></section>
      </div>
    </Shell>
  );
}
