import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { ResearchPage } from "@/components/research-page";

const title = "Does MAS cost more AI tokens? | MAS Framework";
const description = "One game built twice, on MAS and from scratch, with the same AI model and prompts. MAS cost about 2.2% more tokens in total. Early data, not proof.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mas/research" },
  openGraph: { type: "article", siteName: "MAS Framework", title, description, url: "/mas/research", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
};

export default function Page() {
  return <ResearchPage />;
}
