import { notFound } from "next/navigation";
import { Llm02DefenseIrView } from "@/components/Llm02DefenseIrView";
import { Llm02ScenarioView } from "@/components/Llm02ScenarioView";
import {
  findLlm02Scenario,
  LLM02_SCENARIOS,
} from "@/lib/owasp/llm02/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM02_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm02ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm02DefenseIrView />;
  }

  const scenario = findLlm02Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm02ScenarioView key={scenario.id} scenario={scenario} />;
}
