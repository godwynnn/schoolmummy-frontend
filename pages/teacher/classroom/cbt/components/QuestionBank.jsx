import { Dropdown, DropdownItem } from "flowbite-react";
import { AnimatePresence, motion } from "framer-motion";
import { Brain, Edit, Pen, PlusCircle, Save, Trash2, X } from "lucide-react";

import { useEffect, useLayoutEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Button from "../../../../../components/Button";
import CircularLoading from "../../../../../components/CircularLoading";
import { useModalContext } from "../../../../../contexts/ModalContext";
import {
  deleteQuestion,
  updateQuestion
} from "../../../../../src/services/questionService";
import { submitRequest } from "../../../../../utils/submitRequest";
import AIQuestionForm from "./AIQuestionForm";
import ManualQuestionForm from "./ManualQuestionForm";

export default function QuestionBank({ test }) {
  // console.log(test.id)
  const [questions, setQuestions] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editQuestion, setEditQuestion] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    options: Array(4).fill(""),
    answer: "",
  });

  const [expandedAI, setExpandedAI] = useState(null); // 👈 NEW: track which AI question is expanded
  // console.log(expandedAI)
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPathname = location.pathname;
  const { setModalStatus } = useModalContext();

  useEffect(() => {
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
  }, []);

  useLayoutEffect(() => {
    const load = async () => {
      setNewQuestion({
        ...newQuestion,
        options: Array(test.no_of_options_per_questions).fill(""),
      });
    };
    load();
  }, [test.id]);

  // --- Auto sync ---
  // useEffect(() => {
  //   const interval = setInterval(async () => {
  //     if (navigator.onLine) {
  //       setIsSyncing(true);
  //       await syncQuestions();
  //       setIsSyncing(false);
  //     }
  //   }, 15000);
  //   return () => clearInterval(interval);
  // }, []);

  const slideDown = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.35, ease: "easeOut" },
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
      prev.map((q) => (q.id === editQuestion.id ? { ...updated.data } : q))
    );

    setEditingId(null);
    setEditQuestion(null);
    toast.success("✅ Question updated");
    navigate(currentPathname);
    // window.location.reload();
  };

  // --- Delete ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?"))
      return;
    await deleteQuestion(id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    toast.success("🗑️ Question deleted");
  };

  // --- Toggle AI Option Reveal ---
  const toggleAIExpand = (id) => {
    setExpandedAI((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative p-2">
      <div className="flex justify-between flex-wrap items-center">
        <div>
          <p>{questions ? questions.length: 0} questions</p>
        </div>
        <Dropdown
          placement="auto"
          label={
            <Button
              // onClick={() => setMode("select")}
              Icon={PlusCircle}
              text={"Add question"}
            />
          }
          arrowIcon={false}
          inline
        >
          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <AIQuestionForm test={test} setQuestions={setQuestions} />
                ),
                title: `AI Question Generation`,
              }))
            }
          >
            <Brain size={18} />
            <span>Generate with AI</span>
          </DropdownItem>

          <DropdownItem
            className="flex items-center gap-2"
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: (
                  <ManualQuestionForm
                    test={test}
                    newQuestion={newQuestion}
                    setNewQuestion={setNewQuestion}
                    setQuestions={setQuestions}
                  />
                ),
                title: `Add Questions`,
              }))
            }
          >
            <Pen size={18} />
            <span>Add manually</span>
          </DropdownItem>
        </Dropdown>
      </div>

      {/* Questions List */}
      <div className="space-y-4 mt-10">
        {questions != null ? (
          questions.length ? (
            questions.map((q) => (
              <div
                key={q.id}
                onClick={() =>
                  // q.generated_by_ai &&
                  toggleAIExpand(q.id)
                }
                className={`relative bg-white border border-teal-100 p-4 sm:p-5 rounded-xl shadow-sm overflow-hidden cursor-pointer ${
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
                      className="w-full border border-teal-200 rounded-lg px-3 py-2 mb-3 text-sm sm:text-base"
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
                            className="flex-1 border border-teal-200 rounded-lg px-3 py-2 text-sm sm:text-base w-full"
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
                              checked={
                                opt == editQuestion.answer ? true : false
                              }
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
                        className="flex items-center justify-center px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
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
            ))
          ) : (
            <p>No questions yet</p>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}
