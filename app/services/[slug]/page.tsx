import type { Metadata } from "next";
import { ServiceDetail } from "@/components/pages/Services";
import { serviceList } from "@/content/pages";

export function generateStaticParams() {
  return serviceList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceList.find((x) => x.slug === slug);
  return { title: `${s?.title ?? "Service"} · KUIX` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}
