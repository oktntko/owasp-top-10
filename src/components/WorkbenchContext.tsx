"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { LlmStatus } from "@/lib/llm/client";
import { IS_STATIC_DEMO } from "@/lib/static-mode";
import type { EnterpriseSandboxSnapshot } from "@/lib/sandbox/enterprise-state";

interface WorkbenchContextValue {
  llmStatus: LlmStatus | null;
  loadingStatus: boolean;
  pullingModel: boolean;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
  refreshStatus: () => Promise<void>;
  pullDefaultModel: () => Promise<void>;
  sandbox: EnterpriseSandboxSnapshot | null;
  setSandbox: (snapshot: EnterpriseSandboxSnapshot) => void;
  resetSandbox: () => Promise<void>;
}

const WorkbenchContext = createContext<WorkbenchContextValue | null>(null);

export function WorkbenchProvider({ children }: { children: React.ReactNode }) {
  const [llmStatus, setLlmStatus] = useState<LlmStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [pullingModel, setPullingModel] = useState(false);
  const [selectedModel, setSelectedModel] = useState("");
  const [sandbox, setSandbox] = useState<EnterpriseSandboxSnapshot | null>(null);

  const refreshStatus = useCallback(async () => {
    if (IS_STATIC_DEMO) return;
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

  const refreshSandbox = useCallback(async () => {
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
    if (IS_STATIC_DEMO) return;
    refreshStatus();
    refreshSandbox();
  }, [refreshStatus, refreshSandbox]);

  const pullDefaultModel = useCallback(async () => {
    if (IS_STATIC_DEMO || !llmStatus) return;
    setPullingModel(true);
    try {
      await fetch("/api/llm/pull", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: llmStatus.defaultModel }),
      });
      await refreshStatus();
    } finally {
      setPullingModel(false);
    }
  }, [llmStatus, refreshStatus]);

  const resetSandbox = useCallback(async () => {
    if (IS_STATIC_DEMO) return;
    const res = await fetch("/api/sandbox", { method: "DELETE" });
    if (res.ok) {
      const data = (await res.json()) as { snapshot: EnterpriseSandboxSnapshot };
      setSandbox(data.snapshot);
    }
  }, []);

  return (
    <WorkbenchContext.Provider
      value={{
        llmStatus,
        loadingStatus,
        pullingModel,
        selectedModel,
        setSelectedModel,
        refreshStatus,
        pullDefaultModel,
        sandbox,
        setSandbox,
        resetSandbox,
      }}
    >
      {children}
    </WorkbenchContext.Provider>
  );
}

export function useWorkbench() {
  const ctx = useContext(WorkbenchContext);
  if (!ctx) {
    throw new Error("useWorkbench must be used within WorkbenchProvider");
  }
  return ctx;
}
