import { CirclePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { ENDPOINT } from "../../../../../utils/env";
import { submitRequest } from "../../../../../utils/submitRequest";

export default function AssignmentForm({
  assignment = {},
  isEdit = false,
  setAssignments,
  classProfile,
  teacherSubjects = null,
}) {
  const navigate = useNavigate();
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

  console.log(form);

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
      method: isEdit ? "PUT" : "POST",
      data: form,
      asJson: false,
      setIsLoading: setIsSubmitting,
      onSuccess: (response) => {
        if (response.status === "success") {
          setAssignments((prev) => [response.assignments]);
          setModalStatus(() => ({
            isOpen: false,
          }));
          toast.success(
            `Assignment ${isEdit ? "updated" : "created"} successfully`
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
        required
        onChange={(val) => handleChange("description", val)}
        max_char={500}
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

      <div className="flex justify-center">
        <Button
          disabled={isFormInvalid}
          className={`mt-4 ${
            isFormInvalid ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
          text={isEdit ? "Update Assignment" : "Create Assignment"}
          Icon={CirclePlus}
        ></Button>
      </div>
    </form>
  );
}
