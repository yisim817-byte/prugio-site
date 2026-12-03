import { createFileRoute } from "@tanstack/react-router";
import { Shell, SubHero, pageHead } from "@/components/layout";
import { CMD_CSS, CmDetail } from "@/components/cm-detail";
import { PROJECT_PHONE_DISPLAY, PROJECT_PHONE_TEL } from "@/data/content";

// 상업시설(근린생활시설) 상세: 아크원(M5)·피크원(B1) 96개 점포 배치·면적·분양가. 면적·가격표(2026.12.02) 기준.
// 이 사이트는 /register 가 /visit 으로 넘어가므로 점포 버튼은 기존 대표번호 전화 연결로 둔다.
// robots 는 pageHead 기본값(역할 페이지가 아니면 noindex)을 그대로 쓴다.
export const Route = createFileRoute("/commercial")({
  head: () => {
    const h = pageHead("상업시설 상세");
    return { ...h, links: [...h.links, { rel: "stylesheet", href: CMD_CSS }] };
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <SubHero en="COMMERCIAL" title="상업시설" crumbs="근린생활시설 / 점포 배치·면적·분양가" />
      <CmDetail headerSelector=".ak-hd" registerHref={PROJECT_PHONE_TEL} ctaText="전화 상담" />
      <section className="otd-cta-host" aria-label="상담 안내">
        <div className="otd-cta">
          <p className="otd-cta__t">점포별 분양가·업종 구성은 상담으로 확인하세요.</p>
          <div className="otd-cta__btns">
            <a className="ak-btn ak-btn--primary" href={PROJECT_PHONE_TEL}>
              전화 상담 {PROJECT_PHONE_DISPLAY}
            </a>
            <a className="ak-btn ak-btn--line" href="/visit">
              견본주택 방문예약
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
