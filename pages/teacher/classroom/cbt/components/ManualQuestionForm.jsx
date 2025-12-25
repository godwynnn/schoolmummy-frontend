import toast from "react-hot-toast";
import Button from "../../../../../components/Button";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { createQuestion } from "../../../../../src/services/questionService";

export default function ManualQuestionForm({
  test,
  setNewQuestion,
  newQuestion,
  setQuestions,
}) {
      const { setModalStatus } = useModalContext();
    
  // --- Manual Save ---
  const handleSaveManual = async () => {
    if (newQuestion.title.length == 0) {
      showToast("Title field can't be empty");
      return;
    }
    const res = await createQuestion(test.id, newQuestion);
    setQuestions((prev) => [...prev, res.data]);
    setNewQuestion({
      title: "",
      options: Array(4).fill(""),
      answer: "",
    });
    toast.success("✅ Question saved successfully");
    setModalStatus(false);
  };

  return (
    <div>
      <h3 className="text-base sm:text-lg font-semibold mb-3 text-teal-700">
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
        className="w-full border border-teal-200 rounded-lg px-3 py-2 text-sm sm:text-base"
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
                className="flex-1 border border-teal-200 rounded-lg px-3 py-2 text-sm sm:text-base w-full"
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
        <Button onClick={handleSaveManual} text={"Save"} />
      </div>
    </div>
  );
}
