import { WorkbenchShell } from "@/components/WorkbenchShell";

export default function LabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WorkbenchShell>{children}</WorkbenchShell>;
}
