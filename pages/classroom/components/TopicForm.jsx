import { useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { submitRequest } from "../../../utils/submitRequest";

export default function TopicForm({ classroom, topic = null, setClassroom }) {
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

  /** -----------------------------
   * FORM STATE
   ----------------------------- */
  const [form, setForm] = useState({
    title: topic?.title || "",
    description: topic?.description || "",
    classroom: classroom?.id,
    lesson: classroom?.lesson?.id,
    topic_id: topic?.id || null,
    // file: topic?.file || null, // string path for existing file or null
  });
  const [media, setMedia] = useState(topic?.media);

  const handleDelete = (mediaId) => {
    submitRequest({
      method: "DELETE",
      url: "/classroom/topic/media/",
      data: { media_id: mediaId, topic_id: topic.id },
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
  // useEffect(() => {
  //   if (!topic?.file) return;

  //   const url = topic.file.startsWith("http")
  //     ? topic.file
  //     : `${ENDPOINT}${topic.file}`;

  //   setPreviewUrl(url);
  //   setPreviewName(topic.file.split("/").pop());
  // }, [topic]);

  /** -----------------------------
   * HANDLE FORM CHANGES
   ----------------------------- */
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  /** -----------------------------
   * HANDLE FILE UPLOAD
   ----------------------------- */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);

    setForm((prev) => ({
      ...prev,
      file, // real File object → new upload
    }));

    setPreviewUrl(localUrl);
    setPreviewName(file.name);
  };

  const removeFile = () => {
    setForm((prev) => ({
      ...prev,
      file: "", // null → backend should remove existing file
    }));

    setPreviewUrl(null);
    setPreviewName(null);

    if (fileInputRef.current) fileInputRef.current.value = "";
  };


  /** -----------------------------
   * SUBMIT FORM
   ----------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/classroom/topics",
      method: topic ? "PUT" : "POST",
      data: form,
      // asJson: false,
      setIsLoading,

      onSuccess: (res) => {
        if (res.status !== "success") {
          toast.error(res.error || "Something went wrong");
          return;
        }

        // Update classroom state
        setModalStatus(false)
        setClassroom((prev) => ({
          ...prev,
          lesson: {
            ...prev.lesson,
            topics: topic
              ? prev.lesson.topics.map((t) =>
                  t.id === res.topic.id ? res.topic : t
                )
              : [...prev.lesson.topics, res.topic],
          },
        }));

        toast.success(`Topic ${topic ? "updated" : "created"} successfully`);
        setModalStatus({ isOpen: false });
      },

      onError: (res) => {
        toast.error(res.error || "An error occurred");
      },
    });
  };

  const isInvalid = !form.title || !form.description || isLoading;

  /** -----------------------------
   * UI
   ----------------------------- */
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <Input
        label="Title"
        value={form.title}
        required
        onChange={(val) => handleChange("title", val)}
      />

      {/* Description */}
      <Input
        label="Description"
        type="textarea"
        value={form.description}
        required
        max_char={500}
        onChange={(val) => handleChange("description", val)}
      />



      {/* Submit */}
      <div className="flex justify-center">
        <Button
          disabled={isInvalid}
          text={topic ? "Update Topic" : "+ Create Topic"}
        />
      </div>
    </form>
  );
}
