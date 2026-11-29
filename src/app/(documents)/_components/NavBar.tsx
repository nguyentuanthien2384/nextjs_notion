import { useQuery } from "convex/react";
import { AlignJustify } from "lucide-react";
import { useParams } from "next/navigation";
import { api } from "../../../../convex/_generated/api";
import Title from "./Title";
import Banner from "./Banner";
import Menu from "./Menu";
import Publish from "./Publish";
type NavBarProps = {
  isCollapsed: boolean;
  onResetWidth: () => void;
};
export default function NavBar({ isCollapsed, onResetWidth }: NavBarProps) {
  const { id } = useParams<{ id: string }>();
  const document = useQuery(api.documents.getById, { id });

  return (
    <>
      <div className="flex items-center gap-3 p-3">
        {isCollapsed && (
          <div className="cursor-pointer" onClick={onResetWidth}>
            <AlignJustify />
          </div>
        )}

        {document && (
          <>
            <Title initData={document} />
            <div className="flex gap-3 ml-auto">
              <Publish initData={document} />
              <Menu documentId={document._id} />
            </div>
          </>
        )}
      </div>
      {document?.isArchived && <Banner documentId={document._id} />}
    </>
  );
}
