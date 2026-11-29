import { useEffect, useState } from "react";
import { PhaseBand } from "@/components/phase-band";
import { Footer, Header, MobileBar } from "@/components/chrome";
import { SoonPopups } from "@/components/soon-popups";
import { SEO_FAQS, SEO_ORIGIN, SEO_PAGES } from "@/data/seo";
import { IMAGE_SIZES } from "@/data/image-sizes";
import { trackFunnel } from "@/lib/funnel-client";
import { PREREG_ONLINE } from "@/data/prereg-mode";

import { LANDING_V1_HOME } from "@/components/landing-v1";
// 헤더·푸터·상세 페이지 머리·「한눈에 보기」는 chrome.tsx 로 옮겼다. 기존 import 경로는 그대로 쓸 수 있다.
export { Footer, PageFaq, QuickAnswer, SubHero } from "@/components/chrome";

export function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  /** 첫 화면(Hero·SubHero·헤더 로고) 이미지는 지연 로딩하지 않는다. */
  eager?: boolean;
}) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div className={`grid place-items-center bg-forest px-6 text-center text-sm text-paper ${className}`}>
        {alt}
      </div>
    );
  }
  // Hero·SubHero·헤더 로고(eager)는 속성을 바꾸지 않는다. 그 외 이미지만 크기·지연 로딩 지정.
  const size = eager ? undefined : IMAGE_SIZES[src];
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={size?.[0]}
      height={size?.[1]}
      loading={eager ? undefined : "lazy"}
      decoding={eager ? undefined : "async"}
      onError={() => setOk(false)}
    />
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <FunnelBeacon />
      {/* 작업지시서 13: 아크원푸르지오.site(A)와 같은 순서 — 헤더 → 단계 띠 → 본문. 홈 헤더는 불투명(검정)이고 히어로는 띠 아래에서 시작한다(styles.css 끝 WO13 블록) */}
      <Header />
      <PhaseBand />
      {children}
      <Footer />
      <MobileBar />
      <SoonPopups />
    </div>
  );
}

