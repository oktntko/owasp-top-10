import { notFound } from "next/navigation";
import { Llm07DefenseIrView } from "@/components/Llm07DefenseIrView";
import { Llm07ScenarioView } from "@/components/Llm07ScenarioView";
import {
  findLlm07Scenario,
  LLM07_SCENARIOS,
} from "@/lib/owasp/llm07/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM07_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm07ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm07DefenseIrView />;
  }

  const scenario = findLlm07Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm07ScenarioView key={scenario.id} scenario={scenario} />;
}
