// RenderPreview.jsx
import { File, FileText } from "lucide-react";

/**
 * Props:
 * - fileUrl: full URL to file (string)
 *
 * Renders:
 * - image preview for images
 * - <video> for video
 * - <audio> for audio
 * - icon + link for documents
 */
export default function RenderPreview({ fileUrl }) {
  if (!fileUrl) return null;

  const url = String(fileUrl);
  const lower = url.toLowerCase();

  const isImage = /\.(jpe?g|png|webp|gif|bmp|svg)$/.test(lower);
  const isVideo = /\.(mp4|webm|mov|mkv|ogg)$/.test(lower);
  const isAudio = /\.(mp3|wav|ogg|m4a|aac)$/.test(lower);
  const isPdf = /\.pdf$/.test(lower);
  const filename = url.split("/").pop();

  if (isImage) {
    return (
      <div className="border border-gray-200 rounded-md overflow-hidden bg-gray-50">
        <img src={url} alt={filename} className="w-full h-36 object-cover" />
        <div className="p-2 text-xs text-center truncate">{filename}</div>
      </div>
    );
  }

  if (isVideo) {
    return (
      <div className="border border-gray-200 rounded-md overflow-hidden bg-black">
        <video controls className="w-full h-40 object-cover">
          <source src={url} />
          Your browser does not support the video tag.
        </video>
        <div className="p-2 text-xs text-center truncate">{filename}</div>
      </div>
    );
  }

  if (isAudio) {
    return (
      <div className="border border-gray-200 rounded-md p-3 bg-gray-50">
        <div className="flex items-center gap-3">
          <FileText size={20} />
          <div className="flex-1">
            <div className="text-sm truncate">{filename}</div>
            <audio controls className="w-full mt-2">
              <source src={url} />
            </audio>
          </div>
        </div>
      </div>
    );
  }

  // pdf or other document
  return (
    <div className="border border-gray-200 rounded-md p-3 bg-gray-50 flex items-center gap-3">
      <File size={20} />
      <div className="flex-1">
        <a href={url} target="_blank" rel="noreferrer" className="text-sm font-medium underline">
          {filename}
        </a>
      </div>
    </div>
  );
}
