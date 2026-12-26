import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/layout";
import { SEO_ORIGIN } from "@/data/seo";

import { B103Now } from "@/components/b103-now";
// 작업지시서 17 (2026-11-13): 103㎡B 선착순 공급 참여의향서 접수 안내. 주소는 7개 도메인 공통 /103b.
const TITLE = "청라 아크원 푸르지오 103㎡B 안내 | 선착순 분양 · 방문예약";
const DESCRIPTION =
  "청라 아크원 푸르지오 103㎡B 잔여 세대를 2026.12.27(일)부터 선착순으로 분양합니다. 공급금액 10억 8,880만~11억 6,340만원(입주자모집공고 기준), 201·202·203동 1호 124세대. 계약 가능한 동·호는 모델하우스 방문 상담 때 안내합니다. 온라인 방문예약 또는 1533-9014.";
const URL = `${SEO_ORIGIN}/103b`;

export const Route = createFileRoute("/103b")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "stylesheet", href: "/b103.css" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: URL,
          inLanguage: "ko-KR",
          dateModified: "2026-12-27",
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Shell>
      <div className="b103-shell">
        {/* 작업지시서 35 · ARK-1222-WEBFIX C4: 지금 안내만(예전 참여의향서 안내 컴포넌트는 두고 렌더하지 않는다) */}
        <B103Now />
      </div>
    </Shell>
  );
}
