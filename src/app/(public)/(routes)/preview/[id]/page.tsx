import Document from "@/app/(public)/_components/Document";
import { Id } from "../../../../../../convex/_generated/dataModel";
type PreviewPageProps = {
  params: Promise<{ id: Id<"documents"> }>;
};
export default async function PreviewPage({ params }: PreviewPageProps) {
  const { id } = await params;
  return <Document id={id} />;
}
