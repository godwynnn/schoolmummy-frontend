import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import AttachmentLightbox from "../../../../components/AttachmentLightbox";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import Input from "../../../../components/Input"; // your custom Input
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { ENDPOINT } from "../../../../utils/env";
import { submitRequest } from "../../../../utils/submitRequest";

export default function SubmissionDetails() {
  const {
    asid: assignmentId,
    subid: submissionId,
  } = useParams();
    const { schoolProfile, classProfile} = useOutletContext();
  
  const [submission, setSubmission] = useState(null);
  const [submissions, setSubmissions] = useState(null);
  const [assignment, setAssignment] = useState(null);
  const [isLatest, setIsLatest] = useState(false);
  const [gradeForm, setGradeForm] = useState({
    assignment: assignmentId,
    id: submissionId,
    score: "",
    feedback: "",
  });
  const { isLoading, setIsLoading } = useLoadingContext();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (assignment) {
      setSubmission(
        assignment.submissions.find((sub) => sub.id == submissionId)
      );
    }
  }, [assignment]);

  useEffect(() => {
    if (submission) {
      setGradeForm((curr) => ({
        ...curr,
        score: submission.score,
        feedback: submission.feedback,
      }));
    }
  }, [submission]);

  useEffect(() => {
    submitRequest({
      url: `/teacher/assignment`,
      method: "GET",
      params: {
        assignment_id: assignmentId,
        // classroom_id: classroomId,
      },
      onSuccess: (response) => {
        if (response.status === "success") {
          setAssignment(response.assignment);

          const filtered = response.assignment.submissions.filter(
            (s) =>
              String(s.user?.id) ===
              response.assignment.submissions.find((s) => s.id == submissionId)
                .user.id
          );

          setSubmissions(filtered);

          document.title = `${response.assignment.title} - Assignment Details - SchoolMummy`;
        } else {
          toast.error(response.error || "Failed to load assignment");
        }
      },
      onError: (response) => {
        toast.error(response.error || "An error occured. Try again later");
      },
    });
  }, []);

  const saveGrade = () => {
    if (!gradeForm.score) {
      toast.error("Score is required");
      return;
    }

    submitRequest({
      url: `/teacher/grade-submission`,
      method: "PUT",
      data: gradeForm,
      setIsLoading,
      onSuccess: () => {
        toast.success("Grade saved");
        // navigate(
        //   `/teacher-workspace/schools/${schoolProfile.school.id}/class/${classProfile.school_class.id}/assignments/${assignmentId}/submissions/${submission.user.id}`
        // );
      },
      onError: (response) => {
        toast.error(response.error || "An error occured");
      },
    });
  };

  if (!submission) return <CircularLoading />;

  return (
    <div className="p-4 space-y-4">
      {/* user Info */}
      <Card>
        <h2 className="text-lg font-semibold text-teal-700">
          {submission.user?.first_name} {submission.user?.last_name}
        </h2>
        <p className="text-sm text-gray-500">
          Submitted on {new Date(submission.date_time_added).toLocaleString()}
        </p>
        <p className="text-sm text-gray-400 flex items-center gap-2">
          Attempt #
          {submissions
            ?submissions.length -  (submissions.findIndex((sub) => sub.id === submissionId))
            : "-"}
          {submissions &&
            submissions.length > 0 &&
            submission.id === submissions[0].id && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-800">
                Latest Attempt
              </span>
            )}
        </p>
      </Card>

      {/* user Response */}
      <Card>
        <h3 className="font-medium">Response</h3>
        {submission.text ? (
          <p className="mt-2">{submission.text}</p>
        ) : (
          <p className="text-gray-400">No written response.</p>
        )}

        {submission.attachment && (
          <div className="mt-3">
            {submission.attachment &&
              /\.(jpg|jpeg|png|gif)$/i.test(submission.attachment) && (
                <>
                  <img
                    src={ENDPOINT + submission.attachment}
                    alt="Submission"
                    className="w-40 h-40 object-cover cursor-pointer rounded-md border"
                    onClick={() => {
                      setLightboxImage(ENDPOINT + submission.attachment);
                      setLightboxOpen(true);
                    }}
                  />
                </>
              )}
            <p>{submission.attachment?.split("/").pop()}</p>
            <Button
              to={ENDPOINT + submission.attachment}
              target="_blank"
              rel="noreferrer"
              text={"Download Attachment"}
            ></Button>
          </div>
        )}
      </Card>

      {/* Grade Section */}

      <Card>
        <h3 className="font-medium mb-2 text-teal-700">Grade & Feedback</h3>

        <div className="space-y-4">
          <Input
            type="number"
            label="Score"
            value={gradeForm.score}
            name="score"
            required
            onChange={(value) =>
              setGradeForm((prev) => ({ ...prev, score: value }))
            }
          />

          <Input
            type="textarea"
            label="Feedback"
            value={gradeForm.feedback}
            name="feedback"
            onChange={(value) =>
              setGradeForm((prev) => ({ ...prev, feedback: value }))
            }
            max_char={500}
          />

          <Button
            disabled={isLoading || !gradeForm.score}
            onClick={saveGrade}
            text={"Save Grade"}
          />
        </div>
      </Card>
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
