// src/pages/cbt/CreatorTestDetails/TestSettings.jsx
import { Pen } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";

const TestSettings = ({ test, setTest }) => {
  const [form, setForm] = useState({
    test_id: test.id,
    title: test.title || "",
    description: test.description || "",
    no_of_options_per_questions: test.no_of_options_per_questions || 4,
  });
  const [editing, setEditing] = useState(false);
  const { setIsLoading } = useLoadingContext();

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitEditTestForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/cbt/classroom/tests",
      method: "PUT",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status === "success") {
          setTest(response.data)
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
  const deleteTest = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/cbt/classroom/tests",
      method: "DELETE",
      data: form,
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

      {!editing ? (
        <>
          <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
            <p>
              <span className="font-medium">Title:</span> {test.title || "—"}
            </p>
            <p>
              <span className="font-medium">Description:</span>{" "}
              {test.description || "—"}
            </p>
            <p>
              <span className="font-medium">Options per Question:</span>{" "}
              {test.no_of_options_per_questions || "—"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
            <Button
              onClick={() => setEditing(true)}
              Icon={Pen}
              text={"Edit Test"}
            />

            <Button color="red" onClick={deleteTest} text={"Delete Test"} />
          </div>
        </>
      ) : (
        <form
          onSubmit={submitEditTestForm}
          className="space-y-4 sm:space-y-5 mt-2 sm:mt-3"
        >
          <Input
            label="Title"
            name="title"
            value={form.title || ""}
            onChange={(val) => handleChange("title", val)}
            placeholder="e.g. JavaScript First Test"
            required
          />
          <Input
            label="Description"
            name="description"
            value={form.description || ""}
            onChange={(val) => handleChange("description", val)}
            placeholder="Describe this exam"
            required
          />

          <Input
            type="number"
            min="2"
            max="6"
            label="Number of Options per Question"
            name="optionsCount"
            value={form.no_of_options_per_questions || 4}
            onChange={(val) => handleChange("optionsCount", val)}
            required
          />

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <Button
              type="button"
              color="gray"
              onClick={() => setEditing(false)}
              text={"Cancel"}
            />

            <Button type="submit" text={"Save changes"} />
          </div>
        </form>
      )}
    </div>
  );
};

export default TestSettings;
