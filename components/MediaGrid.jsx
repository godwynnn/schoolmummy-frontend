import { FileArchive, FileAudio, FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { ENDPOINT } from "../utils/env";
import AttachmentLightbox from "./AttachmentLightbox";

export default function MediaGrid({
  media = [],
  field,
  endpoint = ENDPOINT,
  onDelete,
}) {
  const getFileUrl = (m) => endpoint + m.file;
  const getFileExtension = (filename) => {
    const parts = filename?.split(".");
    return parts?.length > 1 ? parts.pop().toLowerCase() : "";
  };

  const isImage = (url) => /\.(jpg|jpeg|png|webp|gif|bmp|svg)$/i.test(url);

  const isVideo = (url) => /\.(mp4|mov|avi|webm|mkv)$/i.test(url);

  const isAudio = (url) => /\.(mp3|wav|ogg|aac|m4a)$/i.test(url);

  const getIcon = (ext) => {
    if (["pdf"].includes(ext))
      return <FileText size={32} className="text-red-600" />;
    if (["doc", "docx"].includes(ext))
      return <FileText size={32} className="text-blue-600" />;
    if (["ppt", "pptx"].includes(ext))
      return <FileText size={32} className="text-orange-500" />;
    if (["xls", "xlsx"].includes(ext))
      return <FileText size={32} className="text-green-600" />;
    if (["zip", "rar", "7z"].includes(ext))
      return <FileArchive size={32} className="text-gray-700" />;
    return <FileText size={32} className="text-gray-500" />;
  };

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const imagesOnly = media
    .filter((m) => isImage(getFileUrl(m)))
    .map((m) => getFileUrl(m));

  return (
    <div>
      <h3 className="font-semibold mb-3">
        Current {field?.split("_").join(" ") || "files"}
      </h3>

      {(!media || media.length === 0) && (
        <p className="text-sm text-gray-500">No files uploaded yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {media.map((m) => {
          const fileUrl = getFileUrl(m);
          const ext = getFileExtension(m.file);

          return (
            <div
              key={m.id}
              className="relative rounded-lg overflow-hidden border border-gray-200 bg-white flex flex-col"
            >
              {/* PREVIEW AREA */}
              <div className="w-full flex items-center justify-center">
                {/* Image Preview */}
                {isImage(fileUrl) && (
                  <img
                    src={fileUrl}
                    alt={m.file}
                    onClick={() => {
                      const index = imagesOnly.indexOf(fileUrl);
                      setLightboxIndex(index);
                      setLightboxOpen(true);
                    }}
                    className="h-28 cursor-pointer"
                  />
                )}

                {/* Video Preview */}
                {isVideo(fileUrl) && (
                  <video controls className="h-full w-full object-cover">
                    <source src={fileUrl} />
                  </video>
                )}

                {/* Audio Preview */}
                {isAudio(fileUrl) && (
                  <div className="p-3 w-full flex flex-col items-center justify-center">
                    <FileAudio size={32} className="text-purple-600 mb-2" />
                    <audio controls className="w-full">
                      <source src={fileUrl} />
                    </audio>
                  </div>
                )}

                {/* File with Icon (no preview) */}
                {!isImage(fileUrl) &&
                  !isVideo(fileUrl) &&
                  !isAudio(fileUrl) && (
                    <div className="h-full w-full flex flex-col items-center justify-center p-3 bg-gray-100 text-center">
                      {getIcon(ext)}
                      <p className="text-xs mt-2 break-words">
                        {m.file?.split("/").pop()}
                      </p>
                    </div>
                  )}
              </div>

              {/* DELETE BUTTON */}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(m.id)}
                  className="absolute top-2 right-2 bg-white/80 p-1 rounded-full shadow cursor-pointer"
                >
                  <Trash2 size={16} className="text-red-600" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <AttachmentLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          src={imagesOnly}
          index={lightboxIndex}
        />
      )}
    </div>
  );
}
