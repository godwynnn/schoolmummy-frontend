import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { submitRequest } from "../../../utils/submitRequest";

function CreateClassroom() {
  const { setIsLoading, isLoading } = useLoadingContext();
  const { sid } = useParams(); // school id from url
  const [name, setName] = useState("");
  const navigate = useNavigate();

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
        navigate(`/teacher-workspace/classrooms/${response.classroom.id}`);
      },
      onError:()=>{
        setIsLoading(false)
      },
      onFinally: () => setIsLoading(false),
    });
  };

  return (
    <section className="p-5 flex justify-center">
      <div className="w-full max-w-md border border-gray-300 rounded-2xl p-6 text-center">
        <h2 className="text-center text-2xl font-semibold mb-5">
          Create Classroom
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            placeholder="Enter classroom name"
            value={name}
            label={'Classroom Name'}
            onChange={(v) => setName(v)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <div className="text-center">

          <Button
            
            text={"Create"}
            disabled={!name.trim() || isLoading}
          />
          </div>
        </form>
      </div>
    </section>
  );
}

export default CreateClassroom;
