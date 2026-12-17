import type { Metadata } from "next";
import { CaseDetail } from "@/components/pages/Work";
import { caseList } from "@/content/pages";

export function generateStaticParams() {
  return caseList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${caseList.find((x) => x.slug === slug)?.client ?? "Case study"} · KUIX` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CaseDetail slug={slug} />;
}
