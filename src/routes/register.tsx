import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
export const Route = createFileRoute("/register")({
  beforeLoad: () => { throw redirect({ to: "/visit", replace: true }); },
  head: () => pageHead("방문예약", "/register"),
});
