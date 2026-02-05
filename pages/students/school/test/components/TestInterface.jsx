import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../../../../components/Button";
import { TestAction } from "../../../../../src/reducer/reducer";
import { submitRequest } from "../../../../../utils/submitRequest";

export default function TestInterface({
  testId,
  test,
  questions = [],
  initialTime = 0, // minutes
  submitted,
  setSubmitted,
  setScore,
}) {
  const dispatch = useDispatch();
  const answers = useSelector((s) => s.testreducer.answers || {});

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(initialTime * 60); // seconds

  const timerRef = useRef(null);
  const autosaveRef = useRef(null);
  const timeRef = useRef(timeLeft);
  const submittedRef = useRef(submitted);

  /* ---------------- SYNC REFS ---------------- */
  useEffect(() => {
    timeRef.current = timeLeft;
  }, [timeLeft]);

  useEffect(() => {
    submittedRef.current = submitted;
  }, [submitted]);

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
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

  /* ---------------- AUTO SAVE ---------------- */
  useEffect(() => {
    if (submittedRef.current) return;

    autosaveRef.current = setInterval(() => {
      submitRequest({
        url: `/cbt/test/${testId}/start`,
        method: "PUT",
        data: {
          response: answers,
          countdown: timeRef.current,
          auto_save: true,
        },
      });
    }, 2000);

    return () => clearInterval(autosaveRef.current);
  }, []);

  /* ---------------- TIME EXPIRED ---------------- */
  useEffect(() => {
    if (submittedRef.current) return;
    if (timeLeft > 0) return;

    handleSubmit();
  }, [timeLeft]);

  /* ---------------- SELECT ANSWER ---------------- */
  const selectAnswer = (qid, option) => {
    dispatch(
      TestAction.setAnswers({
        answers: {
          ...answers,
          [qid]: option,
        },
      }),
    );
  };

  /* ---------------- SUBMIT TEST ---------------- */
  const handleSubmit = () => {
    if (submittedRef.current) return;

    clearInterval(timerRef.current);
    clearInterval(autosaveRef.current);

    const score = Object.entries(answers).reduce((acc, [qid, ans]) => {
      const q = questions.find((x) => x.id == qid);
      return acc + (q?.answer === ans ? test?.score || 0 : 0);
    }, 0);

    submitRequest({
      url: `/cbt/test/${testId}/start`,
      method: "PUT",
      data: {
        response: answers,
        countdown: timeRef.current,
        auto_save: false,
        score: score,
      },
      onSuccess: () => {
        setSubmitted(true);
        setScore(score);
        toast.success("Test submitted successfully");
      },
      onError: (res) => {
        toast.error(res?.message || "Failed to submit test");
      },
    });
  };

  /* ---------------- GUARDS ---------------- */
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
  const selected = answers[q.id];

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <h2 className="font-semibold">
          Question {currentIndex + 1} / {questions.length}
        </h2>

        <div
          className={`flex items-center gap-1 font-semibold ${
            timeLeft < 60 ? "text-red-600" : ""
          }`}
        >
          <Clock className="w-4 h-4" />
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
        </div>
      </div>

      {/* Question */}
      <div className="bg-white p-6 rounded-xl shadow mb-4">
        <p className="mb-4 font-medium">{q.title}</p>

        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => selectAnswer(q.id, opt)}
              className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                selected === opt
                  ? "bg-sky-600 text-white border-sky-700"
                  : "bg-gray-100 border-gray-300 hover:bg-gray-200"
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
          const answered = answers[questions[i].id];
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
      <div className="flex justify-between mt-6">
        <Button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => i - 1)}
          Icon={ChevronLeft}
          text={"Prev"}
        />

        {currentIndex === questions.length - 1 ? (
          <Button onClick={handleSubmit} text={"Submit"} />
        ) : (
          <Button
            onClick={() => setCurrentIndex((i) => i + 1)}
            Icon={ChevronRight}
            text={"Next"}
          />
        )}
      </div>
    </div>
  );
}
