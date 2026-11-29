import { ChevronDown, LucideIcon, Plus, Trash } from "lucide-react";
import { Id } from "../../../../convex/_generated/dataModel";
import { ChevronRight } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis } from "lucide-react";
import { useUser } from "@clerk/nextjs";
interface ItemProps {
  id?: Id<"documents">;
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  isSearch?: boolean;
  expanded?: boolean;
  onExpand?: () => void;
  level?: number;
}

export default function Item({
  label,
  icon: Icon,
  onClick,
  isSearch,
  id,
  expanded,
  onExpand,
  level = 0,
}: ItemProps) {
  const mutateDocument = useMutation(api.documents.create);
  const ArrowIcon = expanded ? ChevronDown : ChevronRight;
  const router = useRouter();
  const { user } = useUser();
  const archiveDocument = useMutation(api.documents.archive);
  const params = useParams();
  const handleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    onExpand?.();
  };
  const handleCreate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!id) {
      return;
    }
    const promise = mutateDocument({
      title: "Untitled",
      parentDocument: id,
    }).then((documentId) => {
      if (!expanded) {
        onExpand?.();
      }
      router.push(`/documents/${documentId}`);
    });
    toast.promise(promise, {
      loading: "Creating a note...",
      success: "Note created successfully",
      error: "Failed to create note",
    });
  };

  const handleArchive = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!id) {
      return;
    }
    const promise = archiveDocument({ id });
    toast.promise(promise, {
      loading: "Moving note...",
      success: "Note moving to trash successfully",
      error: "Failed to moving note",
    });

    if (params.id === id) {
      router.push(`/documents/${id}`);
    } else {
      router.push("/documents");
    }
  };

  return (
    <div
      onClick={onClick}
      className="group/item flex items-center gap-1 hover:bg-primary/5 py-1 pr-3 font-medium text-muted-foreground text-sm cursor-pointer"
      style={{ paddingLeft: `${level > 0 ? level * 16 + 16 : 16}px` }}
    >
      {id && (
        <div className="hover:bg-[#ccc] rounded-[5px]">
          <ArrowIcon size={16} onClick={handleExpand} />
        </div>
      )}
      <Icon size={18} />
      <span className="truncate">{label}</span>
      {id && (
        <div className="flex items-center hover:bg-neutral-300 opacity-0 group-hover/item:opacity-100 ml-auto rounded-[3px]">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Ellipsis className="cursor-pointer" size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" forceMount>
              <DropdownMenuItem className="p-3 text-xs" onClick={handleArchive}>
                <Trash size={14} />
                Delete
              </DropdownMenuItem>
              <p className="px-2 py-2 border-t text-gray-600 text-xs">
                Last edited by: {user?.fullName}
              </p>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
      {id && (
        <div className="hover:bg-[#ccc] rounded-[5px]">
          <Plus size={16} onClick={handleCreate} />
        </div>
      )}
      {isSearch && (
        <kbd className="inline-flex items-center gap-1 bg-secondary ml-auto px-[5px] py-[1px] border-1 rounded-[5px] text-xs">
          <span>⌘</span>
          <span>K</span>
        </kbd>
      )}
    </div>
  );
}

Item.Skeleton = function SkeletonLoading() {
  return (
    <div className="flex gap-1 px-3">
      <Skeleton className="bg-gray-200 rounded-[5px] w-[10px] h-[15px]" />
      <Skeleton className="bg-gray-200 rounded-[5px] w-[30%] h-[15px]" />
    </div>
  );
};
