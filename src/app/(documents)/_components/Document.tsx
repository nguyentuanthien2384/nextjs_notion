"use client";

import { useMutation, useQuery } from "convex/react";
import { Id } from "../../../../convex/_generated/dataModel";
import { api } from "../../../../convex/_generated/api";
import ToolBar from "./ToolBar";
import Cover from "./Cover";
import dynamic from "next/dynamic";
import { useMemo } from "react";
type DocumentProps = {
  id: Id<"documents">;
};
export default function Document({ id }: DocumentProps) {
  const Editor = useMemo(() => dynamic(() => import(`./Editor`)), []);
  const document = useQuery(api.documents.getById, {
    id,
  });

  const update = useMutation(api.documents.update);
  const onChange = (data: string) => {
    update({
      id,
      content: data,
    });
  };

  if (!document) {
    return null;
  }

  return (
    <div>
      <Cover url={document.coverImage} />
      <div className="mx-auto px-15 xl:px-0 md:max-w-3xl lg:max-w-4xl">
        <ToolBar initData={document} />
      </div>
      <div className="mx-auto mt-5 px-3 pb-40 md:max-w-3xl lg:max-w-5xl">
        <Editor initContent={document.content} onChange={onChange} />
      </div>
    </div>
  );
}
