import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FLAGSHIPS } from "@/data/portfolio";
import { CaseStudyClient } from "@/components/CaseStudyClient";

export function generateStaticParams() {
  return FLAGSHIPS.map((sys) => ({ slug: sys.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sys = FLAGSHIPS.find((f) => f.slug === slug);
  if (!sys) return { title: "System Not Found" };
  return {
    title: sys.name,
    description: sys.tagline,
  };
}

export default async function SystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sys = FLAGSHIPS.find((f) => f.slug === slug);
  if (!sys) notFound();
  return <CaseStudyClient system={sys} />;
}
