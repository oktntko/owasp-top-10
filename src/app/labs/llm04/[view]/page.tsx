import { notFound } from "next/navigation";
import { Llm04DefenseIrView } from "@/components/Llm04DefenseIrView";
import { Llm04ScenarioView } from "@/components/Llm04ScenarioView";
import {
  findLlm04Scenario,
  LLM04_SCENARIOS,
} from "@/lib/owasp/llm04/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM04_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm04ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm04DefenseIrView />;
  }

  const scenario = findLlm04Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm04ScenarioView key={scenario.id} scenario={scenario} />;
}
