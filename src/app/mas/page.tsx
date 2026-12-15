import type { Metadata } from "next";
import { MasPage } from "@/components/mas-page";

export default function Page() {
  return <MasPage />;
}

/** Same page as "/", so search engines are pointed at "/". */
export const metadata: Metadata = { alternates: { canonical: "/" } };
