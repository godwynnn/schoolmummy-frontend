// src/pages/cbt/CreatorTestDetails/TestSettings.jsx
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";

const TestSettings = ({ test, onUpdate, onDelete }) => {
  const [form, setForm] = useState(test || {});
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setForm(test || {});
  }, [test]);

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(form);
    toast.success("✅ Test settings updated!");
    setEditing(false);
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
        ⚙️ Test Settings
      </h2>

      {!editing ? (
        <>
          <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
            <p>
              <span className="font-medium">Title:</span> {form.title || "—"}
            </p>
            <p>
              <span className="font-medium">School:</span> {form.school || "—"}
            </p>
            <p>
              <span className="font-medium">Campus:</span> {form.campus || "—"}
            </p>
            <p>
              <span className="font-medium">Class:</span>{" "}
              {form.className || "—"}
            </p>
            <p>
              <span className="font-medium">Subject:</span>{" "}
              {form.subject || "—"}
            </p>
            <p>
              <span className="font-medium">Test Type:</span>{" "}
              {form.testType || "—"}
            </p>
            <p>
              <span className="font-medium">Exam Type:</span>{" "}
              {form.examType || "—"}
            </p>
            <p>
              <span className="font-medium">Options per Question:</span>{" "}
              {form.optionsCount || "—"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
            <button
              onClick={() => setEditing(true)}
              className="w-full sm:w-auto px-4 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition-all"
            >
              Edit Test
            </button>
            <button
              onClick={handleDelete}
              className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
            >
              Delete Test
            </button>
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 sm:space-y-5 mt-2 sm:mt-3"
        >
          <Input
            label="Title"
            name="title"
            value={form.title || ""}
            onChange={(val) => handleChange("title", val)}
            placeholder="e.g. Basic 5"
            required
          />

          <Input
            label="School"
            name="school"
            value={form.school || ""}
            onChange={(val) => handleChange("school", val)}
            placeholder="Enter school name"
            required
          />

          <Input
            label="Campus"
            name="campus"
            value={form.campus || ""}
            onChange={(val) => handleChange("campus", val)}
            placeholder="e.g. Main Campus"
            required
          />

          <Input
            label="Class"
            name="className"
            value={form.className || ""}
            onChange={(val) => handleChange("className", val)}
            placeholder="e.g. Primary 5"
            required
          />

          <Input
            label="Subject"
            name="subject"
            value={form.subject || ""}
            onChange={(val) => handleChange("subject", val)}
            placeholder="e.g. Mathematics"
            required
          />

          <CustomSelect
            label="Test Type"
            name="testType"
            value={form.testType || ""}
            onChange={(val) => handleChange("testType", val)}
            options={[
              { title: "Class Test", value: "class" },
              { title: "Mid Term Exam", value: "midterm" },
              { title: "Final Exam", value: "final" },
            ]}
            required
          />

          <CustomSelect
            label="Exam Type"
            name="examType"
            value={form.examType || ""}
            onChange={(val) => handleChange("examType", val)}
            options={[
              { title: "Objective (MCQ)", value: "objective" },
              { title: "Theory", value: "theory" },
              { title: "Mixed", value: "mixed" },
            ]}
            required
          />

          <Input
            type="number"
            min="2"
            max="6"
            label="Number of Options per Question"
            name="optionsCount"
            value={form.optionsCount || 4}
            onChange={(val) => handleChange("optionsCount", val)}
            required
          />

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="w-full sm:w-auto px-4 py-2 bg-gray-300 text-gray-700 rounded-xl hover:bg-gray-400 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition-all"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TestSettings;
