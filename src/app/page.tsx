"use client";

import { useCallback, useEffect, useState } from "react";
import { Llm01Workbench } from "@/components/Llm01Workbench";
import { LlmStatusBar } from "@/components/LlmStatusBar";
import { OwaspSidebar } from "@/components/OwaspSidebar";
import { PlannedLabView } from "@/components/PlannedLabView";
import type { LlmStatus } from "@/lib/llm/client";
import { OWASP_LLM_TOP_10_2025 } from "@/lib/owasp/registry";
import type { OwaspId } from "@/lib/owasp/types";
import type { EnterpriseSandboxSnapshot } from "@/lib/sandbox/enterprise-state";

export default function HomePage() {
  const [selectedLabId, setSelectedLabId] = useState<OwaspId>("LLM01:2025");
  const [llmStatus, setLlmStatus] = useState<LlmStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [pullingModel, setPullingModel] = useState(false);
  const [selectedModel, setSelectedModel] = useState("");
  const [sandbox, setSandbox] = useState<EnterpriseSandboxSnapshot | null>(null);

  const fetchStatus = useCallback(async () => {
    setLoadingStatus(true);
    try {
      const res = await fetch("/api/llm/status", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as LlmStatus;
        setLlmStatus(data);
        setSelectedModel((prev) => {
          if (prev && data.installedModels.includes(prev)) return prev;
          if (data.defaultModelReady) return data.defaultModel;
          if (data.installedModels.length > 0) return data.installedModels[0];
          return data.defaultModel;
        });
      }
    } catch {
      // ignore network error; status bar will show disconnected
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  const fetchSandbox = useCallback(async () => {
    try {
      const res = await fetch("/api/sandbox", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as EnterpriseSandboxSnapshot;
        setSandbox(data);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    fetchSandbox();
  }, [fetchStatus, fetchSandbox]);

  async function handlePullDefaultModel() {
    if (!llmStatus) return;
    setPullingModel(true);
    try {
      await fetch("/api/llm/pull", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: llmStatus.defaultModel }),
      });
      await fetchStatus();
    } finally {
      setPullingModel(false);
    }
  }

  async function handleResetSandbox() {
    const res = await fetch("/api/sandbox", { method: "DELETE" });
    if (res.ok) {
      const data = (await res.json()) as { snapshot: EnterpriseSandboxSnapshot };
      setSandbox(data.snapshot);
    }
  }

  const activeCategory =
    OWASP_LLM_TOP_10_2025.find((c) => c.id === selectedLabId) ??
    OWASP_LLM_TOP_10_2025[0];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#090d16]">
      <OwaspSidebar
        selectedId={selectedLabId}
        onSelect={setSelectedLabId}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <LlmStatusBar
          status={llmStatus}
          loadingStatus={loadingStatus}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          onRefreshStatus={fetchStatus}
          onPullDefaultModel={handlePullDefaultModel}
          pullingModel={pullingModel}
          onResetSandbox={handleResetSandbox}
          sandboxCounts={{
            emails: sandbox?.sentEmails.length ?? 0,
            webhooks: sandbox?.attackerWebhooks.length ?? 0,
            alerts: sandbox?.securityAlerts.length ?? 0,
          }}
        />

        <main className="flex-1 p-5 overflow-y-auto">
          {selectedLabId === "LLM01:2025" ? (
            <Llm01Workbench
              selectedModel={selectedModel}
              sandbox={sandbox}
              onSandboxUpdate={setSandbox}
            />
          ) : (
            <PlannedLabView
              category={activeCategory}
              onJumpToLlm01={() => setSelectedLabId("LLM01:2025")}
            />
          )}
        </main>
      </div>
    </div>
  );
}
