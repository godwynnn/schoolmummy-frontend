import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { TestAction } from "../../../../src/reducer/reducer";
import { fetchCompetitionQuestions } from "../../../../src/services/questionService";
import { submitRequest } from "../../../../utils/submitRequest";

export default function TestQuestions() {
  const { id, clid } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState(null);
  const [competition, setCompetition] = useState(null);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [initialTime, setInitialTime] = useState(null);
  const timerRef = useRef(null);
  const dispatch = useDispatch();
  const TestData = useSelector((state) => state.testreducer);
  const { classroom } = useOutletContext();

  useEffect(() => {
    if (!classroom) return;

    submitRequest({
      url: "/cbt/classroom/tests",
      method: "GET",
      params: {
        classroom_id: classroom.id,
      },
      onSuccess: (response) => {
        if (response?.data) {
          const found = response.data.find((ts) => ts.id == id);
          setTest(found || false);
        }
      },
      onError: () => {
        setTest(false);
      },
    });
  }, [classroom, id]);

  useEffect(() => {
    if (test) {
      submitRequest({
        url: "/cbt/test/questions",
        params: { test_id: test.id },
        method: "GET",
        onSuccess: (response) => {
          setQuestions(response.data);
        },
        onError: () => {
          setQuestions([]);
        },
      });
    }
  }, [test]);

  // useEffect(() => {
  //   if (questions) {
  //     updateTest()
  //     // console.log("User updated:", TestData);
  //   }
  // }, [questions, TestData]);

  const submitTest = () => {
    // Logic to submit the test responses
    submitRequest({
      url: `/cbt/test/${id}/start`,
      data: {
        response: TestData.answers,
        countdown: timeLeft,
        auto_save: false,
        score: totalScore,
      },
      method: "PUT",
      onSuccess: (response) => {
        toast.success("Test submitted successfully!");
        navigate(`/studentarea/classroom/${clid}/tests`);
      },
    });
  };

  // console.log(timeLeft)
  const updateTest = () => {
    // Logic to submit the test responses
    submitRequest({
      url: `/cbt/test/${id}/start`,
      data: {
        response: TestData.answers,
        countdown: timeLeft,
        auto_save: true,
      },
      method: "PUT",
      onSuccess: (response) => {
        // console.log(response)
        toast.success("✅ Test submitted successfully!");
        // navigate("/cbt");
      },
    });
  };

  // 🧩 Load competition details + questions
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const qData = await fetchCompetitionQuestions(id);
        setCompetition(qData.data);

        // const [qData,details] = await Promise.all([
        //   // fetchCompetitionDetails(Number(id)),
        //   fetchCompetitionQuestions(id),
        // ]);

        // setCompetition(details);

        // setQuestions(qData?.length ? qData : [
        //   {
        //     id: 999,
        //     question: "What is 2 + 2?",
        //     options: [
        //       { title: "3", is_correct: false },
        //       { title: "4", is_correct: true },
        //       { title: "5", is_correct: false },
        //       { title: "22", is_correct: false },
        //     ],
        //     correctAnswer: "4",
        //   },
        // ]);

        // 🕐 Default timer: use backend duration (minutes) or fallback to 5 mins
        const duration = qData.submit_data?.countdown || 5;
        setTimeLeft(duration);

        setInitialTime(duration / 60);
        dispatch(
          TestAction.setAnswers({
            ...TestData,
            answers: qData.submit_data?.response,
          }),
        );
        setLoading(false);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load competition data");
      }
    };

    loadData();
  }, [id]);

  // 🕒 Countdown timer
  useEffect(() => {
    if (started && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (started && timeLeft === 0) {
      handleSubmit();
    }
    updateTest(); // auto-submit
    return () => clearInterval(timerRef.current);
  }, [started, timeLeft]);

  const startTest = () => {
    if (!questions.length) {
      toast.error("No questions to start the test.");
      return;
    }
    setStarted(true);
  };

  const handleSelect = (optionTitle) => {
    setAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: optionTitle,
    }));
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex((i) => i + 1);
  };

  const goPrevious = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleJump = (index) => setCurrentIndex(index);

  const handleSubmit = () => {
    clearInterval(timerRef.current);
    setShowResults(true);
    submitTest();
  };

  const totalScore = Object.entries(TestData.answers).reduce(
    (score, [qid, ans]) => {
      if (questions) {
        // console.log(score, qid, ans)

        const q = questions.find((q) => q?.id == qid);

        return score + (q?.answer == ans ? competition.score : 0);
      }
    },
    0,
  );

  const formatTime = (sec) => {
    // console.log(sec)
    if (sec) {
      const h = Math.floor(sec / 3600)
        .toString()
        .padStart(2, "0");
      const m = Math.floor((sec % 3600) / 60)
        .toString()
        .padStart(2, "0");
      const s = (sec % 60).toString().padStart(2, "0");
      return `${h}:${m}:${s}`;
    }
  };

  if (loading || !competition) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-teal-600">
        <Loader2 className="animate-spin w-10 h-10 mb-3" />
        <p>Loading competition...</p>
      </div>
    );
  }

  if (!questions?.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
        <p className="text-2xl font-semibold text-gray-700 mb-3">
          No questions available yet
        </p>
      </div>
    );
  }

  if (!started) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="text-2xl font-bold text-teal-700 mb-3">
          {competition.title}
        </h1>
        <div className="bg-white shadow-lg p-6 rounded-2xl max-w-md w-full text-gray-700">
          <p className="mb-3 text-sm">
            You are about to begin the test. The competition will last{" "}
            <strong>{formatTime(timeLeft) || 5} minutes</strong>.
          </p>
          <ul className="text-left text-sm mb-4 list-disc list-inside">
            <li>Once started, the countdown will begin automatically.</li>
            <li>Navigate using Next, Previous, or question number buttons.</li>
            <li>Click Submit when finished or when time runs out.</li>
          </ul>
          <button
            onClick={startTest}
            className="mt-3 px-6 py-3 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition"
          >
            Start Test
          </button>
        </div>
      </motion.div>
    );
  }

  const q = questions[currentIndex];
  const selected = TestData.answers[q.id];
  // console.log(q)
  // console.log(competition)

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      {/* Header with timer */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-lg font-semibold text-teal-700">
          Question {currentIndex + 1} / {questions.length}
        </h1>
        <div
          className={`flex items-center gap-2 font-semibold ${
            timeLeft < 60 ? "text-red-600" : "text-teal-700"
          }`}
        >
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
        <div
          className="bg-teal-600 h-2 rounded-full transition-all"
          style={{
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
          }}
        ></div>
      </div>

      {/* Question */}
      <motion.div
        key={q.id}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.3 }}
        className="bg-white shadow-md p-6 rounded-2xl"
      >
        <p className="text-gray-800 font-medium mb-4">{q.title}</p>

        {/* Options */}
        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => {
                dispatch(
                  TestAction.setAnswers({
                    ...TestData,
                    answers: { ...(TestData.answers || {}), [q.id]: opt },
                  }),
                );
                // setAnswers((prev) => ({
                //   ...prev,
                //   // selected: opt,
                //   [q.id]: opt

                // }));
                //  updateTest()
              }}
              className={`w-full text-left px-4 py-2 rounded-xl border transition ${
                selected == opt
                  ? "bg-teal-600 text-white border-teal-700"
                  : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-700"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Question Number Boxes */}
      <div className="grid grid-cols-8 sm:grid-cols-10 gap-2 mt-6 justify-center">
        {questions.map((_, i) => {
          const answered = answers[questions[i].id];
          const isActive = currentIndex === i;
          return (
            <button
              key={i}
              onClick={() => handleJump(i)}
              className={`w-8 h-8 rounded-md font-medium text-sm transition ${
                isActive
                  ? "bg-teal-700 text-white"
                  : answered
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "bg-gray-300 text-gray-700 hover:bg-gray-400"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          onClick={goPrevious}
          disabled={currentIndex === 0}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            currentIndex === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 transition"
          >
            Submit Test
          </button>
        ) : (
          <button
            onClick={goNext}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results Modal */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl text-center"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold text-teal-700 mb-3">
                Test Completed 🎉
              </h2>
              <p className="text-gray-600 mb-2">
                Time Used: <strong>{formatTime(timeLeft)}</strong>
              </p>
              <p className="text-gray-700 text-lg mb-4">
                Your Score:{" "}
                <span className="font-semibold text-teal-700">
                  {totalScore} /{" "}
                  {parseInt(questions.length * competition.score)}
                </span>
              </p>

              <button
                onClick={() =>
                  navigate(`/studentarea/classrooms/${clid}/tests`)
                }
                className="mt-5 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
              >
                Back to Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
