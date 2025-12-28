import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";
import TestQuestions from "./components/TestQuestions";

export default function Test() {
  const { tid } = useParams();
  const { studentSchoolProfile } = useOutletContext();

  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const { isLoading, setIsLoading } = useLoadingContext();
  const [started, setStarted] = useState(false);

  /* ---------------- Fetch Test ---------------- */
  useEffect(() => {
    submitRequest({
      url: "/cbt/student/school/tests",
      method: "GET",
      setIsLoading,
      params: {
        test_id: tid,
        school_id: studentSchoolProfile.school.id,
        school_class_id: studentSchoolProfile.class_profile.school_class.id,
      },
      onSuccess: (res) => {
        setTest(res.data);
        setQuestions(res.data.questions);
      },
      onError: () => {
        setQuestions(false);
        setTest(false);
      },
    });
  }, []);


  if (isLoading) {
    return <CircularLoading />;
  }

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No questions available.
      </div>
    );
  }

  if (!started) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h1 className="text-xl font-bold text-teal-700 mb-3">{test?.title}</h1>

        <Button onClick={() => setStarted(true)} text={"Start test"} />
      </div>
    );
  }

  /* ---------------- Render Test Interface ---------------- */
  return (
    <TestQuestions
      testId={id}
      questions={questions}
      scorePerQuestion={test.score}
    />
  );
}
