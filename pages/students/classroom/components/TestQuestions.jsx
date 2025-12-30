import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { TestAction } from "../../../../../src/reducer/reducer";
import { submitRequest } from "../../../../../utils/submitRequest";



export default function TestQuestions({ testId, questions, scorePerQuestion }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { clid } = useParams();

  const answers = useSelector((s) => s.testreducer.answers || {});
  const timerRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(questions.length * 60);
  const [submitted, setSubmitted] = useState(false);

  /* ---------------- Timer ---------------- */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  /* ---------------- Auto Save ---------------- */
  useEffect(() => {
    if (submitted) return;

    submitRequest({
      url: `/cbt/test/${testId}`,
      method: "PUT",
      data: {
        response: answers,
        countdown: timeLeft,
        auto_save: true,
      },
    });

    if (timeLeft <= 0) handleSubmit();
  }, [timeLeft]);

  /* ---------------- Select Option ---------------- */
  const selectAnswer = (qid, option) => {
    dispatch(
      TestAction.setAnswers({
        answers: { ...answers, [qid]: option },
      })
    );
  };

  /* ---------------- Submit Test ---------------- */
  const handleSubmit = () => {
    clearInterval(timerRef.current);
    setSubmitted(true);

    const score = Object.entries(answers).reduce((acc, [qid, ans]) => {
      const q = questions.find((x) => x.id == qid);
      return acc + (q?.answer === ans ? scorePerQuestion : 0);
    }, 0);

    submitRequest({
      url: `/cbt/test/${testId}`,
      method: "PUT",
      data: {
        response: answers,
        countdown: timeLeft,
        auto_save: false,
        score,
      },
      onSuccess: () => {
        toast.success("Test submitted successfully");
        navigate(`/student-area/classroom/${clid}/tests`);
      },
    });
  };

  const q = questions[index];
  const selected = answers[q.id];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <h2 className="font-semibold">
          Question {index + 1} / {questions.length}
        </h2>
        <div className="flex items-center gap-1 font-semibold">
          <Clock className="w-4 h-4" />
          {Math.max(timeLeft, 0)}s
        </div>
      </div>

      {/* Question */}
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="mb-4 font-medium">{q.title}</p>

        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => selectAnswer(q.id, opt)}
              className={`w-full text-left px-4 py-2 rounded-lg border ${
                selected === opt
                  ? "bg-teal-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className="flex items-center gap-1 px-4 py-2 bg-gray-200 rounded-lg"
        >
          <ChevronLeft size={16} /> Prev
        </button>

        {index === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-teal-600 text-white rounded-lg"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={() => setIndex((i) => i + 1)}
            className="flex items-center gap-1 px-4 py-2 bg-teal-600 text-white rounded-lg"
          >
            Next <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
