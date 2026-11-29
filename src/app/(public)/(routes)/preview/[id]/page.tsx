import Document from "@/app/(public)/_components/Document";
import WorkspaceSetup from "@/components/WorkspaceSetup";
import { getWorkspaceUrl } from "@/lib/workspace-config";
import { Id } from "../../../../../../convex/_generated/dataModel";
type PreviewPageProps = {
  params: Promise<{ id: Id<"documents"> }>;
};
export default async function PreviewPage({ params }: PreviewPageProps) {
  if (!getWorkspaceUrl()) {
    return <WorkspaceSetup />;
  }

  const { id } = await params;
  return <Document id={id} />;
}
