import { Close } from "@mui/icons-material";
import { Button } from "flowbite-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../../../components/CircularLoading";
import CustomBadge from "../../../../components/CustomBadge";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../../contexts/SnackBarContext";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

export default function StudentAssignmentDetails() {
  
    const { schoolProfile, school } = useOutletContext();
  const params = useParams();
  const [assignment, setAssignment] = useState(null);
  const { setIsLoading } = useLoadingContext();
  const assignmentId = params.asid;
  const profileId = params.spid;
  const [form, setForm] = useState({
    text: "",
    attachment: null,
    assignment: assignmentId,
    // school: schoolProfile.school.id,
    // school_class:schoolProfile.class_profile.school_class.id
  });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const { setSnackBarContext } = useSnackBarContext();

  // Lightbox state
  const [lightboxUrl, setLightboxUrl] = useState(null);
  document.title = `${
    assignment ? assignment.subject.name : ""
  } Assignment - SchoolMummy`;
  // Handle Esc key for lightbox close
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") setLightboxUrl(null);
  }, []);

  useEffect(() => {
    if (lightboxUrl) {
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.removeEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightboxUrl, handleKeyDown]);

  useEffect(() => {
    if (assignment) {
      const now = new Date();
      const dueDate = new Date(assignment.due_date);
      let status;
      if (assignment.submissions.find((sub) => sub.is_graded)) {
        status = { label: "Graded", color: "green" };
      } else if (assignment.submitted) {
        status = { label: "Submitted", color: "blue" };
      } else if (dueDate < now) {
        status = { label: "Overdue", color: "red" };
      } else {
        status = { label: "Pending", color: "yellow" };
      }

      setStatus(status);
    }
  }, [assignment]);

  // Load assignment with submissions
  useEffect(() => {
    loadAssignment();
  }, [assignmentId]);

  const loadAssignment = async () => {
    const res = await submitRequest({
      url: `/student/school/assignment`,
      method: "GET",
      params: { assignment_id: assignmentId, school_id: schoolProfile.school.id,school_class_id: schoolProfile.class_profile.school_class.id },
    });
    if (res) setAssignment(res.assignment);
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm((prev) => ({ ...prev, attachment: file }));
    if (file) setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    setForm((prev) => ({ ...prev, attachment: "" }));
    setPreviewUrl(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    submitRequest({
      url: `/student/school/assignment/submit`,
      method: "POST",
      data: form,
      asJson: false,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Response submitted");
          loadAssignment();
          setForm((prev) => ({ ...prev, text: "", attachment: null }));
          setPreviewUrl(null);
        }
      },
      onError: (response) => {
        toast.error(response.error || "An error occured");
      },
    });
    // refresh assignment and submissions
  };

  if (!assignment) return <CircularLoading />;

  const isDeadlinePast = new Date(assignment.due_date) < new Date();
  // helper to check if file is image
  const isImageFile = (url) => {
    const ext = url?.split(".").pop().toLowerCase();
    return ["jpg", "jpeg", "png", "gif", "webp"].includes(ext);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Assignment Info */}
      <div>
        <p className="text-sm text-gray-600">
          <span>{assignment?.classroom?.name}</span>
        </p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow relative">
        <div className="absolute top-2 right-2">
          <CustomBadge
            text={status.label}
            status={"success"}
            color={status.color}
          />
        </div>
        <h1 className="text-xl font-semibold">{assignment.title}</h1>
        <p className="text-sm text-gray-500">
          Due:{" "}
          {new Date(assignment.due_date).toLocaleString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </p>
        <p className="text-xs">
          <span className="font-medium">Grade:</span>{" "}
          {assignment.submissions.find((sub) => sub.is_graded)?.score}{" "}
        </p>

        {assignment.week && (
          <h1 className="font-semibold">Week {assignment.week}</h1>
        )}
        <div className="mt-5">
          <p className="font-medium text-lg">Instruction</p>

          <p className="text-gray-600">{assignment.description}</p>

          {assignment.attachment && (
            <div className="mt-2">
              {isImageFile(assignment.attachment) ? (
                <img
                  src={`${ENDPOINT}${assignment.attachment}`}
                  alt="Assignment Attachment"
                  className="w-40 h-40 border rounded-md object-contain cursor-pointer"
                  onClick={() =>
                    setLightboxUrl(`${ENDPOINT}${assignment.attachment}`)
                  }
                />
              ) : (
                <a
                  href={`${ENDPOINT}${assignment.attachment}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  View Assignment Attachment
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Submission Form (hidden if deadline passed) */}
      {!isDeadlinePast &&
        !assignment?.submissions.find((sub) => sub.is_graded) && (
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Submit Your Work</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Your Response"
                type="textarea"
                value={form.text}
                onChange={(val) => handleChange("text", val)}
                max_char={1000}
              />

              {/* Attachment */}
              <div>
                <label className="block mb-2 text-sm font-medium">
                  Attachment
                </label>
                {previewUrl ? (
                  <div className="space-y-2">
                    {form.attachment?.type?.startsWith("image/") ? (
                      <div
                        className="w-40 h-40 border rounded-md flex items-center justify-center bg-gray-50 overflow-hidden cursor-pointer"
                        onClick={() => setLightboxUrl(previewUrl)}
                      >
                        <img
                          src={previewUrl}
                          alt="Preview"
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">
                        {form.attachment?.name}
                      </p>
                    )}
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
                  disabled={loading || !form.text.trim()}
                  className={`mt-4 ${
                    loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {loading ? "Submitting..." : "+ Submit"}
                </Button>
              </div>
            </form>
          </div>
        )}

      {/* Past Submissions */}
      {assignment.submissions?.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Past Submissions</h2>
          <ul className="space-y-3">
            {assignment.submissions.map((s, i) => (
              <li
                key={i}
                className="border border-gray-300 p-3 rounded-md relative"
              >
                {s.is_graded && (
                  <div className="absolute top-2 right-2">
                    <CustomBadge text={"Graded"} status={"success"} />
                  </div>
                )}
                <p className="text-sm text-gray-900">{s.text}</p>
                {s.attachment && (
                  <div className="mt-2">
                    {isImageFile(s.attachment) ? (
                      <img
                        src={`${ENDPOINT}${s.attachment}`}
                        alt="Submission Attachment"
                        className="w-32 h-32 rounded-md object-contain cursor-pointer"
                        onClick={() =>
                          setLightboxUrl(`${ENDPOINT}${s.attachment}`)
                        }
                      />
                    ) : (
                      <a
                        href={`${ENDPOINT}${s.attachment}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        View File
                      </a>
                    )}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Submitted:{" "}
                  {new Date(s.date_time_added).toLocaleString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setLightboxUrl(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70"
              onClick={() => setLightboxUrl(null)}
            >
              <Close className="" />
            </button>
            <img
              src={lightboxUrl}
              alt="Full Preview"
              className="max-h-[90vh] max-w-full object-contain rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
}
