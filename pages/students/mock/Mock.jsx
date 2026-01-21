import { Pen } from "lucide-react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { useStudentMockTestsContext } from "../../../contexts/student/StudentMockTestsContext";
import MockForm from "./components/MockForm";
import TestCard from "./components/TestCard";

export default function Mock() {
  const { tests, getTests, quota, setTests } = useStudentMockTestsContext();
  const { plan } = usePlanContext();
  const { setModalStatus } = useModalContext();
  const { setIsLoading } = useLoadingContext();
  document.title = "Mock Tests - SchoolMummy";

  return (
    <div className="">
      <div className="">
        <p className="text-sm font-semibold">Mock Tests</p>
      </div>{" "}
      <div className="mt-10">
        {tests != null && quota != null ? (
          <>
            {quota && (
              <div className="mb-10">
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={quota.today}
                  max={quota.today >= 10}
                  text={"Your daily quota is exhausted. Will reset tomorrow."}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "studentlite", limit: 5 },
                    { plan: "family", limit: 5 },
                    { plan: "businessgo", limit: 5 },
                    { plan: "businessplus", limit: 5 },
                    { plan: "premium", limit: 5 },
                  ]}
                  element={
                    <div className="flex justify-end">
                      <Button
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: (
                              <MockForm getTests={getTests} quota={quota} />
                            ),
                            title: "Create Mock Test",
                          }))
                        }
                        Icon={Pen}
                        text={"Create test"}
                      />
                    </div>
                  }
                />
              </div>
            )}

            {tests.length ? (
              <div className="grid sm:grid-cols-2  gap-4">
                {tests.map((test, idx) => {
                  return <TestCard test={test} />;
                })}
              </div>
            ) : (
              <p>You have not created any test yet.</p>
            )}
          </>
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}
