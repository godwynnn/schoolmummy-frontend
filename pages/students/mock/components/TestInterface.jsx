import { BrainCircuit, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import Button from "../../../../components/Button";
import { submitRequest } from "../../../../utils/submitRequest";

export default function TestInterface({
  testId,
  questions = [],
  initialTime = 0, // minutes
  submitted,
  setSubmitted,
  setScore,
  setTest,
  test,
}) {
  /* ---------------- STATE ---------------- */
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(initialTime * 60); // seconds

  /* ---------------- REFS ---------------- */
  const timerRef = useRef(null);
  const submittedRef = useRef(submitted);

  /* ---------------- SYNC SUBMITTED ---------------- */
  useEffect(() => {
    submittedRef.current = submitted;
  }, [submitted]);

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (test.is_submitted) return;
    if (submittedRef.current) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  /* ---------------- AUTO SUBMIT ON TIMEOUT ---------------- */
  useEffect(() => {
    if (test.is_submitted) return;

    if (timeLeft !== 0) return;
    if (submittedRef.current) return;

    handleSubmit(true);
  }, [timeLeft]);

  /* ---------------- SELECT ANSWER ---------------- */
  const selectAnswer = (questionIndex, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  /* ---------------- SCORE CALCULATION ---------------- */
  const calculateScore = () => {
    let score = 0;

    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        score += 1;
      }
    });

    return score;
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = (isAutoSubmit = false) => {
    if (submittedRef.current) return;
    if (test.is_submitted) return;

    submittedRef.current = true;
    clearInterval(timerRef.current);

    const score = calculateScore();

    submitRequest({
      url: `/cbt/mock-test/${testId}`,
      method: "PUT",
      data: {
        score,
        auto_submitted: isAutoSubmit,
      },
      onSuccess: (res) => {
        setSubmitted(true);
        setTest(res.data);
        setScore(score);
        toast.success(
          isAutoSubmit
            ? "Time up! Test auto-submitted."
            : "Test submitted successfully",
        );
      },
      onError: (res) => {
        toast.error(res?.message || "Failed to submit test");
      },
    });
  };

  /* ---------------- GUARD ---------------- */
  if (!questions.length) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 font-medium">
          No questions available for this test.
        </p>
      </div>
    );
  }

  const q = questions[currentIndex];
  const selected = answers[currentIndex];

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen flex items-center justify-center p-2">
      <div className=" bg-gray-50 p-2 max-w-3xl">
        {/* Header */}
        <div className="flex justify-between mb-4">
          <h2 className="font-semibold">
            Question {currentIndex + 1} / {questions.length}
          </h2>
          {!test.is_submitted && (
            <div
              className={`flex items-center gap-1 font-semibold ${
                timeLeft < 60 ? "text-red-600" : ""
              }`}
            >
              <Clock className="w-4 h-4" />
              {Math.floor(timeLeft / 60)}:
              {String(timeLeft % 60).padStart(2, "0")}
            </div>
          )}
        </div>

        {/* Question */}
        <div className="bg-white p-3 rounded-xl shadow mb-4 relative">
          <p className="mb-4 font-medium">{q.question}</p>
          {q.explanation && test.is_submitted && (
            <div className="p-2 max-h-60 overflow-y-auto bg-gray-200 rounded-xl mb-4 w-full">
              <p className="font-medium text-indigo-800 rounded-xl bg-indigo-50 px-3 flex items-center justify-center gap-1">
                <BrainCircuit size={20} /> AI Insight
              </p>
              {/* <p className="text-sm mt-3 font-medium">{q.question}</p> */}
              <p className="text-sm mt-3">{q.explanation}</p>
            </div>
          )}

          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() =>
                  !test.is_submitted && selectAnswer(currentIndex, opt)
                }
                className={`w-full text-left px-4 py-2 rounded-lg border transition  ${
                  test.is_submitted
                    ? opt == q.answer && "bg-green-600 text-white"
                    : "cursor-pointer hover:bg-gray-200"
                } ${
                  selected === opt
                    ? "bg-sky-600 text-white border-sky-700 hover:bg-sky-600"
                    : "bg-gray-100 border-gray-300 "
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="grid grid-cols-8 sm:grid-cols-10 gap-2 mt-6">
          {questions.map((_, i) => {
            const answered = answers[i] !== undefined;
            const active = currentIndex === i;

            return (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-8 h-8 rounded-md text-sm font-medium ${
                  active
                    ? "bg-sky-700 text-white"
                    : answered
                      ? "bg-green-500 text-white"
                      : "bg-gray-300 text-gray-700"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-2 mt-6">
          <Button
            disabled={currentIndex === 0}
            className="w-auto"
            onClick={() => setCurrentIndex((i) => i - 1)}
            Icon={ChevronLeft}
            text="Prev"
          />

          {currentIndex === questions.length - 1 ? (
            test.is_submitted ? (
              <Button
                className="w-auto"
                onClick={() => setSubmitted(true)}
                text="Close"
              />
            ) : (
              <Button
                className="w-auto"
                onClick={() => handleSubmit(false)}
                text="Submit"
              />
            )
          ) : (
            <Button
              onClick={() => setCurrentIndex((i) => i + 1)}
              Icon={ChevronRight}
              className="w-auto"
              text="Next"
            />
          )}
        </div>
      </div>
    </div>
  );
}
