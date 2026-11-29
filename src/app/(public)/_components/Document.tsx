"use client";

import dynamic from "next/dynamic";
import { Id } from "../../../../convex/_generated/dataModel";
import Cover from "@/app/(documents)/_components/Cover";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import ToolBar from "@/app/(documents)/_components/ToolBar";

const Editor = dynamic(() => import("@/app/(documents)/_components/Editor"), {
  ssr: false,
});

type DocumentProps = {
  id: Id<"documents">;
};

export default function Document({ id }: DocumentProps) {
  const document = useQuery(api.documents.getPublishedById, {
    id,
  });

  if (document === undefined) {
    return <p className="p-6" role="status">Loading page…</p>;
  }

  if (document === null) {
    return <p className="p-6">This published page is unavailable.</p>;
  }

  return (
    <div>
      <Cover url={document.coverImage} preview={true} />
      <div className="mx-auto px-15 xl:px-0 md:max-w-3xl lg:max-w-4xl">
        <ToolBar initData={document} preview={true} />
      </div>
      <div className="mx-auto mt-5 px-3 pb-40 md:max-w-3xl lg:max-w-5xl">
        <Editor key={id} initContent={document.content} editable={false} />
      </div>
    </div>
  );
}
