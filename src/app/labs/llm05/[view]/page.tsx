import { notFound } from "next/navigation";
import { Llm05DefenseIrView } from "@/components/Llm05DefenseIrView";
import { Llm05ScenarioView } from "@/components/Llm05ScenarioView";
import {
  findLlm05Scenario,
  LLM05_SCENARIOS,
} from "@/lib/owasp/llm05/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM05_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm05ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm05DefenseIrView />;
  }

  const scenario = findLlm05Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm05ScenarioView key={scenario.id} scenario={scenario} />;
}
