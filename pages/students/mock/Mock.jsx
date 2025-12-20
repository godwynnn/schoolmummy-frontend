import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Edit,
  Loader2,
  PlusCircle,
  Save,
  Telescope,
  Trash2,
  X
} from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Form, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  createQuestion,
  deleteQuestion,
  fetchQuestions,
  syncQuestions,
  updateQuestion
} from "../../../src/services/questionService";
import { submitRequest } from "../../../utils/submitRequest";
import Input from "../../../components/Input";
import TestCard from "../cbt/components/TestCard";

let ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

export default function QuestionBank({ testId }) {
  // console.log(testId)
  const [questions, setQuestions] = useState([]);
  const [Tests, setTests] = useState([]);
  const [mode, setMode] = useState("default");
  const [editingId, setEditingId] = useState(null);
  const [editQuestion, setEditQuestion] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    options: Array(4).fill(''),
    answer: ""
  });
  const [aiForm, setAiForm] = useState({
    description: "",
    numQuestions: 1,
  });
  console.log(Tests)
  const [isSyncing, setIsSyncing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toast, setToast] = useState("");
  const [expandedAI, setExpandedAI] = useState(null); // 👈 NEW: track which AI question is expanded
  // console.log(expandedAI)
  const params = useParams()
  const navigate = useNavigate();
  const location = useLocation();
  const currentPathname = location.pathname;

  // --- Load questions ---
  useLayoutEffect(() => {
    const load = async () => {
      const data = await submitRequest({
        url: '/cbt/mock-test',
        method: "GET"
      })

      setTests(data?.data);
      // setNewQuestion({
      //   ...newQuestion,
      //   options: Array(data.data.no_of_options_per_questions).fill('')
      // })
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
      return

    }
    // console.log(newQuestion)
    // if (!newQuestion.text.trim()) return;
    const res = await createQuestion(testId, newQuestion);
    console.log(res)
    // const cleaned = { ...saved, options: [] };
    setQuestions((prev) => [...prev, res.data]);
    setMode("default");
    setNewQuestion({
      title: "",
      options: Array(4).fill(''),
      answer: ''
    });
    showToast("✅ Question saved successfully");
    // window.location.reload();
    navigate(currentPathname)
  };

  // --- AI Generation ---
  const handleGenerateAI = async () => {
    setIsGenerating(true);
    const csrftoken = localStorage.getItem("csrfToken");

    try {

      // fetch(`${ENDPOINT}/cbt/question/ai/${params.id}`, {
      //   method: 'POST',
      //   credentials: 'include', // ✅ equivalent to withCredentials: true
      //   headers: {
      //     'Content-Type': 'application/json',
      //     "X-CSRFToken": csrftoken,
      //   },
      //   body: JSON.stringify(aiForm),
      // }).then(async (response) => {
      //   const reader = response.body.getReader();
      //   const decoder = new TextDecoder();

      //   let result = '';

      //   while (true) {
      //     const { done, value } = await reader.read();
      //     if (done) break;

      //     const chunk = decoder.decode(value, { stream: true });
      //     // console.log('Chunk:', chunk); // ✅ you will see logs
      //     result += chunk;
      //   }

      //   // ✅ parse accumulated string
      //   return JSON.parse(result);
      // }).then((data => {
      //   console.log(data)
      // }));


      submitRequest({
        url: `/cbt/mock-test`,
        method: 'POST',
        data: aiForm,
        onSuccess: (response) => {
          console.log(response)
          if (response.status === 'success') {
            setMode("default");
            showToast(`✅ Generated ${aiForm.numQuestions} AI questions`);
            setIsGenerating(false);
            // setQuestions(response.data);
            // window.location.reload();
            navigate(`/student-area/mock/${response.data.id}`)
          }
        },
        onError: (response) => {
          showToast("❌ Failed to generate questions");
          setIsGenerating(false);
        }
      })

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
    console.log(updated)
    setQuestions((prev) =>
      prev.map((q) => (q.id === editQuestion.id ? { ...updated.data } : q))
    );

    setEditingId(null);
    setEditQuestion(null);
    showToast("✅ Question updated");
    navigate(currentPathname)
    // window.location.reload();
  };

  // --- Delete ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;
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
         {/* AI Form */}
      <AnimatePresence>
        {mode === "ai" && (
          <motion.div key="ai-form" {...slideDown} className="bg-purple-50 p-4 sm:p-6 rounded-lg mb-6 shadow">
            <h3 className="text-base sm:text-lg font-semibold mb-3 text-purple-700">🧠 AI Question Generator</h3>

            <div className="space-y-4">


              <div>
                <label className="font-medium text-sm sm:text-base">Number of Questions</label>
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

              <div>
                {/* <label className="font-medium text-sm sm:text-base">Describe the exam</label> */}
                <Input label={'Describe the exam'}
                  name={'Description'}
                  value={aiForm.description}
                  onChange={(v) => setAiForm((f) => ({ ...f, description: v }))}
                  type={'textarea'} aiAssist />
                {/* <textarea
                  rows={3}
                  className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
                  onChange={(e) => setAiForm((f) => ({ ...f, description: e.target.value }))}
                /> */}
              </div>



              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={handleGenerateAI}
                  disabled={isGenerating}
                  className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    : <Brain className="w-5 h-5 mr-2" />
                  }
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

      
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-teal-700 flex items-center gap-2">
            Question Bank
            {isSyncing && <Loader2 className="animate-spin text-teal-600 w-5 h-5" />}
          </h2>

          {mode === "default" && (

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => navigate(`/cbt/test/preview/${params.id}`)}
                className="flex items-center justify-center cursor-pointer bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition w-full sm:w-auto"
              >
                <Telescope className="w-5 h-5 mr-2" /> Preview
              </button>

              <button
                onClick={() => setMode("ai")}
                className="flex items-center justify-center bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition w-full sm:w-auto"
              >
                <PlusCircle className="w-5 h-5 mr-2" /> Add Question
              </button>
            </div>
          )}


        </div>

        <div className="grid grid-cols-3 max-sm:grid-cols-2 gap-2">

         {Tests.map((test,idx)=>{
            return <TestCard 
            test={test}
            url={`/student-area/mock/${test.id}`}
            
            />
        })}
        </div>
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
            className="fixed top-4 right-4 bg-teal-600 text-white px-4 py-2 rounded-lg shadow-md z-50 text-sm sm:text-base"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>



   









      {/* Questions List */}
      
    </div>
  );
}

