import { Button } from "@/components/ui/button";
import { Doc } from "../../../../convex/_generated/dataModel";
import IconPicker from "./IconPicker";
import { ImageIcon, Smile, X } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { debounce } from "@/utils/utils";
import { InputEvent } from "react";
import { useCoverImage } from "@/app/hooks/useCoverImage";

type ToolBarProps = {
  initData: Doc<"documents">;
  preview?: boolean;
};
export default function ToolBar({ initData, preview }: ToolBarProps) {
  const update = useMutation(api.documents.update);
  const removeIcon = useMutation(api.documents.removeIcon);
  const coverImage = useCoverImage();
  const handleChange = debounce((e: InputEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const title = target.innerText.trim();
    update({
      id: initData._id,
      title,
    });
  });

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
        {!initData.coverImage && !preview && (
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
      <div
        contentEditable={!preview}
        className="outline-none font-bold text-[#3F3F3F] dark:text-[#cfcfcf] text-5xl break-words"
        dangerouslySetInnerHTML={{ __html: initData.title }}
        onInput={handleChange}
      />
    </div>
  );
}
