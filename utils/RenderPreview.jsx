const RenderPreview = ({fileUrl}) => {
  if (!fileUrl) return null;

  const ext = fileUrl.split(".").pop().toLowerCase();

  if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) {
    return (
      <img
        src={fileUrl}
        alt="Lesson File"
        className="rounded-xl border w-full max-h-[400px] object-contain"
      />
    );
  }

  if (["mp4", "mov", "avi", "webm"].includes(ext)) {
    return (
      <video controls className="w-full max-h-[500px] bg-black rounded-xl">
        <source src={fileUrl} />
      </video>
    );
  }

  if (ext === "pdf") {
    return (
      <a
        href={fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-primary text-white rounded-lg"
      >
        View PDF
      </a>
    );
  }

  return (
    <a
      href={fileUrl}
      download
      className="px-4 py-2 bg-primary text-white rounded-lg"
    >
      Download File
    </a>
  );
};


export default RenderPreview