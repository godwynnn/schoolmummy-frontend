import React from "react";
import {
  PictureAsPdf as PdfIcon,
  Description as WordIcon,
  TableChart as ExcelIcon,
  Slideshow as PptIcon,
  InsertDriveFile as FileIcon,
  Image as ImageIcon,
} from "@mui/icons-material";
import { ENDPOINT } from "../utils/env";


const getIcon = (urlOrName) => {
  if (!urlOrName) return <FileIcon className="text-gray-500" />;
  const ext = (urlOrName.split(".").pop() || "").toLowerCase();
  if (ext === "pdf") return <PdfIcon className="text-red-600" />;
  if (ext === "doc" || ext === "docx") return <WordIcon className="text-blue-600" />;
  if (ext === "xls" || ext === "xlsx") return <ExcelIcon className="text-green-600" />;
  if (ext === "ppt" || ext === "pptx") return <PptIcon className="text-orange-600" />;
  if (["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) return <ImageIcon className="text-purple-600" />;
  return <FileIcon className="text-gray-500" />;
};

/**
 * msg: the full message object (preferred)
 * onImageClick: function(msg) -> opens lightbox
 */
const ChatFileAttachment = ({ msg, onImageClick }) => {
  if (!msg?.file) return null;

  // local File
  if (msg.file instanceof File) {
    const name = msg.file.name;
    const isImage = (msg.file.type || "").startsWith("image/");
    const blobUrl = msg.file._previewUrl || URL.createObjectURL(msg.file);
    // store preview on the file so we reuse same blob url (optional)
    try { msg.file._previewUrl = blobUrl; } catch (_) {}

    if (isImage) {
      return (
        <img
          src={blobUrl}
          alt={name}
          className="mt-2 rounded-lg max-w-[200px] cursor-pointer"
          onClick={() => onImageClick && onImageClick(msg)}
        />
      );
    }

    return (
      <a href={blobUrl} download={name} className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 mt-2">
        {getIcon(name)}
        <span className="text-xs truncate">{name}</span>
      </a>
    );
  }

  // server string path
  if (typeof msg.file === "string") {
    const url = ENDPOINT+ msg.file;
    const name = msg.file_name || (url ? url.split("/").pop() : "file");
    const isImage = !!url && /\.(png|jpe?g|gif|webp)$/i.test(url);

    if (isImage) {
      return (
        <img
          src={url}
          alt={name}
          className="mt-2 rounded-lg max-w-[200px] cursor-pointer"
          onClick={() => onImageClick && onImageClick(msg)}
        />
      );
    }

    return (
      <a href={url} download className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 mt-2">
        {getIcon(name)}
        <span className="text-xs truncate" title={name}>{name}</span>
      </a>
    );
  }

  return null;
};

export default ChatFileAttachment;
