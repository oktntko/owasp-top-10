import { notFound, redirect } from "next/navigation";
import { PlannedLabView } from "@/components/PlannedLabView";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return OWASP_LLM_TOP_10_2025.map((c) => ({ slug: c.slug }));
}

export default async function OwaspSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "llm01-prompt-injection") {
    redirect("/labs/llm01");
  }

  if (slug === "llm02-sensitive-information-disclosure") {
    redirect("/labs/llm02");
  }

  if (slug === "llm03-supply-chain") {
    redirect("/labs/llm03");
  }

  if (slug === "llm04-data-and-model-poisoning") {
    redirect("/labs/llm04");
  }

  if (slug === "llm05-improper-output-handling") {
    redirect("/labs/llm05");
  }

  if (slug === "llm06-excessive-agency") {
    redirect("/labs/llm06");
  }

  if (slug === "llm07-system-prompt-leakage") {
    redirect("/labs/llm07");
  }

  if (slug === "llm08-vector-and-embedding-weaknesses") {
    redirect("/labs/llm08");
  }

  if (slug === "llm09-misinformation") {
    redirect("/labs/llm09");
  }

  if (slug === "llm10-unbounded-consumption") {
    redirect("/labs/llm10");
  }

  const category = OWASP_LLM_TOP_10_2025.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  return <PlannedLabView category={category} />;
}
