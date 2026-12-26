import { useRef, useState } from "react";
import { Footer } from "@/components/chrome";
import { FunnelBeacon } from "@/components/layout";
import { Fc } from "@/ark1226/ui";
import { PRODUCTS, RESERVE } from "@/ark1226/state";
import { LandingV1 } from "@/components/landing-v1";
import { NAV, PROJECT_PHONE_DISPLAY as PHONE, PROJECT_PHONE_TEL as TEL } from "@/data/content";
import "./home-official.css";

/** ARK-1225-S2OFFICIAL: 공식 분양 홈페이지형 헤더 · 히어로(정지 그림), 본문은 랜딩 v1. 접수는 방문예약(/visit) 하나. */
const Arrow = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" /></svg>;
const Phone = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="m7 3 3 5-3 3c1.6 3.5 3.5 5.3 7 7l3-3 5 3c-1 4-4 4-7 3C8 18 3 13 2 7c0-2 1-4 5-4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
const MENU = [...NAV.flatMap((g) => g.children ?? [{ label: g.label, href: g.href }]), { label: "상업시설 점포 · 분양가", href: "/commercial" }];

function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => menu.current?.close();
  return (
    <header className="rd-header">
      <a className="rd-logo" href="/" aria-label="청라 아크원 푸르지오 홈"><span>ARK-ONE</span><small>청라 아크원 푸르지오</small></a>
      <nav className="rd-nav" aria-label="주요 메뉴"><a href="/officetel">오피스텔</a><a href="/#location">입지</a><a href="/#products">상품</a><a href="/#brand">브랜드</a></nav>
      <div className="rd-header-actions">
        <a href={TEL} className="rd-header-phone"><Phone /><span>{PHONE}</span></a>
        <a className="rd-btn rd-btn-gold" href="/visit">방문예약<Arrow /></a>
        <button type="button" className="rd-menu-toggle" aria-label="전체 메뉴 열기" aria-controls="rd-menu" aria-expanded={open} onClick={() => { menu.current?.showModal(); setOpen(true); }}><span aria-hidden="true">☰</span></button>
      </div>
      <dialog ref={menu} id="rd-menu" className="rd-menu" aria-label="전체 메뉴" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="rd-menu-inner">
          <button type="button" className="rd-close" onClick={close} aria-label="메뉴 닫기">×</button>
          <p className="rd-kicker">CHEONGNA ARK-ONE PRUGIO</p><h2>전체 메뉴</h2>
          <nav>{MENU.map((m) => <a key={m.label} href={m.href} onClick={close}>{m.label}<Arrow /></a>)}</nav>
        </div>
      </dialog>
    </header>
  );
}

function Hero() {
  return (
    <section className="rd-hero" id="hero" aria-labelledby="rd-title">
      <picture className="rd-hero-poster"><source media="(max-width:760px)" srcSet="/redesign/hero-still-m.webp" /><img src="/redesign/hero-still.webp" width="1920" height="1152" alt="구름 위 청라 아크원 푸르지오 투시도(CG)" fetchPriority="high" /></picture>
      <div className="rd-hero-shade" />
      <div className="rd-hero-inner">
        <p className="rd-kicker">INCHEON · CHEONGNA · M5</p>
        <p className="rd-hero-line">청라의 다음 일상을 만나다.</p>
        <h1 id="rd-title">청라 아크원<br /><span>푸르지오</span></h1>
        <p className="rd-hero-desc">청라국제도시 M5블록, 대우건설 시공.<br />{PRODUCTS}</p>
        <p className="rd-hero-presale">{PRODUCTS} <Fc /></p>
        <div className="rd-hero-actions">
          <a className="rd-btn rd-btn-gold" href="/visit">방문예약<Arrow /></a>
          <a className="rd-hero-tel" href={TEL}><Phone />{PHONE}</a>
        </div>
        <a className="rd-hero-notice" href="/visit">{RESERVE} ›</a>
      </div>
      <div className="rd-hero-bottom"><a href="#lv1-officetel">오피스텔부터 살펴보기 <span aria-hidden="true">↓</span></a><p>CG는 연출이며 실제와 다를 수 있습니다.</p></div>
    </section>
  );
}

export function HomeOfficial() {
  return (
    <>
      <div className="rd"><FunnelBeacon /><a className="rd-skip" href="#main">본문으로 바로가기</a><Header /><main id="main"><Hero /><LandingV1 /></main></div>
      <Footer />
    </>
  );
}
