import { notFound } from "next/navigation";
import { Llm08DefenseIrView } from "@/components/Llm08DefenseIrView";
import { Llm08ScenarioView } from "@/components/Llm08ScenarioView";
import {
  findLlm08Scenario,
  LLM08_SCENARIOS,
} from "@/lib/owasp/llm08/scenarios";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { view: "defense-ir" },
    ...LLM08_SCENARIOS.map((s) => ({ view: s.id })),
  ];
}

export default async function Llm08ViewPage({
  params,
}: {
  params: Promise<{ view: string }>;
}) {
  const { view } = await params;

  if (view === "defense-ir") {
    return <Llm08DefenseIrView />;
  }

  const scenario = findLlm08Scenario(view);
  if (!scenario) {
    notFound();
  }

  return <Llm08ScenarioView key={scenario.id} scenario={scenario} />;
}
