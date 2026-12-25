import { createFileRoute, redirect } from "@tanstack/react-router";

// ARK-1225-STAFF3: 홍보영상 화면은 닫고 옛 주소는 첫 화면으로 보낸다.
export const Route = createFileRoute("/video")({ beforeLoad: () => { throw redirect({ to: "/", replace: true }); } });
