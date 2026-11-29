import WorkspaceSetup from "@/components/WorkspaceSetup";
import { getWorkspaceUrl } from "@/lib/workspace-config";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!getWorkspaceUrl()) {
    return <WorkspaceSetup />;
  }

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4 pb-12 pt-32 sm:pt-24">
      {children}
    </main>
  );
}
