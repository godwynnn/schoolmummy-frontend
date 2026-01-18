import { UploadCloud, X } from "lucide-react";
import { useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

export default function MultiFileUploader({
  label = "Upload files",
  maxFiles = 5,
  maxSizeMB = 5,
  acceptedTypes = [],
  onFilesChange,
  files,
  setFiles
}) {

  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      // Handle validation errors
      if (rejectedFiles.length > 0) {
        rejectedFiles.forEach((file) => {
          const err = file.errors[0];
          if (err.code === "file-too-large") {
            toast.error(`${file.file.name} is too large. Max ${maxSizeMB}MB`);
          } else if (err.code === "file-invalid-type") {
            toast.error(`${file.file.name} has an invalid file type.`);
          }
        });
        return;
      }

      let newFiles = [...files, ...acceptedFiles];

      if (newFiles.length > maxFiles) {
        toast.error(`You can upload a maximum of ${maxFiles} files.`);
        return;
      }

      setFiles(newFiles);
      onFilesChange(newFiles);
      toast.success("Files added!");
    },
    [files, maxFiles, maxSizeMB, onFilesChange]
  );

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onFilesChange(updated);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles,
    maxSize: maxSizeBytes,
    accept: acceptedTypes.reduce((acc, type) => {
      acc[type] = [];
      return acc;
    }, {}),
  });

  // Revoke object URLs on unmount to avoid memory leaks
  useEffect(() => {
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, [files]);

  return (
    <div className="max-w-md">
      <p className="mb-1 font-medium">{label}</p>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-gray-100"
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud size={32} className="mx-auto mb-2" />

        {isDragActive ? (
          <p className="font-medium text-blue-600">Drop files here…</p>
        ) : (
          <p className="text-gray-600">
            Drag & drop files here, or{" "}
            <span className="text-blue-600 font-medium">browse</span>
          </p>
        )}

        <p className="text-xs text-gray-500 mt-2">
          Max {maxFiles} files • {maxSizeMB}MB each
        </p>
      </div>

      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-3 md:grid-cols-4 gap-3">
          {files.map((file) => {
            const isImage = file.type.startsWith("image");
            const previewUrl = isImage ? URL.createObjectURL(file) : null;

            return (
              <div
                key={file.name + file.size}
                className="relative border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm"
              >
                <button
                  onClick={() => removeFile(files.indexOf(file))}
                  className="absolute top-1 right-1 z-10 bg-black/70 text-white rounded-full p-1"
                >
                  <X size={14} />
                </button>
                <div className="flex items-center justify-center">

                {isImage ? (
                  <img
                    src={previewUrl}
                    alt={file.name}
                    className="w-32"
                  />
                ) : (
                  <div className="h-32 flex items-center justify-center bg-gray-100 text-sm">
                    {file.name}
                  </div>
                )}
                </div>


                <p className="text-xs p-1 text-center truncate">{file.name}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
