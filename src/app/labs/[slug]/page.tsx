import { notFound, redirect } from "next/navigation";
import { PlannedLabView } from "@/components/PlannedLabView";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";

export default async function OwaspSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "llm01-prompt-injection") {
    redirect("/labs/llm01/direct-secret-extraction");
  }

  const category = OWASP_LLM_TOP_10_2025.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  return <PlannedLabView category={category} />;
}
