import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { Home } from "@/ark1225/pages";

// ARK-1225-STAFF3: 오피스텔 중심 새 첫 화면. 예전 홈 컴포넌트(landing-v1 · landing-redesign · role)는 두고 연결만 끊었다.
export const Route = createFileRoute("/")({ head: () => pageHead("청라 아크원 푸르지오", "/"), component: Home });
