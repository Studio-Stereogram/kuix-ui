import type { Metadata } from "next";
import { CulturePage } from "@/components/pages/Culture";

export const metadata: Metadata = { title: "Culture · KUIX" };

export default function Page() {
  return <CulturePage />;
}
