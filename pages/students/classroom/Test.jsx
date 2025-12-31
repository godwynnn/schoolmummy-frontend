import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { TestAction } from "../../../src/reducer/reducer";
import { submitRequest } from "../../../utils/submitRequest";

import TestDetails from "./components/TestDetails";
import TestInterface from "./components/TestInterface";
import TestResultSummary from "../school/test/components/TestResultSummary";

export default function Test() {
  const { id, clid } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { studentSchoolProfile } = useOutletContext();
  const TestData = useSelector((state) => state.testreducer);

  const [submission, setSubmission] = useState(null);
  const [test, setTest] = useState(null);
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [started, setStarted] = useState(false);
  const [initialTime, setInitialTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  /* ---------------- FETCH TEST ---------------- */
  useEffect(() => {
    if (!id) return;

    submitRequest({
      url: `/cbt/test/${id}/start`,
      method: "GET",
      onSuccess: (res) => {
        const fetchedTest = res.data || null;
        console.log(fetchedTest)
        setTest(fetchedTest);
        setQuestions(fetchedTest?.questions || []);
        setSubmission(res.submit_data || null);
        setScore(res.submit_data?.score)

        const duration =
          res.submit_data?.countdown || fetchedTest?.duration * 60;
        setInitialTime(Math.round((duration / 60) * 10) / 10);

        dispatch(
          TestAction.setAnswers({
            ...TestData,
            answers: res.submit_data?.response || {},
          })
        );
      },
      onError: () => toast.error("Failed to load test"),
    });
  }, [id]);

  /* ---------------- FLAGS ---------------- */
  const hasTakenTest =
    submission?.is_auto_submitted || submission?.is_user_submitted;
  const isLoading = test === null;
  const hasNoQuestions = Array.isArray(questions) && questions.length === 0;

  /* ---------------- RENDER FLOW ---------------- */
  if (isLoading) return <CircularLoading />;

  if (!test) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <h2 className="text-xl font-bold text-gray-700 mb-2">Test not found</h2>
        <p className="text-gray-500">The requested test could not be loaded.</p>
      </div>
    );
  }

  if (hasNoQuestions) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <h2 className="text-xl font-bold text-gray-700 mb-2">
          No questions available
        </h2>
        <p className="text-gray-500">
          This test has no questions yet. Please contact your teacher or try
          again later.
        </p>
      </div>
    );
  }

  if (hasTakenTest || submitted) {
    return (
      <TestResultSummary
        submission={submission}
        score={score}
        test={test}
        questions={questions}
        initialTime={initialTime}
      />
    );
  }

  if (!started) {
    return (
      <TestDetails
        submission={submission}
        test={test}
        questions={questions}
        studentSchoolProfile={studentSchoolProfile}
        initialTime={initialTime}
        onStart={() => setStarted(true)}
      />
    );
  }

  console.log(questions)
  return (
    <TestInterface
      submitted={submitted}
      setSubmitted={setSubmitted}
      setScore = {setScore}
      submission={submission}
      testId={id}
      test={test}
      questions={questions}
      initialTime={initialTime}
    />
  );
}
