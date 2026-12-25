"use client";

import { LabPageHeader } from "./LabPageHeader";
import { SandboxMonitorPanel } from "./SandboxMonitorPanel";
import { useWorkbench } from "./WorkbenchContext";

export function Llm01SandboxPageView() {
  const { sandbox } = useWorkbench();

  return (
    <div className="w-full space-y-5">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel="サンドボックス監視ログ"
        title="企業サンドボックス & Mock攻撃者サーバ 監視ログ"
      />
      <SandboxMonitorPanel sandbox={sandbox} />
    </div>
  );
}
