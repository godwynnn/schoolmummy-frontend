import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useModalContext } from "../../../contexts/ModalContext";
import { usePlanContext } from "../../../contexts/PlanContext";
import UserUpgradeInfoCard from "../../../HOCS/UserUpgradeInfoCard";
import { submitRequest } from "../../../utils/submitRequest";

function CreateClassroom() {
  const { setIsLoading, isLoading } = useLoadingContext();
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { setModalStatus } = useModalContext();
  const { plan } = usePlanContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);

    await submitRequest({
      url: "/classroom/classrooms",
      method: "POST",
      data: { name },
      asJson: true,
      onSuccess: (response) => {
        setModalStatus(false);
        navigate(`/teacher-workspace/classrooms/${response.classroom.id}`);
      },
      onError: () => {
        setIsLoading(false);
      },
      onFinally: () => setIsLoading(false),
    });
  };

  return (
    <UserUpgradeInfoCard
      requiredPlan="basic"
      activePlan={plan?.name}
      element={
        <section className="p-5 flex justify-center">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="text"
              placeholder="Enter classroom name"
              value={name}
              label={"Classroom Name"}
              onChange={(v) => setName(v)}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div className="text-center">
              <Button text={"Create"} disabled={!name.trim() || isLoading} />
            </div>
          </form>
        </section>
      }
    />
  );
}

export default CreateClassroom;
