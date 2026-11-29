import Document from "@/app/(documents)/_components/Document";
import { Id } from "../../../../../../convex/_generated/dataModel";

type DocumentPageProps = {
  params: Promise<{ id: Id<"documents"> }>;
};
export default async function DocumentPage({ params }: DocumentPageProps) {
  const { id } = await params;
  return <Document id={id} />;
}
