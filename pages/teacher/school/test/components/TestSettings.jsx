// src/pages/cbt/CreatorTestDetails/TestSettings.jsx
import { Pen } from "lucide-react";
import { toast } from "react-hot-toast";
import { useOutletContext } from "react-router-dom";
import Button from "../../../../../components/Button";
import { useLoadingContext } from "../../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../../contexts/ModalContext";
import { submitRequest } from "../../../../../utils/submitRequest";
import AddEditTestForm from "../../../school/test/components/AddEditTestForm";

const TestSettings = ({ test, setTest}) => {
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
  const { schoolProfile, classProfile } = useOutletContext();

  const deleteTest = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/cbt/classroom/tests",
      method: "DELETE",
      data: { test_id: test.id },
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          toast.success("Test updated sucessfully");
        } else {
          toast.error(response.error || "Failed to create test.");
        }
      },
      onError: (res) => {
        toast.error(res.error || "Error creating test.");
      },
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this test?")) {
      onDelete(form.id);
      toast.error("🗑️ Test deleted!");
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-white rounded-2xl shadow-md max-w-3xl mx-auto w-full">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 text-center sm:text-left">
        Test Settings
      </h2>
      <>
        <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
          <p>
            <span className="font-medium">Subject:</span> {test.subject.name}
          </p>
          <p>
            <span className="font-medium">Description:</span>{" "}
            {test.description || "—"}
          </p>
          <p>
            <span className="font-medium">Instruction:</span>{" "}
            {test.instruction || "—"}
          </p>
          <p>
            <span className="font-medium">Options per Question:</span>{" "}
            {test.no_of_options_per_questions || "—"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
          <Button
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <AddEditTestForm test={test} setTest={setTest} classProfile={classProfile} />,
                title: `${test ? "Edit": 'Create'} Test`
              }))
            }
            Icon={Pen}
            text={"Edit Test"}
          />

          <Button color="red" onClick={deleteTest} text={"Delete Test"} />
        </div>
      </>
    </div>
  );
};

export default TestSettings;
