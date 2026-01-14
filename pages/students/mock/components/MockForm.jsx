import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Button from "../../../../components/Button";
import CustomSelect from "../../../../components/CustomSelect";
import Input from "../../../../components/Input";
import PageUpgradeWrapper from "../../../../components/PageUpgradeWrapper";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { usePlanContext } from "../../../../contexts/PlanContext";
import { useStudentMockTestsContext } from "../../../../contexts/student/StudentMockTestsContext";
import { submitRequest } from "../../../../utils/submitRequest";

export default function MockForm() {
  const { setModalStatus } = useModalContext();
  const { tests, getTests, quota, setTests } = useStudentMockTestsContext();
  const [aiForm, setAiForm] = useState({
    description: "",
    numQuestions: "",
  });
  const { isLoading, setIsLoading } = useLoadingContext();
  const { plan } = usePlanContext();
  const [NOQOptions, setNOQOptions] = useState([]);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!plan || plan?.name == "free")
      setNOQOptions([{ value: "10", title: "10" }]);
    else if (plan.name.toLowerCase() == "studentlite")
      setNOQOptions([
        { value: "10", title: "10" },
        { value: "20", title: "20" },
      ]);
    else
      setNOQOptions([
        { value: "10", title: "10" },
        { value: "20", title: "20" },
        { value: "30", title: "30" },
      ]);
  }, [plan]);

  useEffect(() => {
    let emptyFields = 0;
    Object.entries(aiForm).forEach((entry) => {
      const [key, value] = entry;
      if (value === "") {
        emptyFields++;
      }
    });

    if (emptyFields) setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [aiForm]);

  const handleGenerateAI = async () => {
    submitRequest({
      url: `/cbt/mock-test`,
      method: "POST",
      data: aiForm,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          getTests();
          setModalStatus(false);
          navigate(`/student-area/mock/${response.data.id}`);
        }
      },
      onError: (response) => {
        toast.error(
          response.error || "Mock test could not be created. Try again later"
        );
      },
    });
  };

  return (
    <PageUpgradeWrapper
      plan={plan}
      used={quota.today}
      text={"Upgrade now to create more tests"}
      limits={[
        { plan: "free", limit: 1 },
        { plan: "studentlite", limit: 5 },
        { plan: "family", limit: 5 },
        { plan: "businessgo", limit: 5 },
        { plan: "businessplus", limit: 5 },
        { plan: "premium", limit: 5 },
      ]}
      element={
        <div className="space-y-4">
          <div>
            <CustomSelect
              label={"Number of questions"}
              options={NOQOptions}
              value={aiForm.numQuestions}
              onChange={(v) =>
                setAiForm((f) => ({
                  ...f,
                  numQuestions: v,
                }))
              }
              className="w-full mt-1 border border-purple-200 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <Input
              label={"Describe the exam"}
              name={"Description"}
              value={aiForm.description}
              onChange={(v) => setAiForm((f) => ({ ...f, description: v }))}
              type={"textarea"}
              aiAssist
            />
          </div>

          <div className="flex items-center">
            <Button
              onClick={handleGenerateAI}
              disabled={btnDisabled || isLoading}
              isLoading={isLoading}
              text={"Generate"}
            />
          </div>
        </div>
      }
    />
  );
}
