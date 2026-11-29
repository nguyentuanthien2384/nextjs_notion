import { useCoverImage } from "@/app/hooks/useCoverImage";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMutation } from "convex/react";
import { ImageIcon, X } from "lucide-react";
import Image from "next/image";
import { api } from "../../../../convex/_generated/api";
import { useParams } from "next/navigation";
import { Id } from "../../../../convex/_generated/dataModel";
import { useEdgeStore } from "@/lib/edgestore";
import { toast } from "sonner";

type CoverProps = {
  url?: string;
  preview?: boolean;
};
export default function Cover({ url, preview }: CoverProps) {
  const coverImage = useCoverImage();
  const params = useParams();
  const removeCover = useMutation(api.documents.removeCoverImage);
  const edgestore = useEdgeStore();
  const onRemove = async () => {
    if (!edgestore || !url) {
      return;
    }

    try {
      await edgestore.publicFiles.delete({ url });
      await removeCover({ id: params.id as Id<"documents"> });
    } catch {
      toast.error("Could not remove the cover image");
    }
  };
  return (
    <div
      className={cn(
        "group relative w-full h-[35vh]",
        !preview && "mt-[55px]",
        !url && "h-[12vh]",
        url && "bg-muted",
      )}
    >
      {url && <Image src={url} fill sizes="100vw" alt="Cover" className="object-cover" />}
      {url && !preview && edgestore && (
        <div className="right-5 bottom-5 absolute flex items-center gap-x-2 opacity-0 group-hover:opacity-100">
          <Button
            className="text-muted-foreground text-xs"
            variant={"outline"}
            size={"sm"}
            onClick={() => coverImage.onReplace(url)}
          >
            <ImageIcon className="mr-2 w-4 h-4" />
            Change Cover
          </Button>
          <Button
            className="text-muted-foreground text-xs"
            variant={"outline"}
            size={"sm"}
            onClick={onRemove}
          >
            <X className="mr-2 w-4 h-4" />
            Remove
          </Button>
        </div>
      )}
    </div>
  );
}
