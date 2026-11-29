import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";
import { useEdgeStore } from "@/lib/edgestore";
import { useTheme } from "next-themes";
type EditorProps = {
  onChange: (value: string) => void;
  initContent?: string;
  editable?: boolean;
};
export default function Editor({
  onChange,
  initContent,
  editable,
}: EditorProps) {
  const { edgestore } = useEdgeStore();
  const handleUpload = async (file: File) => {
    const res = await edgestore.publicFiles.upload({
      file,
    });
    return res.url;
  };
  const editor = useCreateBlockNote({
    initialContent: initContent ? JSON.parse(initContent) : null,
    uploadFile: handleUpload,
  });
  const { resolvedTheme } = useTheme();
  return (
    <BlockNoteView
      editor={editor}
      theme={resolvedTheme as "light" | "dark"}
      editable={editable}
      onChange={(editor) => onChange(JSON.stringify(editor.document))}
    />
  );
}
