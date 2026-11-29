import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Doc } from "../../../../convex/_generated/dataModel";
import { useOrigin } from "@/app/hooks/useOrigin";
import { Check, Copy, Globe } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";
type PublishProps = {
  initData: Doc<"documents">;
};
export default function Publish({ initData }: PublishProps) {
  const origin = useOrigin();
  const update = useMutation(api.documents.update);

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const url = `${origin}/preview/${initData._id}`;

  const onPublish = () => {
    setIsSubmitting(true);
    const promise = update({
      id: initData._id,
      isPublished: true,
    }).finally(() => {
      setIsSubmitting(false);
    });

    toast.promise(promise, {
      loading: "Publishing...",
      success: "Note published",
      error: "Failed to publish note",
    });
  };

  const onUnpublish = () => {
    setIsSubmitting(true);
    const promise = update({
      id: initData._id,
      isPublished: false,
    }).finally(() => {
      setIsSubmitting(false);
    });

    toast.promise(promise, {
      loading: "Unpublishing...",
      success: "Note unpublished",
      error: "Failed to unpublish note",
    });
  };

  const onCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={"ghost"}>
          Publish
          {initData.isPublished && (
            <Globe className="ml-2 w-4 h-4 text-sky-500" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72" align="end" alignOffset={8} forceMount>
        {initData.isPublished ? (
          <div className="space-y-4">
            <div className="flex items-center gap-x-2">
              <Globe className="w-4 h-4 text-sky-500 animate-pulse" />
              <p>This note is live on web.</p>
            </div>
            <div className="flex items-center">
              <input
                className="flex-1 bg-muted px-2 border rounded-l-md h-8 text-xs truncate"
                value={url}
                disabled
              />
              <Button
                className="rounded-l-none h-8"
                disabled={copied}
                onClick={onCopy}
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
            <Button
              disabled={isSubmitting}
              onClick={onUnpublish}
              className="w-full text-xs"
              size={"sm"}
            >
              Unpublish
            </Button>
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center">
            <Globe className="mb-2 w-8 h-8 text-muted-foreground" />
            <p className="mb-2 font-medium text-sm">Publish this note</p>
            <span className="mb-4 text-muted-foreground text-xs">
              Share your work with others.
            </span>
            <Button
              className="w-full text-xs"
              size={"sm"}
              onClick={onPublish}
              disabled={isSubmitting}
            >
              Publish
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
