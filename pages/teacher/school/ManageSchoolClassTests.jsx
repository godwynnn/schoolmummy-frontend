import { Pen } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import UpgradeInfoCard from "../../../HOCS/UpgradeInfoCard";
import { submitRequest } from "../../../utils/submitRequest";
import TestCard from "../../students/cbt/components/TestCard";
import AddEditTestForm from "./test/components/AddEditTestForm";

export default function ManageSchoolClassTests() {
  const { classProfile } = useOutletContext();
  const navigate = useNavigate();
  const params = useParams();
  const { setIsLoading } = useLoadingContext();
  const [tests, setTests] = useState(null);
  const { setModalStatus } = useModalContext();

  useEffect(() => {
    submitRequest({
      url: "/cbt/school/class/tests",
      method: "GET",
      params: {
        school_class_id: classProfile.school_class.id,
        school_id: classProfile.school.id,
      },
      onSuccess: (response) => {
        setTests(response.data);
      },

      onError: (res) => {
        setTests(false);
      },
    });
  }, []);

  return (
    <UpgradeInfoCard
      requiredPlan="standard"
      activePlan={classProfile.school.plan?.name}
      element={
        <div className="p-2">
          {/* Header */}
          <div className="mb-8">
            <p className="text-gray-600">Tests Manager</p>
          </div>

          <div className="flex items-center justify-end mb-10">
            <Button
              onClick={() =>
                setModalStatus(() => ({
                  isOpen: true,
                  content: (
                    <AddEditTestForm
                      setTests={setTests}
                      classProfile={classProfile}
                    />
                  ),
                  title: "Assign Class",
                }))
              }
              Icon={Pen}
              text={"Create Test"}
            />
          </div>

          <div>
            <div className="mt-10 w-full">
              {tests != null ? (
                tests?.length > 0 ? (
                  <div>
                    <div className="grid sm:grid-cols-2 gap-5 max-w-7xl mt-10">
                      {tests.map((test, i) => (
                        <TestCard test={test} key={i} url={`${test.id}`} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
                    <p className="text-sm">You have not created any test</p>
                  </div>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        </div>
      }
    />
  );
}
