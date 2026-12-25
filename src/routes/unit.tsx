import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { Unit } from "@/ark1225/pages";

export const Route = createFileRoute("/unit")({ head: () => pageHead("오피스텔", "/unit"), component: Unit });
