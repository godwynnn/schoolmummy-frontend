import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { submitRequest } from "../../../utils/submitRequest";

import TestDetails from "./components/TestDetails";
import TestInterface from "./components/TestInterface";

export default function Mock() {
  const { mid } = useParams();
  const [test, setTest] = useState(null);
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [started, setStarted] = useState(false);
  const [initialTime, setInitialTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  document.title="Mock Detail - SchoolMummy"

  /* ---------------- FETCH TEST ---------------- */
  useEffect(() => {
    if (!mid) return;

    submitRequest({
      url: `/cbt/mock-test/${mid}`,
      method: "GET",
      onSuccess: (res) => {
        const fetchedTest = res.data || null;
        setTest(fetchedTest);
        setQuestions(fetchedTest?.questions || []);
        setScore(res.data?.score)

        const duration = fetchedTest?.duration;
        setInitialTime(Math.round((duration / 60) * 10) / 10);

        // dispatch(
        //   TestAction.setAnswers({
        //     ...TestData,
        //     answers: res.data?.response || {},
        //   })
        // );
      },
      onError: () => toast.error("Failed to load test"),
    });
  }, [mid]);


  const hasNoQuestions = Array.isArray(questions) && questions.length === 0;

  /* ---------------- RENDER FLOW ---------------- */
  if (test == null) return <CircularLoading />;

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


  if (!started || submitted) {
    return (
    
      <TestDetails
        test={test}
        score={score}
        questions={questions}
        initialTime={initialTime}
        onStart={() => {
          setSubmitted(false)
          setStarted(true)}}
      />
    );
  }

  return (
    <TestInterface
      submitted={submitted}
      setSubmitted={setSubmitted}
      setScore = {setScore}
      testId={mid}
      setTest={setTest}
      test={test}
      questions={questions}
      initialTime={initialTime}
    />
  );
}
