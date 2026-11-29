import { useMutation, useQuery } from "convex/react";
import { Undo, Trash, Search } from "lucide-react";
import { api } from "../../../../convex/_generated/api";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Id } from "../../../../convex/_generated/dataModel";
import { toast } from "sonner";
import ConfirmModal from "@/components/modal/ConfirmModal";
import { Input } from "@/components/ui/input";
import { ChangeEvent, useState } from "react";
import { useParams, useRouter } from "next/navigation";
export default function Trashbox() {
  const documents = useQuery(api.documents.getTrash);
  const restore = useMutation(api.documents.restore);
  const remove = useMutation(api.documents.remove);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const params = useParams();
  const documentsFilters = documents?.filter((document) =>
    document.title.toLowerCase().includes(search.toLowerCase()),
  );
  const handleRestore = (id: Id<"documents">) => {
    const promise = restore({ id });
    toast.promise(promise, {
      loading: "Restoring note...",
      success: "Note restored successfully",
      error: "Failed to restore note",
    });
  };
  const handleRemove = (id: Id<"documents">) => {
    const promise = remove({ id });
    toast.promise(promise, {
      loading: "Removing note...",
      success: "Note removed successfully",
      error: "Failed to remove note",
    });
    if (id === params.id) {
      router.push("/documents");
    }
  };
  if (!documents) {
    return (
      <div className="flex justify-center items-center p-4 h-full">
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <div className="text-sm">
      <div className="flex items-center gap-1 p-2">
        <Search size={18} />
        <Input
          placeholder="Filter by page title"
          className="bg-secondary px-2 focus-visible:border-input outline-0 focus-visible:ring-transparent h-7"
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
        />
      </div>
      <div className="mt-2 px-1 pb-1">
        <p className="hidden last:block pb-2 text-muted-foreground text-xs text-center">
          No documents found.
        </p>
        {documentsFilters?.map((document) => (
          <div
            key={document._id}
            className="flex justify-between items-center hover:bg-primary/5 rounded-sm w-full text-primary text-sm cursor-pointer"
          >
            <span
              className="pl-2 truncate"
              onClick={() => router.push(`/documents/${document._id}`)}
            >
              {document.title}
            </span>
            <div className="flex items-center">
              <div
                onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                  e.stopPropagation();
                  handleRestore(document._id);
                }}
                className="hover:bg-neutral-200 dark:hover:bg-neutral-600 p-2 rounded-sm cursor-pointer"
              >
                <Undo className="w-4 h-4 text-muted-foreground" />
              </div>
              <ConfirmModal onConfirm={() => handleRemove(document._id)}>
                <div className="hover:bg-neutral-200 p-2 rounded-sm cursor-pointer">
                  <Trash className="w-4 h-4 text-muted-foreground" />
                </div>
              </ConfirmModal>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
