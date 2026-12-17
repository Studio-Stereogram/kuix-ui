import type { Metadata } from "next";
import { IndustriesPage } from "@/components/pages/Industries";

export const metadata: Metadata = { title: "Industries · KUIX" };

export default function Page() {
  return <IndustriesPage />;
}
