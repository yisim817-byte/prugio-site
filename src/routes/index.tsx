import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { HomeOfficial } from "@/components/home-official";
import { withLandingCss } from "@/components/landing-v1";

export const Route = createFileRoute("/")({ head: () => withLandingCss(pageHead("청라 아크원 푸르지오", "/")), component: HomeOfficial });
