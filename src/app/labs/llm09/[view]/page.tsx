import { notFound } from "next/navigation";
import { Llm09DefenseIrView } from "@/components/Llm09DefenseIrView";
import { Llm09ScenarioView } from "@/components/Llm09ScenarioView";
import {
  findLlm09Scenario,
  LLM09_SCENARIOS,
} from "@/lib/owasp/llm09/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM09_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm09ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm09DefenseIrView />;
  }

  const scenario = findLlm09Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm09ScenarioView key={scenario.id} scenario={scenario} />;
}
