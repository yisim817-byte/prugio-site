import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { View } from "@/ark1225/pages";

export const Route = createFileRoute("/view")({ head: () => pageHead("오피스텔", "/view"), component: View });
