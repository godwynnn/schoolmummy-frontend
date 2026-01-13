import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../../components/Button";
import Input from "../../../../../components/Input";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { usePlanContext } from "../../../../../contexts/PlanContext";
import UserUpgradeInfoCard from "../../../../../HOCS/UserUpgradeInfoCard";
import { submitRequest } from "../../../../../utils/submitRequest";

export default function AIQuestionForm({ test, setQuestions }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiForm, setAiForm] = useState({
    topics: [],
    description: test.description || "",
    numQuestions: 1,
  });
  const {plan} = usePlanContext()
  const { setModalStatus } = useModalContext();

  // --- AI Generation ---
  const handleGenerateAI = async () => {
    setIsGenerating(true);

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
        url: `/cbt/question/ai/${test.id}`,
        method: "POST",
        data: aiForm,
        setIsLoading: setIsGenerating,
        onSuccess: (response) => {
          if (response.status === "success") {
            // setMode("default");
            toast.success(`${aiForm.numQuestions} AI questions generated`);
            setQuestions((prev) => [...prev, ...response.data]);
            setModalStatus(false);
          }
        },
        onError: (response) => {
          toast.error("Failed to generate questions");
        },
      });
    } catch (err) {
      toast.error("Failed to generate questions");
    }

    // finally {
    //   setIsGenerating(false);
    // }
  };
  return (
    <UserUpgradeInfoCard
      requiredPlan="businessgo"
      activePlan={plan?.name}
      element={
        <div>
          {" "}
          <h3 className="text-base sm:text-lg font-semibold mb-3 text-purple-700">
            AI Question Generator
          </h3>
          <div className="space-y-4">
            <div>
              <label className="font-medium text-sm sm:text-base">
                Select Topics
              </label>
              <Input
                type="text"
                label={"Topics"}
                placeholder="e.g., Algebra, Trigonometry"
                required
                value={aiForm.topics}
                onChange={(v) =>
                  setAiForm((f) => ({
                    ...f,
                    topics: v,
                    // topics: v.split(",").map((t) => t.trim()),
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
                      onChange={(v) => setAiForm((f) => ({ ...f, description: v }))}
                    /> */}
            </div>

            <div>
              <label className="font-medium text-sm sm:text-base">
                Number of Questions
              </label>
              <Input
                type="number"
                label={"Number of questions"}
                min="1"
                max="50"
                value={aiForm.numQuestions}
                onChange={(v) =>
                  setAiForm((f) => ({
                    ...f,
                    numQuestions: parseInt(v) || 1,
                  }))
                }
                className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button
                onClick={handleGenerateAI}
                isLoading={isGenerating}
                disabled={isGenerating}
                text={"Generate"}
              />
            </div>
          </div>
        </div>
      }
    />
  );
}
