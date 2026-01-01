import { CirclePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../../utils/env";
import { submitRequest } from "../../../../../utils/submitRequest";

export default function AssignmentForm({
  assignment,
  setAssignments,
  classProfile,
  setAssignment,
}) {
  const fileInputRef = useRef(null);
  const { setModalStatus } = useModalContext();

  const normalizeDateTime = (datetime) => {
    if (!datetime) return "";
    return datetime.replace("Z", "").slice(0, 16);
  };

  const [form, setForm] = useState({
    title: assignment?.title || "",
    description: assignment?.description || "",

    school: classProfile.school?.id,
    school_class: classProfile.school_class.id,
    campus: classProfile.campus.id,
    id: assignment?.id || "",
    week: assignment?.week || "",
    subject: null,
    remove_attachment: false,
    attachment: null, // will only hold a new uploaded file
    due_date: normalizeDateTime(assignment?.due_date),
  });


  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewFileName, setPreviewFileName] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Setup preview on mount (for existing attachment)
  useEffect(() => {
    if (assignment?.attachment) {
      const url = assignment.attachment.startsWith("http")
        ? assignment.attachment
        : `${ENDPOINT}${assignment.attachment}`;
      setPreviewUrl(url);
      setPreviewFileName(assignment.attachment.split("/").pop());
    }
  }, [assignment]);

  // Handle file select
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setForm((prev) => ({
        ...prev,
        attachment: file,
        remove_attachment: false,
      }));
      setPreviewUrl(localUrl);
      setPreviewFileName(file.name);
    }
  };

  // Remove file
  const handleRemoveFile = () => {
    setForm((prev) => ({
      ...prev,
      attachment: null,
      remove_attachment: true,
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
    setIsSubmitting(true);

    submitRequest({
      url: "/teacher/assignments",
      method: assignment ? "PUT" : "POST",
      data: form,
      asJson: false,
      setIsLoading: setIsSubmitting,
      onSuccess: (response) => {
        if (response.status === "success") {
          assignment
            ? setAssignment?.(response.data)
            : setAssignments?.((prev) => [...prev, response.data]);
          setModalStatus(() => ({
            isOpen: false,
          }));
          toast.success(
            `Assignment ${assignment ? "updated" : "created"} successfully`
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

  const isFormInvalid =
    !form.title ||
    !form.description ||
    !form.due_date ||
    // !form.subject ||
    isSubmitting;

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
          (subject) => subject.value == assignment.subject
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
        aiAssist
        required
        onChange={(val) => handleChange("description", val)}
        max_char={1000}
      />
      <Input
        label="Due Date & Time"
        type="datetime-local"
        value={form.due_date}
        required
        onChange={(val) => handleChange("due_date", val)}
      />
      <Input
        label="Week"
        type="number"
        value={form.week}
        onChange={(val) => handleChange("week", val)}
      />
      {/* Attachment */}
      <div>
        <label className="block mb-2 text-sm font-medium">Attachment</label>
        {previewUrl ? (
          <div className="space-y-2">
            {/\.(jpg|jpeg|png|gif|webp)$/i.test(previewFileName) ? (
              <div className="w-40 h-40 border rounded-md flex items-center justify-center bg-gray-50 overflow-hidden">
                <img
                  src={previewUrl}
                  alt="Attachment preview"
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
          disabled={isFormInvalid}
          className={`mt-4 ${
            isFormInvalid ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
          text={assignment ? "Update Assignment" : "Create Assignment"}
          Icon={CirclePlus}
        ></Button>
      </div>
    </form>
  );
}
