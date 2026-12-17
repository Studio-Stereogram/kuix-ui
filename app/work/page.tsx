import type { Metadata } from "next";
import { WorkPage } from "@/components/pages/Work";

export const metadata: Metadata = { title: "Work · KUIX" };

export default function Page() {
  return <WorkPage />;
}
