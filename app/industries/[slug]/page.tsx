import type { Metadata } from "next";
import { IndustryDetail } from "@/components/pages/Industries";
import { industryList } from "@/content/pages";

export function generateStaticParams() {
  return industryList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${industryList.find((x) => x.slug === slug)?.name ?? "Industry"} · KUIX` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <IndustryDetail slug={slug} />;
}
