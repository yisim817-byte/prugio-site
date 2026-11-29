import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/layout";
import { PROJECT_PHONE_DISPLAY } from "@/data/content";
import { SEO_ORIGIN } from "@/data/seo";
import { B103Notice, B103_FAQ, B103_H1 } from "@/components/b103-notice";

import { B103Now } from "@/components/b103-now";
// 작업지시서 17 (2026-11-13): 103㎡B 선착순 공급 참여의향서 접수 안내. 주소는 7개 도메인 공통 /103b.
const TITLE = "청라 아크원 푸르지오 103㎡B 계약 안내 | 지금 계약 가능";
const DESCRIPTION =
  "청라 아크원 푸르지오 103㎡B는 지금 계약할 수 있습니다. 공급금액 10억 8,880만~11억 6,340만원(입주자모집공고 기준), 201·202·203동 1호 124세대. 계약 가능한 동·호는 모델하우스 방문 상담 때 안내합니다. 온라인 방문예약 또는 1533-9014.";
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
          "@type": "FAQPage",
          mainEntity: B103_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: URL,
          inLanguage: "ko-KR",
          dateModified: "2026-11-25",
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
        {/* 작업지시서 35: 지금 안내. 아래 11.28 참여의향서 안내는 지난 안내로 그대로 둔다 */}
        <B103Now />
        <B103Notice phone={PROJECT_PHONE_DISPLAY} plansHref="/plans" contactHref="/contact" visitHref="/visit" />
      </div>
    </Shell>
  );
}
