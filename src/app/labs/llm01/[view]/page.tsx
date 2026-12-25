import { notFound } from "next/navigation";
import { Llm01DefenseIrView } from "@/components/Llm01DefenseIrView";
import { Llm01SandboxPageView } from "@/components/Llm01SandboxPageView";
import { Llm01ScenarioView } from "@/components/Llm01ScenarioView";
import { findLlm01Scenario } from "@/lib/owasp/llm01/scenarios";

export default async function Llm01ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm01DefenseIrView />;
  }

  if (view === "sandbox") {
    return <Llm01SandboxPageView />;
  }

  const scenario = findLlm01Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm01ScenarioView key={scenario.id} scenario={scenario} />;
}
