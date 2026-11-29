import { useMemo, useState } from "react";
import { Doc } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { debounce } from "@/utils/utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type TitleProps = {
  initData: Doc<"documents">;
};

export function TitleInput({
  initData: { _id, title },
  className,
}: TitleProps & { className?: string }) {
  const update = useMutation(api.documents.update);
  const [draft, setDraft] = useState<string | null>(null);
  const saveTitle = useMemo(
    () =>
      debounce((value: string) => {
        void update({ id: _id, title: value.trim() })
          .then(() => setDraft((current) => (current === value ? null : current)))
          .catch(() => toast.error("Failed to save the page title."));
      }),
    [_id, update],
  );

  return (
    <textarea
      aria-label="Page title"
      rows={1}
      className={cn(
        "field-sizing-content min-w-[2ch] resize-none bg-transparent outline-none",
        className,
      )}
      value={draft ?? title}
      onChange={(event) => {
        const value = event.currentTarget.value;
        setDraft(value);
        saveTitle(value);
      }}
    />
  );
}

export default function Title({ initData }: TitleProps) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {initData.icon && <p>{initData.icon}</p>}
      <TitleInput
        key={initData._id}
        initData={initData}
        className="max-w-full"
      />
    </div>
  );
}
