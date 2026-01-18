import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLoadingContext } from "../contexts/LoadingContext";
import { submitRequest } from "../utils/submitRequest";

import Button from "./Button";
import InputFileUpload from "./InputFileUpload";
import MediaGrid from "./MediaGrid";
import MultiFileUploader from "./MultipleFileUploader";

export default function MediaForm({
  object,
  model,
  label,
  field, // e.g., "gallery", "facilities", "logo"
  setter, // optional callback after upload
  multiple = true, // new prop
}) {
  const { isLoading, setIsLoading } = useLoadingContext();

  const [files, setFiles] = useState([]);
  const [media, setMedia] = useState([]);

  /* ---------------- Load existing media ---------------- */

  /* ---------------- Load existing media ---------------- */
  useEffect(() => {
    if (!object || !field) return;

    const value = object[field];

    if (!value) {
      setMedia([]);
    } else if (Array.isArray(value)) {
      setMedia(value);
    } else {
      setMedia([value]); // normalize single → array for UI
    }
  }, [object, field]);

  /* ---------------- Delete media ---------------- */
  const handleDelete = (mediaId) => {
    submitRequest({
      method: "DELETE",
      url: "/base/media",
      asJson: false,
      setIsLoading,
      data: {
        model,
        object_id: object.id,
        field,
        media_id: mediaId,
      },
      onSuccess: () => {
        setMedia((prev) => prev.filter((m) => m.id !== mediaId));
        toast.success("Media removed");
      },
      onError: (e) => toast.error(e?.message || "Failed to delete media"),
    });
  };

  /* ---------------- Upload media ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!files.length) {
      toast.error("Please select files to upload");
      return;
    }

    submitRequest({
      method: "POST",
      url: "/base/media",
      data: {
        model,
        object_id: object.id,
        field,
        [field]: multiple ? files : files[0],
      },
      setIsLoading,
      asJson: false,
      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.message || "Upload failed");
          return;
        }

        multiple ? setMedia((prev) => [...prev, ...res.data]): setMedia((prev) =>res.data)
        setFiles([]);

        if (setter) setter();

        toast.success("Files uploaded successfully");
      },
      onError: () => toast.error("Media upload failed"),
    });
  };

  /* ---------------- UI ---------------- */
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <MediaGrid media={media} field={field} onDelete={handleDelete} />

      {multiple ? (
        <MultiFileUploader
          label={`Select ${field?.split('_').join(' ') || "file(s)"}`}
          maxFiles={6}
          maxSizeMB={5}
          files={files}
          setFiles={setFiles}
          onFilesChange={setFiles}
        />
      ) : (
        <InputFileUpload
          placeholder={`Select ${field?.split('_').join(' ') || "file(s)"}`}
          accept=".jpg,.png,.jpeg,.pdf"
          onChange={(file) => setFiles([file])}
        />
      )}

      <div className="flex">
        <Button
          type="submit"
          disabled={!files.length || isLoading}
          loading={isLoading}
          text="Save"
        />
      </div>
    </form>
  );
}
