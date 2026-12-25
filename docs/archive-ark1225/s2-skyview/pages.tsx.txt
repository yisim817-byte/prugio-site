import { useState } from "react";
import { Shell } from "@/components/layout";
import { BASIS, FLOORS, SIDES, TYPES, UNITS, UNIT_NOTE, UNIT_TYPES, VIEW_NOTE, id, range } from "./data";
import { AreaTable, FloorPrices, OptionTable, PaymentTable, PlanPair, UnitImg, ViewPic } from "./parts";

const TEL = "tel:1533-9014";
const DOWN = [...FLOORS].reverse();

function PriceCards() {
  return <div className="v-price">{TYPES.map((t) => <a key={t.type} href={`/officetel#${id(t.type)}`}><b>{t.type}</b><span>{range(t)}</span></a>)}</div>;
}

export function Home() {
  const [floor, setFloor] = useState<number>(40);
  return (
    <Shell>
      <div className="nx">
        <section className="v-hero" aria-label="높이별 주변 전경">
          <ViewPic floor={floor} side="bridge" eager />
          <div className="v-hero__t"><p className="v-en" lang="en">SKY VIEW</p><p>약 20 · 30 · 40층 높이에서 찍은 단지 주변 전경입니다.</p></div>
          <div className="v-floor" role="group" aria-label="높이 선택">{FLOORS.map((f) => <button key={f} type="button" aria-pressed={floor === f} onClick={() => setFloor(f)}>{f}층</button>)}</div>
        </section>
        <section className="v-sheet">
          <div className="nx-w v-visit"><div><h1 className="sr-only">청라 아크원 푸르지오 오피스텔 조망과 견본주택 방문예약</h1><h2>견본주택은 예약하고 오시면 됩니다</h2><p className="nx-note">{VIEW_NOTE}</p></div>
            <div className="nx-act"><a className="nx-btn" href="/visit">방문예약 신청</a><a className="nx-btn nx-btn--l" href={TEL}>전화 1533-9014</a></div></div>
        </section>
        <section className="nx-w v-sec"><h2>오피스텔 공급금액</h2><PriceCards /><p className="nx-note">{BASIS}</p><p style={{ marginTop: 10, fontWeight: 700 }}>지금 계약 가능 · 계약 가능한 호실은 상담 때 안내</p></section>
        <section className="v-sec"><h2 className="nx-w">견본주택 유닛</h2>
          <div className="v-half">{UNIT_TYPES.map((ty) => { const u = UNITS.filter((x) => x.type === ty)[1]; return <figure key={ty}><a href={`/unit#${id(ty)}`}><UnitImg u={u} /></a><figcaption>{ty} · {u.room}</figcaption></figure>; })}</div>
          <p className="nx-w nx-note">{UNIT_NOTE}</p></section>
        <section className="nx-w v-sec"><h2>납부 조건</h2><PaymentTable /></section>
        <section className="nx-w v-sec v-end"><h2>오시는 길</h2><div className="v-two" style={{ marginTop: 0 }}><figure className="v-map"><img src="/resources/img/sub/contact_map_img_1.v4.jpg" alt="견본주택 약도" loading="lazy" /></figure>
          <div className="v-links"><a href="/view">20 · 30 · 40층 조망 크게 보기</a><a href="/unit">유닛 사진 넘겨 보기</a><a href="/commercial">상업시설 점포 배치 · 분양가</a><a href="/103b">아파트 103㎡B 계약 안내</a></div></div></section>
      </div>
    </Shell>
  );
}

export function Officetel() {
  return (
    <Shell>
      <div className="nx">
        <section className="v-over"><ViewPic floor={30} side="bridge" eager /><div className="nx-w"><h1>타입별 공급금액</h1><PriceCards /></div></section>
        <p className="nx-w nx-note">{BASIS}</p><p className="nx-w nx-note">배경 사진: 약 30층 높이 · {VIEW_NOTE}</p>
        {TYPES.map((t) => (
          <section key={t.type} id={id(t.type)} className="nx-w"><div className="v-type">
            <h2>{t.type}<small>전용 {t.exclusive_m2.toFixed(4)}㎡ · {t.units}실</small></h2><p className="v-won">{range(t)}</p>
            <PlanPair type={t.type} /><div className="v-two"><AreaTable t={t} /><FloorPrices type={t.type} /></div>
          </div></section>
        ))}
        <section id="option" className="nx-w v-sec"><h2>유상옵션</h2><OptionTable /></section>
        <section className="nx-w v-sec v-end"><h2>납부 조건</h2><PaymentTable /><div className="nx-act" style={{ marginTop: 24 }}><a className="nx-btn" href="/visit">방문예약 신청</a><a className="nx-btn nx-btn--l" href={TEL}>전화 1533-9014</a></div></section>
      </div>
    </Shell>
  );
}

export function Unit() {
  return (
    <Shell>
      <div className="nx v-end">
        <h1 className="nx-w" style={{ fontSize: 28, paddingTop: 28 }}>견본주택 유닛 사진</h1><p className="nx-w nx-note">{UNIT_NOTE}</p>
        {UNIT_TYPES.map((ty) => (
          <section key={ty} id={id(ty)} className="v-sec" style={{ paddingTop: 32, scrollMarginTop: 50 }}>
            <h2 className="nx-w">{ty}</h2>
            <div className="v-strip" tabIndex={0} aria-label={`${ty} 유닛 사진, 옆으로 넘기기`}>{UNITS.filter((u) => u.type === ty).map((u, n, a) => <figure key={u.file}><UnitImg u={u} /><figcaption>{u.room} · {n + 1}/{a.length}</figcaption></figure>)}</div>
            <div className="nx-w v-links" style={{ marginTop: 12 }}><a href={`/officetel#${id(ty)}`}>{ty} 평면 · 공급금액</a></div>
          </section>
        ))}
      </div>
    </Shell>
  );
}

export function View() {
  const [side, setSide] = useState<string>("bridge");
  return (
    <Shell>
      <div className="nx v-end">
        <div className="nx-w" style={{ paddingTop: 28 }}><h1 className="v-en" style={{ fontSize: "clamp(34px,9.6vw,96px)" }} lang="en">VIEW BY FLOOR</h1><p style={{ marginTop: 10 }}>높이가 달라지면 이렇게 보입니다</p></div>
        <div className="v-side" role="group" aria-label="보는 쪽 선택">{SIDES.map((s) => <button key={s.key} type="button" aria-pressed={side === s.key} onClick={() => setSide(s.key)}>{s.label}</button>)}</div>
        {DOWN.map((f, n) => <figure key={f} className="v-full"><ViewPic floor={f} side={side} eager={n === 0} /><b lang="en">{f}F</b><span>약 {f}층 높이</span></figure>)}
        <p className="nx-w nx-note">{VIEW_NOTE}</p>
        <div className="nx-w nx-act" style={{ marginTop: 24 }}><a className="nx-btn" href="/visit">방문예약 신청</a><a className="nx-btn nx-btn--l" href="/officetel">타입별 공급금액</a></div>
      </div>
    </Shell>
  );
}
