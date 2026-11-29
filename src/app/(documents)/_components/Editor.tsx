import { BlockNoteEditor, type PartialBlock } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";
import { useEdgeStore } from "@/lib/edgestore";
import { useTheme } from "next-themes";
import { useState } from "react";

type EditorProps = {
  onChange?: (value: string) => void;
  initContent?: string;
  editable?: boolean;
};

export default function Editor({
  onChange,
  initContent,
  editable = true,
}: EditorProps) {
  const edgestore = useEdgeStore();
  const { resolvedTheme } = useTheme();
  const [editor] = useState(() => {
    try {
      let initialContent: PartialBlock[] | undefined;
      if (initContent) {
        const blocks: unknown = JSON.parse(initContent);
        if (
          !Array.isArray(blocks) ||
          blocks.length === 0 ||
          blocks.some(
            (block: unknown) =>
              !block ||
              typeof block !== "object" ||
              !("type" in block) ||
              typeof block.type !== "string",
          )
        ) {
          return null;
        }
        initialContent = blocks;
      }

      return BlockNoteEditor.create({
        initialContent,
        uploadFile:
          editable && edgestore
            ? async (file) => (await edgestore.publicFiles.upload({ file })).url
            : undefined,
      });
    } catch {
      return null;
    }
  });

  if (!editor) {
    return <p role="alert">This page’s saved content could not be loaded.</p>;
  }

  return (
    <BlockNoteView
      editor={editor}
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      editable={editable}
      onChange={
        editable && onChange
          ? (editor) => onChange(JSON.stringify(editor.document))
          : undefined
      }
    />
  );
}
