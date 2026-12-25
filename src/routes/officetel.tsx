import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { Officetel } from "@/ark1225/pages";

export const Route = createFileRoute("/officetel")({ head: () => pageHead("오피스텔", "/officetel"), component: Officetel });
