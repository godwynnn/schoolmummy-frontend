import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import Input from "../components/Input"; // your custom Input
import { GET } from "../utils/request";
import { submitRequest } from "../utils/submitRequest";
import { useParams, useNavigate } from "react-router-dom";
import { ENDPOINT } from "../utils/env";
import toastMessage from "../utils/toast";

export default function SubmissionDetails({ profile }) {
  const { assignmentId, submissionId } = useParams();
  const [submission, setSubmission] = useState(null);
  const [isLatest, setIsLatest] = useState(false);
  const [gradeForm, setGradeForm] = useState({
    score: "",
    feedback: "",
    teacher: profile.user.id,
  });
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    GET({ url: `/assignments/${assignmentId}/submissions/${submissionId}` })
      .then((res) => {
        if (res.status === "success") {
          setSubmission(res.submission);
          setIsLatest(res.submission.is_latest || false);
          setGradeForm((prev) => ({
            ...prev,
            score: res.submission.score || "",
            feedback: res.submission.feedback || "",
          }));
        } else toastMessage("error", res.error);
      })
      .catch((err) => toastMessage("error", err));
  }, [assignmentId, submissionId]);

  const saveGrade = () => {
    if (!gradeForm.score) {
      toastMessage("error", "Score is required");
      return;
    }

    submitRequest({
      url: `/assignments/${assignmentId}/submissions/${submissionId}/grade`,
      method: "POST",
      data: gradeForm,
      setIsLoading,
      onSuccess: () => {
        toastMessage("success", "Grade saved");
        navigate(-1);
      },
    });
  };

  if (!submission) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4 space-y-4">
      {/* Student Info */}
      <Card>
        <h2 className="text-lg font-semibold text-teal-700">
          {submission.student?.first_name} {submission.student?.last_name}
        </h2>
        <p className="text-sm text-gray-500">
          Submitted on {new Date(submission.date_time_added).toLocaleString()}
        </p>
        <p className="text-sm text-gray-400 flex items-center gap-2">
          Attempt #{submission.attempt_number || "-"}
          {isLatest && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-800">
              Latest Attempt
            </span>
          )}
        </p>
      </Card>

      {/* Student Response */}
      <Card>
        <h3 className="font-medium">Response</h3>
        {submission.text ? (
          <p className="mt-2">{submission.text}</p>
        ) : (
          <p className="text-gray-400">No written response.</p>
        )}

        {submission.file && (
          <div className="mt-3">
            <a
              href={ENDPOINT + submission.file}
              target="_blank"
              rel="noreferrer"
              className="text-teal-600 underline"
            >
              Download Attachment
            </a>
          </div>
        )}
      </Card>

      {/* Grade Section */}
      {isLatest ? (
        <Card>
          <h3 className="font-medium mb-2 text-teal-700">
            Grade & Feedback
          </h3>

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
              className="w-full rounded-full bg-teal-600 hover:bg-teal-700 cursor-pointer"
              isProcessing={isLoading}
              onClick={saveGrade}
            >
              Save Grade
            </Button>
          </div>
        </Card>
      ) : (
        <Card>
          <p className="text-gray-500 italic">
            This is an older attempt. Only the latest attempt can be graded.
          </p>
        </Card>
      )}
    </div>
  );
}