export function FunnelBeacon() {
  useEffect(() => {
    trackFunnel("page_view");
    const onClick = (event: MouseEvent) => {
      const node = event.target instanceof Element ? event.target : null;
      const link = node?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackFunnel("phone_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

export function SourceNote({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <aside className="mx-auto max-w-6xl px-4 py-8 text-sm leading-6 text-muted">
      {children}
    </aside>
  );
}

const PAGE_DESCRIPTION: Record<string, string> = {
  방문고객등록: "청라 아크원 푸르지오 견본주택 방문고객등록. 방문 희망일을 남기시면 담당자가 확인 후 전화로 방문 시간을 안내해 드립니다.",
  "청라 아크원 푸르지오": "청라 아크원 푸르지오 사업개요, 입지, 평면 및 분양 관련 안내. 상담과 이벤트 적용 조건을 확인하세요.",
  사업개요: "청라 아크원 푸르지오 사업개요. 대지 위치, 규모, 세대 구성 안내.",
  히스토리: "청라 일대 개발 연혁과 청라 아크원 푸르지오 안내.",
  입지환경: "청라 아크원 푸르지오 입지 안내. 교통·생활 인프라 일정은 바뀔 수 있습니다.",
  프리미엄: "청라 아크원 푸르지오 단지 특징과 구성 안내.",
  "오시는 길": "청라 아크원 푸르지오 모델하우스(견본주택) 위치 안내. 방문 전 대표번호로 예약해 주세요.",
  "변경된 청약제도": "변경된 청약제도와 주택형별 공급금액 안내. 자격과 일정은 입주자모집공고를 따릅니다.",
  "특별공급 안내": "특별공급 안내. 자격과 일정은 입주자모집공고를 따릅니다.",
  "일반공급 안내": "일반공급 안내. 자격과 일정은 입주자모집공고를 따릅니다.",
  언론보도: "청라 아크원 푸르지오 관련 언론 기사 목록.",
  홍보영상: "청라 아크원 푸르지오 홍보영상.",
  사전고객등록: PREREG_ONLINE ? "사전고객등록 안내. 주민등록번호는 받지 않습니다." : "사전고객등록 전화 접수 안내. 대표번호로 전화하시면 담당자가 등록해 드립니다.",
  "상가·오피스텔 사전등록 이벤트": "사전고객등록 이벤트 조건 안내. 등록만으로 지급되지 않습니다.",
  개인정보처리방침: "개인정보 처리방침.",
  "접수 관리": "운영자 접수 확인 화면.",
  "관리자 로그인": "운영자 로그인.",
};

/**
 * path를 넘기면 canonical(자기참조)과 og:url이 붙는다.
 * path가 SEO_PAGES(역할 페이지)에 있으면 index,follow + 전용 title·description + JSON-LD.
 * 그 밖의 페이지는 기존대로 noindex, nofollow.
 */
export function pageHead(title: string, path?: string, _legacyOptions?: { canonical?: boolean }) {
  const seo = path ? SEO_PAGES[path] : undefined;
  const url = path === undefined ? undefined : path === "/" ? SEO_ORIGIN : `${SEO_ORIGIN}${path}`;
  const full = seo?.title ?? `${title} | 청라 아크원 푸르지오`;
  const description =
    seo?.description ??
    PAGE_DESCRIPTION[title] ??
    "청라 아크원 푸르지오 사업개요, 입지, 평면 및 분양 관련 안내. 상담과 이벤트 적용 조건을 확인하세요.";
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { name: "robots", content: seo ? "index,follow" : "noindex, nofollow" },
      ...(url
        ? [
            { property: "og:title", content: full },
            { property: "og:description", content: description },
            { property: "og:url", content: url },
            { property: "og:type", content: "website" },
            { property: "og:locale", content: "ko_KR" },
            { property: "og:image", content: `${SEO_ORIGIN}/og.jpg` },
            { property: "og:image:alt", content: "청라 아크원 푸르지오 · 청라국제도시 M5블록 · 상담 1533-9014" },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: full },
            { name: "twitter:description", content: description },
            { name: "twitter:image", content: `${SEO_ORIGIN}/og.jpg` },
          ]
        : []),
    ],
    links: url ? [{ rel: "canonical", href: url }, ...(path === "/" ? [{ rel: "preload", as: "font", type: "font/woff2", href: "/redesign/editorial.woff2", crossOrigin: "anonymous" as const }] : [])] : [],
    scripts:
      seo && url && path
        ? [
            { type: "application/ld+json", children: JSON.stringify(pageJsonLd(full, seo.answer, url, path, seo.crumb)) },
            ...(path === "/"
              ? [{ type: "application/ld+json", children: JSON.stringify(homeOfferList()) }]
              : []),
            ...(SEO_FAQS[path]?.length && !(path === "/" && LANDING_V1_HOME)
              ? [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(SEO_FAQS[path], url)) }]
              : []),
          ]
        : [],
  };
}

function homeOfferList() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "청라 아크원 푸르지오 상담 상품",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "오피스텔", description: "987실. 전용 105㎡·121㎡·136㎡. 오피스텔 청약 12.7(월).", url: `${SEO_ORIGIN}/register?product=officetel` },
      { "@type": "ListItem", position: 2, name: "상가", description: "근린생활시설 1~2층. 분양 예정.", url: `${SEO_ORIGIN}/register?product=commercial` },
      { "@type": "ListItem", position: 3, name: "아파트", description: "868세대. 전용 84㎡·103㎡.", url: `${SEO_ORIGIN}/register?product=apt` },
    ],
  };
}

function pageJsonLd(name: string, description: string, url: string, path: string, crumb: string) {
  const page = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: "ko-KR",
    dateModified: "2026-11-20",
  };
  if (path === "/") return { "@context": "https://schema.org", "@graph": [
    { ...page, about: { "@id": `${url}#property` }, mainEntity: { "@id": `${url}#faq` } },
    { "@type": "Place", "@id": `${url}#property`, name: "청라 아크원 푸르지오", description,
      address: { "@type": "PostalAddress", addressCountry: "KR", addressRegion: "인천광역시", addressLocality: "서해구", streetAddress: "청라동 86-1번지 (청라국제도시 M5블록)" },
      additionalProperty: [
        { "@type": "PropertyValue", name: "아파트", value: "868세대 · 전용 84㎡·103㎡" },
        { "@type": "PropertyValue", name: "오피스텔", value: "987실 · 전용 105㎡·121㎡·136㎡" },
        { "@type": "PropertyValue", name: "근린생활시설", value: "1~2층" }
      ] }
  ] };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...page, breadcrumb: { "@id": `${url}#breadcrumb` } },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SEO_PAGES["/"]?.crumb ?? "청라 아크원 푸르지오", item: SEO_ORIGIN },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      },
    ],
  };
}

function faqJsonLd(items: { q: string; a: string }[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
