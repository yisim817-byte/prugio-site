/* 작업지시서 33 — 메인 랜딩 v1 (React 사이트 공통: A3·S1·S2·S3)
   · 이 파일은 고치지 말고 그대로 복사합니다. 사이트마다 다른 것은 아래 import 한 줄(조각 파일 이름)뿐입니다.
       A3 아크원푸르지오.site → landing-v1.hq.html
       S1 직원 사이트(1666-4250) → landing-v1.s1.html
       S2 푸르지오.site(1533-9014) → landing-v1.s2.html
       S3 푸르지오청라.site(1666-6799) → landing-v1.s3.html
   · 조각 HTML 은 서버에서 그대로 그려지고(검색 수집 가능), 브라우저에서 /landing-v1/landing-v1.js 가 동작을 붙입니다.
   · CSS 는 이 컴포넌트를 쓰는 라우트의 head.links 에 LANDING_V1_CSS 를 넣어 <head> 에서 읽습니다. */
import { useEffect, useRef, useState } from "react";
import { eventRows, fc, type FcKey } from "@/ark1226/state";
import { aptMode, kstToday } from "@/lib/sales-state";
import fragment from "@/landing-v1/landing-v1.s2.html?raw";

export const LANDING_V1_VERSION = "20261227a";
export const LANDING_V1_CSS = `/landing-v1/landing-v1.css?v=${LANDING_V1_VERSION}`;
const LANDING_V1_JS = `/landing-v1/landing-v1.js?v=${LANDING_V1_VERSION}`;

type LV1Api = { init(el?: Element | null): unknown; destroy(el?: Element | null): void };
declare global {
  interface Window {
    LV1?: LV1Api;
  }
}

let loading: Promise<void> | null = null;
function loadLandingScript(): Promise<void> {
  if (window.LV1) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = LANDING_V1_JS;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { loading = null; reject(new Error("landing-v1.js 를 읽지 못했습니다")); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

/* ARK-1222-WEBFIX: 자바스크립트 없이 읽히는 원문도 오늘 문구만 남긴다.
   날짜 밖 data-lv1-on 요소는 지우고, 날짜 안 요소의 lv1-off 는 뗀다. data-lv1-apt="fcfs" 는 선착순 기간에만, "post" 는 그 뒤(또는 스위치 「전 타입」)에만 남긴다. */
function inRange(spec: string, d: string) {
  const [from = "", to = from] = spec.split("~").map((x) => x.trim());
  return (!from || d >= from) && (!to || d <= to);
}
export function landingHtml(src: string, d: string, apt = aptMode(d)): string {
  const re = /<([a-z0-9]+)\b[^>]*\bdata-lv1-(?:on|apt)="[^>]*>/g;
  let out = src;
  for (;;) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    let hit = false;
    while ((m = re.exec(out))) {
      const on = /\bdata-lv1-on="([^"]*)"/.exec(m[0]);
      const a = /\bdata-lv1-apt="(\w+)"/.exec(m[0]);
      const keep = (!on || inRange(on[1], d)) && (!a || (a[1] === "fcfs") === (apt === "fcfs"));
      if (keep) continue;
      const tag = m[1];
      const open = new RegExp(`<${tag}\\b|</${tag}>`, "g");
      open.lastIndex = m.index + m[0].length;
      let depth = 1;
      let t: RegExpExecArray | null;
      while (depth && (t = open.exec(out))) depth += t[0][1] === "/" ? -1 : 1;
      out = out.slice(0, m.index) + out.slice(open.lastIndex);
      hit = true;
      break;
    }
    if (!hit) break;
  }
  out = out.replace(/<[^>]*\bdata-lv1-(?:on|apt)="[^"]*"[^>]*>/g, (tag) => tag.replace(/\s*\blv1-off\b/, ""));
  // ARK-1226-FIRSTCOME: 상태 문구 · 행사 줄을 서버에서 채운다(스크립트가 꺼져도 읽힌다). 브라우저에서는 ark1226.js 가 시각에 맞춰 바꾼다.
  const ev = eventRows();
  out = out.replace(/(<[^>]*\bdata-fc="(\w+)"[^>]*>)[^<]*/g, (_m, tag: string, k: string) => tag + fc(k as FcKey));
  out = out.replace(/(<ul[^>]*\bdata-ev-rows="[^>]*>)/, (tag) => tag + ev);
  if (!ev) out = out.replace('data-ev-wrap=""', 'data-ev-wrap="" hidden');
  const [y, mo, da] = (d < "2026-12-27" ? "2026-12-27" : d).split("-");
  return out.replace(/(<b id="lv1-stamp">)[^<]*/, `$1${y}.${+mo}.${+da}`);
}

export function LandingV1() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    let alive = true;
    loadLandingScript()
      .then(() => { if (alive && el) window.LV1?.init(el.querySelector("#lv1")); })
      .catch(() => { /* 스크립트가 없어도 본문은 그대로 보인다 */ });
    return () => {
      alive = false;
      window.LV1?.destroy(el?.querySelector("#lv1") ?? null);
    };
  }, []);
  // 객체를 매 렌더 새로 만들면 React 19가 innerHTML을 다시 써 init 결과를 지운다(한 번만 만든다).
  const [html] = useState(() => ({ __html: landingHtml(fragment, kstToday()) }));
  return <div ref={host} data-lv1-host="" suppressHydrationWarning dangerouslySetInnerHTML={html} />;
}

/** 작업지시서 33: 홈 메인을 랜딩 v1 로 그린다. false 로 바꾸면 기존 메인으로 돌아간다(배포 필요). */
export const LANDING_V1_HOME = true;

/** 홈 라우트 head 에 랜딩 CSS 를 더한다. */
export function withLandingCss<T extends { links?: unknown[] }>(h: T): T {
  return { ...h, links: [...(h.links ?? []), { rel: "stylesheet", href: LANDING_V1_CSS }] };
}
