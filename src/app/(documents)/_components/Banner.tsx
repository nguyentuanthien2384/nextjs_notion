import { Button } from "@/components/ui/button";
import { Id } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/modal/ConfirmModal";

type BannerProps = {
  documentId: Id<"documents">;
};
export default function Banner({ documentId }: BannerProps) {
  const restore = useMutation(api.documents.restore);
  const remove = useMutation(api.documents.remove);
  const router = useRouter();

  const onRemove = () => {
    const promise = remove({ id: documentId });
    toast.promise(promise, {
      loading: "Deleting note...",
      success: "Note deleted!",
      error: "Failed when delete note",
    });
    router.push("/documents");
  };

  const onRestore = () => {
    const promise = restore({ id: documentId });
    toast.promise(promise, {
      loading: "Restoring note...",
      success: "Note restored!",
      error: "Failed when restore note",
    });
  };

  return (
    <div className="flex justify-center items-center gap-x-2 bg-rose-500 p-2 w-full text-white text-sm text-center">
      <p>This page is in the Trash.</p>
      <Button
        size={"sm"}
        variant={"outline"}
        className="bg-transparent hover:bg-primary/5 border-white !text-white cursor-pointer"
        onClick={onRestore}
      >
        Restore page
      </Button>
      <ConfirmModal onConfirm={onRemove}>
        <Button
          size={"sm"}
          variant={"outline"}
          className="bg-transparent hover:bg-primary/5 border-white !text-white cursor-pointer"
        >
          Delete forever
        </Button>
      </ConfirmModal>
    </div>
  );
}
