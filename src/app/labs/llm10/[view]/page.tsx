import { notFound } from "next/navigation";
import { Llm10DefenseIrView } from "@/components/Llm10DefenseIrView";
import { Llm10ScenarioView } from "@/components/Llm10ScenarioView";
import {
  findLlm10Scenario,
  LLM10_SCENARIOS,
} from "@/lib/owasp/llm10/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM10_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm10ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm10DefenseIrView />;
  }

  const scenario = findLlm10Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm10ScenarioView key={scenario.id} scenario={scenario} />;
}
