import { Pen } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import { submitRequest } from "../../../utils/submitRequest";
import MockForm from "./components/MockForm";
import TestCard from "./components/TestCard";

export default function Mock() {
  const [tests, setTests] = useState(null);
  const [quota, setQuota] = useState(null);
  const { plan } = usePlanContext();
 const { setModalStatus } = useModalContext();
  const { setIsLoading } = useLoadingContext();
  document.title = "Mock Tests - SchoolMummy";

  // --- Load questions ---
  useEffect(() => {
    submitRequest({
      url: "/cbt/mock-test",
      method: "GET",
      setIsLoading,
      onSuccess: (res) => {
        setTests(res.data);
        setQuota(res.quota);
      },
      onError: () => {
        setTests([]);
        setQuota(false);
      },
    });
  }, []);

  return (
    <div className="p-2">
      <p className="text-sm text-gray-600">Mock Tests</p>
      <div className="mt-10">
        {tests != null && quota != null ? (
          <>
            {quota && (
              <div className="mb-10">
                <UpgradeWrapper
                  defaultPlan={plan}
                  used={quota.today}
                  text={"Upgrade now to create more tests"}
                  limits={[
                    { plan: "free", limit: 1 },
                    { plan: "studentlite", limit: 5 },
                    { plan: "studentpro", limit: 10 },
                    { plan: "basic", limit: 10 },
                    { plan: "standard", limit: 10 },
                  ]}
                  element={
                    <div className="flex justify-end">
                      <Button
                        onClick={() =>
                          setModalStatus(() => ({
                            isOpen: true,
                            content: (
                              <MockForm
                                setQuota={setQuota}
                                setTests={setTests}
                              />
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
