import { Card } from "flowbite-react";
import { Paperclip } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import CircularLoading from "../../../../components/CircularLoading";
import CustomBadge from "../../../../components/CustomBadge";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";

export default function AssignmentSubmissions() {
  const { asid, stid } = useParams();
  const { schoolProfile} = useOutletContext();

  const [assignment, setAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [student, setStudent] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [loading, setLoading] = useState(true);

  document.title = `${
    assignment ? assignment.subject.name : ""
  } Assignment - SchoolMummy`;
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchAssignment() {
      try {
        const res = await submitRequest({
          url: `/classroom/assignment`,
          method: "GET",
          params: { assignment_id: asid },
        });

        if (res.status === "success") {
          setAssignment(res.assignment);

          if (res.assignment.submissions) {
            const filtered = res.assignment.submissions.filter(
              (s) => String(s.user?.id) === String(stid)
            );
            setSubmissions(filtered);

            if (filtered.length > 0) {
              setStudent(filtered[0].user);
            }
          }
        } else {
          toastMessage("error", res.error || "Failed to load assignment");
        }
      } catch (err) {
        toastMessage(
          "error",
          err.message || "An error occured. Try again later"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAssignment();
  }, [asid, stid]);

  if (loading) return <CircularLoading />;

  if (!assignment)
    return (
      <p className="text-center text-gray-500 mt-10">
        Could not load assignment submissions.
      </p>
    );

  return (
    <div className="p-4 flex flex-col gap-6 items-center">
      {/* Page Title */}
      <h2 className="text-xl font-bold">Submissions for {assignment.title}</h2>

      {/* Student Info */}
      {student && (
        <div className="flex items-center gap-3 bg-gray-100 border border-gray-100 rounded-lg px-4 py-2 w-full md:w-2/3 lg:w-1/2 relative">
            <span
                  className="absolute right-2 top-2 flex gap-1 items-center"
                  title="Submission has attachment"
                >
                  {assignment.submissions.find((sub) => sub.is_graded) ? 
                    <CustomBadge text={"Graded"} status={"success"} />:
                    <CustomBadge text={"Not graded"} status={"error"} />
                  }
                </span>
          <img
            src={
              student.avatar ? ENDPOINT + student.avatar : "/default-avatar.png"
            }
            alt={`${student?.first_name?.[0]}`}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex gap-1 flex-col">
            <h3 className="font-semibold ">
              {student?.first_name} {student?.last_name}
            </h3>
            <p className="text-xs">
              <span className="font-medium">submissions:</span>  {submissions.length}
            </p>
              <p className="text-xs">
            <span className="font-medium">Grade:</span>{" "}
            {assignment.submissions.find((sub) => sub.is_graded)?.score}{" "}
          </p>
          </div>

        </div>
      )}

      {/* Submissions List */}
      {submissions.length === 0 ? (
        <p className="text-gray-500">No submissions found for this student</p>
      ) : (
        submissions.map((submission, index) => {
          const isExpanded = expanded[index];
          const isImage =
            submission.attachment &&
            /\.(jpg|jpeg|png|gif)$/i.test(submission.attachment);
          const fileUrl = ENDPOINT + submission.attachment;
          const fileName = submission.attachment?.split("/").pop();

          return (
            <Card
              key={submission.id || index}
              className="w-full md:w-2/3 lg:w-1/2 cursor-pointer relative"
              onClick={() =>
                navigate(
                  `/teacher-workspace/school/${schoolProfile.id}/class/${schoolProfile.class_profile.id}/assignment/${submission.assignment}/submission/${submission.id}/grade`
                )
              }
            >
              {submission.attachment && (
                <span
                  className="absolute right-2 top-2 flex gap-1 items-center"
                  title="Submission has attachment"
                >
                  <Paperclip className="text-teal-600" size={15} />

                  {submission.is_graded && (
                    <CustomBadge text={"Graded"} status={"success"} />
                  )}
                </span>
              )}
              <div className="flex flex-col gap-3">
                {/* Submission Date */}
                <p className="text-xs text-gray-500">
                  Submitted on{" "}
                  {new Date(submission.date_time_added).toLocaleString(
                    undefined,
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }
                  )}
                </p>

                {/* Text with See more */}
                {submission.text && (
                  <p className="text-sm text-gray-700">
                    {isExpanded
                      ? submission.text
                      : submission.text.length > 120
                      ? submission.text.slice(0, 120) + "..."
                      : submission.text}
                    {submission.text.length > 120 && (
                      <button
                        onClick={() =>
                          setExpanded((prev) => ({
                            ...prev,
                            [index]: !isExpanded,
                          }))
                        }
                        className="ml-2 text-blue-600 text-xs font-medium"
                      >
                        {isExpanded ? "See less" : "See more"}
                      </button>
                    )}
                  </p>
                )}
              </div>
            </Card>
          );
        })
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <AttachmentLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          src={lightboxImage}
        />
      )}
    </div>
  );
}
