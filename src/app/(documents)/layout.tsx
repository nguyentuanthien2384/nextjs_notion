import WorkspaceSetup from "@/components/WorkspaceSetup";
import ModalProvider from "@/components/providers/ModalProvider";
import { EdgeStoreProvider } from "@/lib/edgestore";
import { getWorkspaceUrl, isStorageConfigured } from "@/lib/workspace-config";
import Navigation from "./_components/Navigation";
import SearchCommand from "./_components/SearchCommand";
import WorkspaceAccess from "./_components/WorkspaceAccess";

export default function DocumentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!getWorkspaceUrl()) {
    return <WorkspaceSetup />;
  }

  return (
    <WorkspaceAccess>
      <EdgeStoreProvider enabled={isStorageConfigured()}>
        <div className="flex h-full">
          <Navigation />
          <main className="flex-1 h-full overflow-y-auto">
            <SearchCommand />
            {children}
          </main>
        </div>
        <ModalProvider />
      </EdgeStoreProvider>
    </WorkspaceAccess>
  );
}
