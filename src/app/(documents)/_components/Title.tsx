import React, { InputEvent } from "react";
import { Doc } from "../../../../convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { debounce } from "@/utils/utils";
type TitleProps = {
  initData: Doc<"documents">;
};
export default function Title({ initData }: TitleProps) {
  const update = useMutation(api.documents.update);

  const handleChange = debounce((e: InputEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const title = target.innerText.trim();
    update({
      id: initData._id,
      title,
    });
  });

  return (
    <div className="flex items-center gap-2">
      {initData.icon && <p>{initData.icon}</p>}
      <div
        contentEditable={true}
        dangerouslySetInnerHTML={{ __html: initData.title }}
        onInput={handleChange}
      />
    </div>
  );
}
