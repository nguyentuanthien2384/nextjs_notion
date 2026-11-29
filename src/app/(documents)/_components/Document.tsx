"use client";

import { useMutation, useQuery } from "convex/react";
import { Id } from "../../../../convex/_generated/dataModel";
import { api } from "../../../../convex/_generated/api";
import ToolBar from "./ToolBar";
import Cover from "./Cover";
import dynamic from "next/dynamic";
import { toast } from "sonner";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

type DocumentProps = {
  id: Id<"documents">;
};

export default function Document({ id }: DocumentProps) {
  const document = useQuery(api.documents.getById, {
    id,
  });

  const update = useMutation(api.documents.update);
  const onChange = (data: string) => {
    void update({
      id,
      content: data,
    }).catch(() => {
      toast.error("Failed to save the page content.");
    });
  };

  if (document === undefined) {
    return <p className="p-6" role="status">Loading page…</p>;
  }

  if (document === null) {
    return <p className="p-6">This page is unavailable.</p>;
  }

  return (
    <div>
      <Cover url={document.coverImage} />
      <div className="mx-auto px-15 xl:px-0 md:max-w-3xl lg:max-w-4xl">
        <ToolBar initData={document} />
      </div>
      <div className="mx-auto mt-5 px-3 pb-40 md:max-w-3xl lg:max-w-5xl">
        <Editor key={id} initContent={document.content} onChange={onChange} />
      </div>
    </div>
  );
}
