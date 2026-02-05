import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Edit,
  Loader2,
  PlusCircle,
  Save,
  Telescope,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Input from "../../../../components/Input";
import {
  createQuestion,
  deleteQuestion,
  fetchQuestions,
  syncQuestions,
  updateQuestion,
} from "../../../../src/services/questionService";
import { submitRequest } from "../../../../utils/submitRequest";

export default function QuestionBank({ testId }) {
  // console.log(testId)
  const [questions, setQuestions] = useState([]);
  const [mode, setMode] = useState("default");
  const [editingId, setEditingId] = useState(null);
  const [editQuestion, setEditQuestion] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    options: Array(4).fill(""),
    answer: "",
  });
  const [aiForm, setAiForm] = useState({
    topics: [],
    description: "",
    numQuestions: 1,
  });
  // console.log(aiForm)
  const [isSyncing, setIsSyncing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toast, setToast] = useState("");
  const [expandedAI, setExpandedAI] = useState(null); // 👈 NEW: track which AI question is expanded
  // console.log(expandedAI)
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPathname = location.pathname;

  // --- Load questions ---
  useLayoutEffect(() => {
    const load = async () => {
      const data = await fetchQuestions(testId);

      setQuestions(data.data.questions);
      setNewQuestion({
        ...newQuestion,
        options: Array(data.data.no_of_options_per_questions).fill(""),
      });
    };
    load();
  }, [testId]);

  // --- Auto sync ---
  useEffect(() => {
    const interval = setInterval(async () => {
      if (navigator.onLine) {
        setIsSyncing(true);
        await syncQuestions();
        setIsSyncing(false);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const slideDown = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.35, ease: "easeOut" },
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  // --- Manual Save ---
  const handleSaveManual = async () => {
    if (newQuestion.title.length == 0) {
      showToast("Title field can't be empty");
      return;
    }
    // console.log(newQuestion)
    // if (!newQuestion.text.trim()) return;
    const res = await createQuestion(testId, newQuestion);
    // const cleaned = { ...saved, options: [] };
    setQuestions((prev) => [...prev, res.data]);
    setMode("default");
    setNewQuestion({
      title: "",
      options: Array(4).fill(""),
      answer: "",
    });
    showToast("✅ Question saved successfully");
    // window.location.reload();
    navigate(currentPathname);
  };

  // --- AI Generation ---
  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      // const mockQuestions = Array.from({ length: aiForm.numQuestions }).map((_, i) => ({
      //   text: `AI Generated Question ${i + 1} - ${aiForm.topics.join(", ")}`,
      //   options: [
      //     { title: "Option A", is_correct: false },
      //     { title: "Option B", is_correct: true },
      //     { title: "Option C", is_correct: false },
      //     { title: "Option D", is_correct: false },
      //   ],
      // }));

      // const saved = [];
      // for (const q of mockQuestions) {
      //   const created = await createAIQuestion(testId, q.text, q.options);
      //   saved.push({ ...created, options: q.options }); // preserve options for reveal later
      // }

      // But hide them initially
      // const cleaned = saved.map((q) => ({ ...q, showOptions: false }));
      // setQuestions((prev) => [...prev, ...cleaned]);
      submitRequest({
        url: `/cbt/question/ai/${params.id}`,
        method: "POST",
        data: aiForm,
        onSuccess: (response) => {
          if (response.status === "success") {
            setMode("default");
            showToast(`✅ Generated ${aiForm.numQuestions} AI questions`);
            setIsGenerating(false);
            setQuestions(response.data);
            // window.location.reload();
            navigate(currentPathname);
          }
        },
        onError: (response) => {
          showToast("❌ Failed to generate questions");
          setIsGenerating(false);
        },
      });
    } catch (err) {
      console.error("AI generation failed:", err);
      showToast("❌ Failed to generate questions");
    }
    // finally {
    //   setIsGenerating(false);
    // }
  };

  // --- Edit / Update ---
  const handleEdit = (q) => {
    setEditingId(q.id);
    setEditQuestion(JSON.parse(JSON.stringify(q)));
  };

  const handleUpdate = async () => {
    // console.log(editQuestion.id)
    // if (!editQuestion.text.trim()) return;
    const updated = await updateQuestion(editQuestion.id, editQuestion);
    setQuestions((prev) =>
      prev.map((q) => (q.id === editQuestion.id ? { ...updated.data } : q)),
    );

    setEditingId(null);
    setEditQuestion(null);
    showToast("✅ Question updated");
    navigate(currentPathname);
    // window.location.reload();
  };

  // --- Delete ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?"))
      return;
    await deleteQuestion(id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    showToast("🗑️ Question deleted");
  };

  // --- Toggle AI Option Reveal ---
  const toggleAIExpand = (id) => {
    setExpandedAI((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative px-3 sm:px-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-sky-700 flex items-center gap-2">
          Question Bank
          {isSyncing && (
            <Loader2 className="animate-spin text-sky-600 w-5 h-5" />
          )}
        </h2>

        {mode === "default" && (
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate(`/cbt/test/preview/${params.id}`)}
              className="flex items-center justify-center cursor-pointer bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition w-full sm:w-auto"
            >
              <Telescope className="w-5 h-5 mr-2" /> Preview
            </button>

            <button
              onClick={() => setMode("select")}
              className="flex items-center justify-center bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition w-full sm:w-auto"
            >
              <PlusCircle className="w-5 h-5 mr-2" /> Add Question
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -20, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed top-4 right-4 bg-sky-600 text-white px-4 py-2 rounded-lg shadow-md z-50 text-sm sm:text-base"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mode Selector */}
      <AnimatePresence>
        {mode === "select" && (
          <motion.div
            key="select"
            {...slideDown}
            className="bg-sky-50 p-4 sm:p-6 rounded-lg mb-6 shadow text-center"
          >
            <p className="text-gray-700 mb-4 font-medium text-sm sm:text-base">
              How would you like to add questions?
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setMode("ai")}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                <Brain className="w-5 h-5" /> Generate Using AI
              </button>
              <button
                onClick={() => setMode("manual")}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
              >
                <PlusCircle className="w-5 h-5" /> Add Manually
              </button>
              <button
                onClick={() => setMode("default")}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Form */}
      <AnimatePresence>
        {mode === "ai" && (
          <motion.div
            key="ai-form"
            {...slideDown}
            className="bg-purple-50 p-4 sm:p-6 rounded-lg mb-6 shadow"
          >
            <h3 className="text-base sm:text-lg font-semibold mb-3 text-purple-700">
              🧠 AI Question Generator
            </h3>

            <div className="space-y-4">
              <div>
                <label className="font-medium text-sm sm:text-base">
                  Select Topics
                </label>
                <input
                  type="text"
                  className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
                  placeholder="e.g., Algebra, Trigonometry"
                  required
                  onChange={(e) =>
                    setAiForm((f) => ({
                      ...f,
                      topics: e.target.value,
                      // topics: e.target.value.split(",").map((t) => t.trim()),
                    }))
                  }
                />
              </div>

              <div>
                {/* <label className="font-medium text-sm sm:text-base">Describe the exam</label> */}
                <Input
                  label={"Describe the exam"}
                  name={"Description"}
                  value={aiForm.description}
                  onChange={(v) => setAiForm((f) => ({ ...f, description: v }))}
                  type={"textarea"}
                  aiAssist
                />
                {/* <textarea
                  rows={3}
                  className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
                  onChange={(e) => setAiForm((f) => ({ ...f, description: e.target.value }))}
                /> */}
              </div>

              <div>
                <label className="font-medium text-sm sm:text-base">
                  Number of Questions
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={aiForm.numQuestions}
                  onChange={(e) =>
                    setAiForm((f) => ({
                      ...f,
                      numQuestions: parseInt(e.target.value) || 1,
                    }))
                  }
                  className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={handleGenerateAI}
                  disabled={isGenerating}
                  className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  {isGenerating ? (
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  ) : (
                    <Brain className="w-5 h-5 mr-2" />
                  )}
                  Generate
                </button>
                <button
                  onClick={() => setMode("default")}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manual Form */}
      <AnimatePresence>
        {mode === "manual" && (
          <motion.div
            key="manual-form"
            {...slideDown}
            className="bg-sky-50 p-4 sm:p-6 rounded-lg mb-6 shadow"
          >
            <h3 className="text-base sm:text-lg font-semibold mb-3 text-sky-700">
              ✍️ Add Manual Question
            </h3>

            <input
              type="text"
              placeholder="Enter question title..."
              value={newQuestion.title}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, title: e.target.value })
              }
              required
              className="w-full border border-sky-200 rounded-lg px-3 py-2 text-sm sm:text-base"
            />

            <div className="mt-4 space-y-3">
              {newQuestion.options.map((opt, i) => {
                // console.log(opt);
                return (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3"
                  >
                    <input
                      type="text"
                      placeholder={`Option ${String.fromCharCode(65 + i)}`}
                      onChange={(e) => {
                        const updated = [...newQuestion.options];
                        updated[i] = e.target.value;
                        setNewQuestion({ ...newQuestion, options: updated });
                      }}
                      className="flex-1 border border-sky-200 rounded-lg px-3 py-2 text-sm sm:text-base w-full"
                    />
                    <label className="flex items-center gap-1 text-xs sm:text-sm">
                      <input
                        type="checkbox"
                        checked={
                          opt !== "" && opt == newQuestion.answer ? true : false
                        }
                        onChange={(e) => {
                          // console.log(e.target.value)
                          // const updated = [...newQuestion.options];
                          // updated[i].answer = e.target.value;
                          setNewQuestion({
                            ...newQuestion,
                            answer: e.target.value,
                          });
                        }}
                        value={opt}
                      />
                      Correct
                    </label>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button
                onClick={handleSaveManual}
                className="flex items-center justify-center px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
              >
                <Save className="w-5 h-5 mr-2" /> Save
              </button>
              <button
                onClick={() => setMode("default")}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q) => {
          // console.log(q.id)

          return (
            <div
              key={q.id}
              onClick={() =>
                // q.generated_by_ai &&
                toggleAIExpand(q.id)
              }
              className={`relative bg-white border border-sky-100 p-4 sm:p-5 rounded-xl shadow-sm overflow-hidden cursor-pointer ${
                q.aiGenerated ? "hover:bg-gray-50 transition" : ""
              }`}
            >
              {q.generated_by_ai && (
                <motion.span
                  key={`badge-${q.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-2 right-3 text-[8px] text-gray-400 italic font-light"
                >
                  AI Generated
                </motion.span>
              )}

              {editingId === q.id ? (
                <>
                  <input
                    type="text"
                    className="w-full border border-sky-200 rounded-lg px-3 py-2 mb-3 text-sm sm:text-base"
                    value={editQuestion.title}
                    onChange={(e) =>
                      setEditQuestion({
                        ...editQuestion,
                        title: e.target.value,
                      })
                    }
                  />
                  <div className="space-y-2">
                    {editQuestion.options.map((opt, i) => (
                      <div
                        key={i}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3"
                      >
                        <input
                          type="text"
                          className="flex-1 border border-sky-200 rounded-lg px-3 py-2 text-sm sm:text-base w-full"
                          value={opt}
                          onChange={(e) => {
                            const updated = [...editQuestion.options];
                            updated[i] = e.target.value;
                            setEditQuestion({
                              ...editQuestion,
                              options: updated,
                            });
                          }}
                        />
                        <label className="flex items-center gap-1 text-xs sm:text-sm">
                          <input
                            type="checkbox"
                            checked={opt == editQuestion.answer ? true : false}
                            value={opt}
                            onChange={(e) => {
                              // console.log(opt,editQuestion.answer,e.target.value)
                              // const updated = [...editQuestion.options];
                              // updated[i].is_correct = e.target.checked;
                              setEditQuestion({
                                ...editQuestion,
                                answer: e.target.value,
                              });
                            }}
                          />
                          Correct
                        </label>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 mt-3">
                    <button
                      onClick={handleUpdate}
                      className="flex items-center justify-center px-3 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
                    >
                      <Save className="w-4 h-4 mr-2" /> Update
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditQuestion(null);
                      }}
                      className="flex items-center justify-center px-3 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                    >
                      <X className="w-4 h-4 mr-2" /> Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-medium text-gray-800 mb-3 text-sm sm:text-base">
                    {q.title}
                  </p>

                  {/* 👇 AI-generated question reveal animation */}
                  <AnimatePresence>
                    {expandedAI === q.id && (
                      <motion.ul
                        key={`options-${q.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-1 mb-3"
                      >
                        {q.options?.map((opt, i) => (
                          <li
                            key={i}
                            className="px-3 py-1 rounded-md text-xs sm:text-sm bg-gray-100 text-gray-600 border border-gray-200"
                          >
                            {/* {opt.title} */}
                            {opt}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  {!q.generated_by_ai && (
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3">
                      <button
                        onClick={() => handleEdit(q)}
                        className={`flex items-center justify-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition`}
                      >
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(q.id)}
                        className="flex items-center justify-center px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
