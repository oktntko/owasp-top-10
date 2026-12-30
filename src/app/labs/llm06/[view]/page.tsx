import { notFound } from "next/navigation";
import { Llm06DefenseIrView } from "@/components/Llm06DefenseIrView";
import { Llm06ScenarioView } from "@/components/Llm06ScenarioView";
import {
  findLlm06Scenario,
  LLM06_SCENARIOS,
} from "@/lib/owasp/llm06/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM06_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm06ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm06DefenseIrView />;
  }

  const scenario = findLlm06Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm06ScenarioView key={scenario.id} scenario={scenario} />;
}
