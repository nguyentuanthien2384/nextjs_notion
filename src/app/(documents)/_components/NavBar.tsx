import { useQuery } from "convex/react";
import { AlignJustify } from "lucide-react";
import { useParams } from "next/navigation";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import Title from "./Title";
import { useEffect, useState } from "react";
import Banner from "./Banner";
import Menu from "./Menu";
import { Button } from "@/components/ui/button";
import Publish from "./Publish";
type NavBarProps = {
  isCollapsed: boolean;
  onResetWidth: () => void;
};
export default function NavBar({ isCollapsed, onResetWidth }: NavBarProps) {
  const [isMounted, setIsMounted] = useState(false);
  const params = useParams();
  const document = useQuery(api.documents.getById, {
    id: params.id as Id<"documents">,
  });
  useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) {
    return;
  }
  if (!document) {
    return <p className="p-3">Loading...</p>;
  }

  return (
    <>
      <div className="flex items-center gap-3 p-3">
        {isCollapsed && (
          <div className="cursor-pointer" onClick={onResetWidth}>
            <AlignJustify />
          </div>
        )}

        <Title initData={document} />
        <div className="flex gap-3 ml-auto">
          <Publish initData={document} />
          <Menu documentId={document._id} />
        </div>
      </div>
      {document.isArchived && <Banner documentId={document._id} />}
    </>
  );
}
