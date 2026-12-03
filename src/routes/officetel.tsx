import { createFileRoute } from "@tanstack/react-router";
import { Shell, SubHero, pageHead } from "@/components/layout";
import { OTD_CSS, OtDetail } from "@/components/ot-detail";
import { PROJECT_PHONE_DISPLAY, PROJECT_PHONE_TEL } from "@/data/content";

// 오피스텔 상세(987실·8타입): 타입별 면적·평면·층별 공급금액·납부일정·유상옵션. 오피스텔 분양광고(2026.11.20) 기준.
// robots 는 pageHead 기본값(역할 페이지가 아니면 noindex)을 그대로 쓴다.
export const Route = createFileRoute("/officetel")({
  head: () => {
    const h = pageHead("오피스텔 상세");
    return { ...h, links: [...h.links, { rel: "stylesheet", href: OTD_CSS }] };
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <SubHero en="OFFICETEL" title="오피스텔" crumbs="오피스텔 / 공급금액·평면·옵션" />
      <OtDetail headerSelector=".ak-hd" />
      <section className="otd-cta-host" aria-label="상담 안내">
        <div className="otd-cta">
          <p className="otd-cta__t">타입·층별 공급금액과 옵션 조합은 상담으로 확인하세요.</p>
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
