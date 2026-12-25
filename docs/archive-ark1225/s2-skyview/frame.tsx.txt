import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECT_NAME } from "@/data/labels";
import { PROJECT_PHONE_DISPLAY, PROJECT_PHONE_TEL } from "@/data/content";
import { COUPON } from "./data";
import { SITE } from "./site";

/** ARK-1225-STAFF3 틀: 알림 1줄 · 헤더 · 아래 고정 바. 모양은 사이트별 site.css. */
export function Header() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <p className="ax-al">{COUPON}</p>
      <header className="ax-hd">
        <Link to="/" className="ax-hd__b" aria-label={`${PROJECT_NAME} 홈`}>{PROJECT_NAME}</Link>
        <nav className="ax-hd__n" aria-label="주요 메뉴">
          {SITE.nav.map((g) => (
            <div key={g.label}>
              <a href={g.items[0][1]} aria-current={g.items.some(([, h]) => h === path) ? "true" : undefined}>{g.label}</a>
              {g.items.length > 1 ? <div className="ax-hd__s">{g.items.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div> : null}
            </div>
          ))}
        </nav>
        <a className="ax-hd__t" href={PROJECT_PHONE_TEL}>{PROJECT_PHONE_DISPLAY}</a>
        <button type="button" className="ax-hd__m" aria-expanded={open} aria-controls="ax-menu" onClick={() => setOpen(!open)}>{open ? "닫기" : "메뉴"}</button>
        {open ? (
          <nav id="ax-menu" className="ax-menu" aria-label="전체 메뉴">
            {SITE.nav.map((g) => <div key={g.label}><b>{g.label}</b>{g.items.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div>)}
          </nav>
        ) : null}
      </header>
    </>
  );
}

const NO_BAR = ["/login", "/admin", ...(SITE.id === "S1" ? ["/register"] : [])];
export function MobileBar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (NO_BAR.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  return <nav className="ax-bar" aria-label="빠른 연결">{SITE.bar.map(([label, href, sub]) => <a key={label} href={href}>{label}{sub ? <small>{sub}</small> : null}</a>)}</nav>;
}

/** 끝난 아파트 청약 안내는 아파트 화면의 이 줄에서만 연결한다. */
export function AptClosed() {
  return (
    <details className="ax-closed">
      <summary>청약안내(종료)</summary>
      <p><a href="/changeinfo">변경된 청약제도</a><a href="/docspecial">특별공급 안내</a><a href="/docnormal">일반공급 안내</a></p>
    </details>
  );
}
