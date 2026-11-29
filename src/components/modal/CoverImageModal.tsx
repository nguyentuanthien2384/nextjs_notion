import { useCoverImage } from "@/app/hooks/useCoverImage";
import { Dialog, DialogContent, DialogHeader } from "../ui/dialog";
import { UploaderProvider, UploadFn } from "../upload/uploader-provider";
import { SingleImageDropzone } from "../upload/single-image";
import { useEdgeStore } from "@/lib/edgestore";
import React from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useParams } from "next/navigation";
import { Id } from "../../../convex/_generated/dataModel";

export default function CoverImageModal() {
  const coverImage = useCoverImage();
  const { edgestore } = useEdgeStore();
  const update = useMutation(api.documents.update);
  const params = useParams();
  const uploadFn: UploadFn = React.useCallback(
    async ({ file, onProgressChange, signal }) => {
      const res = await edgestore.publicFiles.upload({
        file,
        signal,
        onProgressChange,
        options: {
          replaceTargetUrl: coverImage.url,
        },
      });
      // you can run some server action or api here
      // to add the necessary data to your database
      const url = res.url;
      await update({
        id: params.id as Id<"documents">,
        coverImage: url,
      });
      coverImage.onClose();
      return res;
    },
    [edgestore, coverImage, params.id, update],
  );
  return (
    <Dialog open={coverImage.isOpen} onOpenChange={coverImage.onClose}>
      <DialogContent>
        <DialogHeader>
          <h2 className="font-semibold text-lg text-center">Cover Image</h2>
        </DialogHeader>
        <UploaderProvider uploadFn={uploadFn} autoUpload>
          <SingleImageDropzone
            dropzoneOptions={{
              maxSize: 1024 * 1024 * 1, // 1 MB
            }}
          />
        </UploaderProvider>
      </DialogContent>
    </Dialog>
  );
}
