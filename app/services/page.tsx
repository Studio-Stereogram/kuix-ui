import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/Services";

export const metadata: Metadata = { title: "Services · KUIX" };

export default function Page() {
  return <ServicesPage />;
}
