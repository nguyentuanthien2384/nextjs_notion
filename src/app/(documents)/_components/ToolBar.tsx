import { Button } from "@/components/ui/button";
import { Doc } from "../../../../convex/_generated/dataModel";
import IconPicker from "./IconPicker";
import { ImageIcon, Smile, X } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCoverImage } from "@/app/hooks/useCoverImage";
import { useEdgeStore } from "@/lib/edgestore";
import { TitleInput } from "./Title";

type ToolBarProps = {
  initData: Doc<"documents">;
  preview?: boolean;
};

const titleClassName =
  "font-bold text-[#3F3F3F] dark:text-[#cfcfcf] text-5xl whitespace-pre-wrap break-words";

export default function ToolBar({ initData, preview }: ToolBarProps) {
  const update = useMutation(api.documents.update);
  const removeIcon = useMutation(api.documents.removeIcon);
  const coverImage = useCoverImage();
  const edgestore = useEdgeStore();

  const handleIconSelect = (icon: string) => {
    update({
      id: initData._id,
      icon,
    });
  };

  const handleRemoveIcon = () => {
    removeIcon({
      id: initData._id,
    });
  };

  return (
    <div className="group relative">
      {initData.icon && !preview && (
        <div className="group/icon flex items-center gap-x-2 pt-6">
          <IconPicker onChange={handleIconSelect} asChild>
            <p className="hover:opacity-75 text-6xl transition">
              {initData.icon}
            </p>
          </IconPicker>
          <Button
            onClick={handleRemoveIcon}
            className="opacity-100 group-hover/icon:opacity-100 rounded-full text-cs text-muted-foreground transition"
            variant={"outline"}
            size={"icon"}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
      {initData.icon && preview && (
        <p className="pt-6 text-6xl">{initData.icon}</p>
      )}
      <div className="flex items-center gap-x-1 opacity-0 group-hover:opacity-100 py-4">
        {!initData.icon && !preview && (
          <IconPicker onChange={handleIconSelect} asChild>
            <Button
              className="text-muted-foreground text-xs"
              variant={"outline"}
              size={"sm"}
            >
              <Smile className="mr-2 w-4 h-4" />
              Add icon
            </Button>
          </IconPicker>
        )}
        {!initData.coverImage && !preview && edgestore && (
          <Button
            className="text-muted-foreground text-xs"
            variant={"outline"}
            size={"sm"}
            onClick={coverImage.onOpen}
          >
            <ImageIcon className="mr-2 w-4 h-4" />
            Add cover
          </Button>
        )}
      </div>
      {preview ? (
        <h1 className={titleClassName}>{initData.title}</h1>
      ) : (
        <TitleInput
          key={initData._id}
          initData={initData}
          className={`block w-full ${titleClassName}`}
        />
      )}
    </div>
  );
}
