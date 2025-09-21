import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import { useParams } from "react-router-dom";
import { ENDPOINT } from "../../../utils/env";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import CircularLoading from "../../../components/CircularLoading";
import AttachmentLightbox from "../../../components/AttachmentLightbox";

export default function AssignmentSubmissions() {
  const { asid, stid } = useParams();

  const [assignment, setAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [student, setStudent] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [loading, setLoading] = useState(true);
  document.title = `${ assignment ? assignment.subject.name  : ''} Assignment - SchoolMummy`

  useEffect(() => {
    async function fetchAssignment() {
      try {
        const res = await submitRequest({
          url: `/classroom/teacher/assignment`,
          method: "GET",
          params: { assignment_id: asid },
        });

        if (res.status === "success") {
          setAssignment(res.assignment);

          if (res.assignment.submissions) {
            const filtered = res.assignment.submissions.filter(
              (s) => String(s.student?.id) === String(stid)
            );
            setSubmissions(filtered);

            if (filtered.length > 0) {
              setStudent(filtered[0].student);
            }
          }
        } else {
          toastMessage("error", res.error || "Failed to load assignment");
        }
      } catch (err) {
        toastMessage("error", err.message || "An error occured. Try again later");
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
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-lg px-4 py-2 w-full md:w-2/3 lg:w-1/2">
          <img
            src={
              student.passport_photograph
                ? ENDPOINT + student.passport_photograph
                : "/default-avatar.png"
            }
            alt={`${student.user?.first_name} ${student.user?.last_name}`}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold flex items-center gap-2">
              {student.user?.first_name} {student.user?.last_name}
              <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                {submissions.length} submissions
              </span>
            </h3>
          </div>
        </div>
      )}

      {/* Submissions List */}
      {submissions.length === 0 ? (
        <p className="text-gray-500">No submissions found for this student.</p>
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
              className="w-full md:w-2/3 lg:w-1/2"
            >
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

                {/* Attachment */}
                {submission.attachment && (
                  <div className="flex flex-col items-start gap-2">
                    {isImage && (
                      <>
                        <img
                          src={fileUrl}
                          alt="Submission"
                          className="w-40 h-40 object-cover cursor-pointer rounded-md border"
                          onClick={() => {
                            setLightboxImage(fileUrl);
                            setLightboxOpen(true);
                          }}
                        />
                      </>
                    )}

                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 underline"
                    >
                      {fileName}
                    </a>
                  </div>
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
