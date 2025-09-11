import { useEffect, useState } from "react";
import Input from "../../../components/Input";
import CustomSelect from "../../../components/CustomSelect";
import { Button } from "flowbite-react";
import toastMessage from "../../../utils/toast";
import { submitRequest } from "../../../utils/submitRequest";
import { useNavigate } from "react-router-dom";
import { useSubjectsContext } from "../../../contexts/SubjectsContext";
import { ENDPOINT } from "../../../utils/env";

export default function AssignmentForm({
  profile,
  initialValues = {},
  isEdit = false,
  teacherSubjects = null, // ✅ optional prop
}) {
  const navigate = useNavigate();

  const normalizeDateTime = (datetime) => {
    if (!datetime) return "";
    return datetime.replace("Z", "").slice(0, 16);
  };

  const [form, setForm] = useState({
    title: "",
    description: "",
    week: "",
    subject: null,
    attachment: null,
    remove_attachment: false,
    ...initialValues,
    due_date: normalizeDateTime(initialValues?.due_date),
  });

  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle preview
  useEffect(() => {
    if (form.attachment instanceof File) {
      const url = URL.createObjectURL(form.attachment);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else if (typeof form.attachment === "string") {
      setPreviewUrl(
        form.attachment.startsWith("http")
          ? form.attachment
          : `${ENDPOINT}${form.attachment}`
      );
    } else {
      setPreviewUrl(null);
    }
  }, [form.attachment]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({
        ...prev,
        attachment: file,
        remove_attachment: false,
      }));
    }
  };

  const handleRemoveFile = () => {
    setForm((prev) => ({
      ...prev,
      attachment: "",
      remove_attachment: true,
    }));
    setPreviewUrl(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitRequest({
        url: "/classroom/teacher/assignments",
        method: isEdit ? "PUT" : "POST",
        data: form,
        isMultipart: true,
        setIsLoading: setIsSubmitting,
      });

      if (response.status === "success") {
        toastMessage(
          "success",
          `Assignment ${isEdit ? "updated" : "created"} successfully`
        );
        navigate(
          isEdit
            ? `/sms/teacher/e-classroom/assignment/${initialValues.school}/${initialValues.campus}/${initialValues.classroom_class}/${initialValues.id}`
            : `/sms/teacher/e-classroom/assignment/${profile.school?.id}/${profile.campus?.id}/${profile.class?.id}/${response.assignment?.id}`
        );
      } else {
        toastMessage("error", response.error || "Something went wrong");
      }
    } catch (error) {
      toastMessage("error", error.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormInvalid =
    !form.title ||
    !form.description ||
    !form.due_date ||
    // !form.week ||
    !form.subject ||
    isSubmitting;


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CustomSelect
        label="Subject"
        required
        name="subject"
        id="subject"
        title="Select subject"
        options={teacherSubjects}
        selected={teacherSubjects?.options.filter((subject)=>subject.value == initialValues.subject)[0]}
        setOptions={() => {}}
        value={form.subject}
        onChange={(value) => handleChange("subject", value)}
      />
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
        // required
        onChange={(val) => handleChange("week", val)}
      />

      {/* Attachment */}
      <div>
        <label className="block mb-2 text-sm font-medium">Attachment</label>
        {previewUrl ? (
          <div className="space-y-2">
            {(() => {
              let isImage = false;

              if (form.attachment instanceof File) {
                // New file from input
                isImage = form.attachment.type.startsWith("image/");
              } else if (typeof previewUrl === "string") {
                // Existing file from backend
                const ext = previewUrl.split(".").pop().toLowerCase();
                isImage = ["jpg", "jpeg", "png", "gif", "webp"].includes(ext);
              }

              if (isImage) {
                return (
                  <div className="w-40 h-40 border rounded-md flex items-center justify-center bg-gray-50 overflow-hidden">
                    <img
                      src={previewUrl}
                      alt="Attachment preview"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                );
              }

              return (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  {form.attachment?.name || "View current file"}
                </a>
              );
            })()}

            <div className="flex gap-2">
              <input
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
          size="sm"
          pill
          type="submit"
          color="teal"
          disabled={isFormInvalid}
          className={`mt-4 ${
            isFormInvalid ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          {isEdit ? "Update Assignment" : "+ Create Assignment"}
        </Button>
      </div>
    </form>
  );
}
