import type { Metadata } from "next";
import { ResearchPage } from "@/components/research-page";

export const metadata: Metadata = { title: "Does MAS cost more AI tokens? | MAS Framework" };

export default function Page() {
  return <ResearchPage />;
}
