import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";

export default function LessonForm({ classroom, setClassroom }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { setModalStatus } = useModalContext();
  const { isLoading, setIsLoading } = useLoadingContext();

  const normalizeDateTime = (datetime) => {
    if (!datetime) return "";
    return datetime.replace("Z", "").slice(0, 16);
  };

  const [form, setForm] = useState({
    title: "",
    description: "",
    instruction: "",
    classroom_id: classroom?.id,
    ...classroom.lesson,
    file: null, // will only hold a new uploaded file
  });

  console.log(form);

  const [previewUrl, setPreviewUrl] = useState(null);
  const [isFormInvalid, setIsFormInvalid] = useState(null);
  const [previewFileName, setPreviewFileName] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Setup preview on mount (for existing file)
  useEffect(() => {
    if (classroom.lesson?.file) {
      const url = classroom.lesson.file.startsWith("http")
        ? classroom.lesson.file
        : `${ENDPOINT}${classroom.lesson.file}`;
      setPreviewUrl(url);
      setPreviewFileName(classroom.lesson.file.split("/").pop());
    }
  }, [classroom.lesson]);

  // Handle file select
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setForm((prev) => ({
        ...prev,
        file: file,
        // remove_file: false,
      }));
      setPreviewUrl(localUrl);
      setPreviewFileName(file.name);
    }
  };

  // Remove file
  const handleRemoveFile = () => {
    setForm((prev) => ({
      ...prev,
      file: null,
      // remove_file: true,
    }));
    setPreviewUrl(null);
    setPreviewFileName(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    submitRequest({
      url: "/classroom/lessons",
      method: classroom.lesson ? "PUT" : "POST",
      data: form,
      asJson: false,
      setIsLoading: setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          setClassroom((prev) => ({ ...prev, lesson: response.lesson }));
          setModalStatus(() => ({
            isOpen: false,
          }));
          toast.success(
            `Lesson ${classroom.lesson ? "updated" : "created"} successfully`
          );
        } else {
          toast.error(response.error || "An error occured. Try again later");
        }
      },
      onError: (response) => {
        toast.error(response.error || "An error occured. Try again later");
      },
    });
  };

  useEffect(() => {
    setIsFormInvalid(!form.title || !form.description || isLoading);
  }, [form]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* <CustomSelect
        label="Subject"
        required
        name="subject"
        id="subject"
        title="Select subject"
        options={teacherSubjects}
        selected={teacherSubjects?.options.find(
          (subject) => subject.value == classroom.lesson.subject
        )}
        setOptions={() => {}}
        value={form.subject}
        onChange={(value) => handleChange("subject", value)}
      /> */}
      <Input
        label="Title"
        value={form.title}
        required
        onChange={(val) => handleChange("title", val)}
      />
      <Input
        label="Description"
        type="textarea"
        value={form.description}
        required
        onChange={(val) => handleChange("description", val)}
        max_char={800}
      />
      <Input
        label="instruction"
        type="textarea"
        value={form.instruction}
        required
        onChange={(val) => handleChange("instruction", val)}
        max_char={800}
      />

      {/* File */}
      <div>
        <label className="block mb-2 text-sm font-medium">File</label>
        {previewUrl ? (
          <div className="space-y-2">
            {/\.(jpg|jpeg|png|gif|webp)$/i.test(previewFileName) ? (
              <div className="w-40 h-40 border rounded-md flex items-center justify-center bg-gray-50 overflow-hidden">
                <img
                  src={previewUrl}
                  alt="File preview"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ) : (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                {previewFileName || "View file"}
              </a>
            )}

            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500
                     file:mr-2 file:py-1 file:px-3
                     file:rounded-md file:border-0
                     file:text-sm file:font-semibold
                     file:bg-teal-50 file:text-teal-700
                     hover:file:bg-teal-100"
              />
              <Button
                type="button"
                size="xs"
                color="failure"
                pill
                onClick={handleRemoveFile}
              >
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500
                 file:mr-2 file:py-1 file:px-3
                 file:rounded-md file:border-0
                 file:text-sm file:font-semibold
                 file:bg-teal-50 file:text-teal-700
                 hover:file:bg-teal-100"
          />
        )}
      </div>

      <div className="flex justify-center">
        <Button
          disabled={isFormInvalid || isLoading}
          text={classroom.lesson ? "Update Lesson" : "+ Create Lesson"}
        />
      </div>
    </form>
  );
}
