import { notFound } from "next/navigation";
import { Llm03DefenseIrView } from "@/components/Llm03DefenseIrView";
import { Llm03ScenarioView } from "@/components/Llm03ScenarioView";
import {
  findLlm03Scenario,
  LLM03_SCENARIOS,
} from "@/lib/owasp/llm03/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM03_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm03ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm03DefenseIrView />;
  }

  const scenario = findLlm03Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm03ScenarioView key={scenario.id} scenario={scenario} />;
}
