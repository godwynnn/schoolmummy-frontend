import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import MediaGrid from "../../../../components/MediaGrid";
import MultiFileUploader from "../../../../components/MultipleFileUploader";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

export default function MediaForm({
  object,
  model,
  setter,
}) {
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  const [files, setFiles] = useState([]);
  /** -----------------------------
   * FORM STATE
   ----------------------------- */
  const [form, setForm] = useState({
    model: model,
    object_id: object.id,
  });
  const [media, setMedia] = useState(object?.media);

  const handleDelete = (mediaId) => {
    submitRequest({
      method: "DELETE",
      url: "/classroom/media/",
      data: {
        media_id: mediaId,
        model: "topics",
        object_id: object.id,
      },
      asJson:false,
      setIsLoading,
      onSuccess: () => {
        setMedia((prev) => prev.filter((m) => m.id !== mediaId));
        toast.success("Image removed");
      },
      onError: (e) => toast.error(e?.message || "Failed to delete image"),
    });
  };

  /** -----------------------------
   * LOAD EXISTING FILE PREVIEW
   ----------------------------- */
  useEffect(() => {
    if (!object?.file) return;

    const url = object.file.startsWith("http")
      ? object.file
      : `${ENDPOINT}${object.file}`;

    setPreviewUrl(url);
    setPreviewName(object.file.split("/").pop());
  }, [object]);

  /** -----------------------------
   * SUBMIT FORM
   ----------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/classroom/media",
      method: "POST",
      data: form,
      asJson: false,
      setIsLoading,
      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          return;
        }

        // Update classroom state
        setModalStatus(false);
        // try {
          
        //   setter(res);
        // } catch (e) {
        //   toast.error(String(e))
        // }

        toast.success(`Files uploaded`);
        // setModalStatus({ isOpen: false });
      },

      onError: (res) => {
        toast.error(res.error || "An error occurred");
      },
    });
  };


  /** -----------------------------
   * UI
   ----------------------------- */

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <MediaGrid media={media} onDelete={handleDelete} />

      <MultiFileUploader
        label="Topic files"
        maxFiles={6}
        maxSizeMB={5}
        files={files}
        setFiles={setFiles}
        onFilesChange={(files) => {
          setForm((prev) => ({ ...prev, media: files }));
        }}
      />

      {/* Submit */}
      <div className="flex justify-center">
        <Button disabled={!form.media?.length || isLoading} text={"Upload files"} />
      </div>
    </form>
  );
}
