import { Pen } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Button from "../../../../components/Button";
import CircularLoading from "../../../../components/CircularLoading";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import { usePlanContext } from "../../../../contexts/PlanContext";
import UserUpgradeInfoCard from "../../../../HOCS/UserUpgradeInfoCard";
import { submitRequest } from "../../../../utils/submitRequest";
import AddEditTestForm from "./components/AddEditTestForm";
import TestCard from "./components/TestCard";

export default function ManageTests() {
  const { classroom } = useOutletContext();
  const { setIsLoading } = useLoadingContext();
  const [tests, setTests] = useState(null);
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    // Fetch tests from API (mocked here)
    submitRequest({
      url: "/cbt/classroom/tests",
      setIsLoading,
      method: "GET",
      params: { classroom_id: classroom.id },
      onSuccess: (response) => {
        setTests(response.data);
      },
      onError: () => {
        setTests([]);
      },
    });
  }, []);
  const { plan } = usePlanContext();

  return (
    <div className="p-2">
      {/* Header */}
      <div className="mb-8">
        <p className="text-gray-600">Test Manager</p>
      </div>

      <UserUpgradeInfoCard
        requiredPlan="standard"
        activePlan={plan?.name}
        element={
          <>
            <div className="flex items-center justify-end mb-10">
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: (
                      <AddEditTestForm
                        classroom={classroom}
                        setTests={setTests}
                      />
                    ),
                    title: "Create Test",
                  }))
                }
                Icon={Pen}
                text={"Create test"}
              />
            </div>

            <div>
              {tests != null ? (
                tests.length ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {tests.map((test, i) => (
                      <TestCard test={test} key={i} classroom={classroom} />
                    ))}
                  </div>
                ) : (
                  <p>No tests created.</p>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          </>
        }
      />
    </div>
  );
}
