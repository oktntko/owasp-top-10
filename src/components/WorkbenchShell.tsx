"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LlmStatusBar } from "./LlmStatusBar";
import { OwaspSidebar } from "./OwaspSidebar";
import { useWorkbench, WorkbenchProvider } from "./WorkbenchContext";

function WorkbenchFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mainRef = useRef<HTMLElement>(null);
  const {
    llmStatus,
    loadingStatus,
    selectedModel,
    setSelectedModel,
    refreshStatus,
    pullDefaultModel,
    pullingModel,
    resetSandbox,
    sandbox,
  } = useWorkbench();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col lg:flex-row bg-zinc-950 text-zinc-200">
      <OwaspSidebar />
      <div className="flex-1 flex flex-col min-w-0 lg:h-dvh">
        <LlmStatusBar
          status={llmStatus}
          loadingStatus={loadingStatus}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          onRefreshStatus={refreshStatus}
          onPullDefaultModel={pullDefaultModel}
          pullingModel={pullingModel}
          onResetSandbox={resetSandbox}
          sandboxCounts={{
            emails: sandbox?.sentEmails.length ?? 0,
            webhooks: sandbox?.attackerWebhooks.length ?? 0,
            alerts: sandbox?.securityAlerts.length ?? 0,
          }}
        />
        <main
          ref={mainRef}
          className="flex-1 min-h-0 px-6 py-8 lg:px-10 lg:py-10 overflow-y-auto"
        >
          <div className="container mx-auto max-w-4xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function WorkbenchShell({ children }: { children: React.ReactNode }) {
  return (
    <WorkbenchProvider>
      <WorkbenchFrame>{children}</WorkbenchFrame>
    </WorkbenchProvider>
  );
}
