// src/pages/cbt/CreatorTestDetails/TestSettings.jsx
import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import Input from "../../components/Input";
import CustomSelect from "../../components/CustomSelect";

const TestSettings = ({ test, onUpdate, onDelete }) => {
  const [form, setForm] = useState(test || {});
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setForm(test || {});
  }, [test]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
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
              <span className="font-medium">Subject:</span>{" "}
              {form.subject || "—"}
            </p>
            <p>
              <span className="font-medium">Class:</span> {form.className || "—"}
            </p>
            <p>
              <span className="font-medium">Term:</span> {form.term || "—"}
            </p>
            <p>
              <span className="font-medium">Date:</span> {form.date || "—"}
            </p>
            <p>
              <span className="font-medium">Max Participants:</span>{" "}
              {form.maxParticipants || "—"}
            </p>
            <p>
              <span className="font-medium">Mode:</span> {form.mode || "—"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
            <button
              onClick={() => setEditing(true)}
              className="w-full sm:w-auto px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all"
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
            label="Test Title"
            name="title"
            value={form.title || ""}
            onChange={handleChange}
            required
          />

          <Input
            label="Subject"
            name="subject"
            value={form.subject || ""}
            onChange={handleChange}
            required
          />

          <Input
            label="Class"
            name="className"
            value={form.className || ""}
            onChange={handleChange}
            required
          />

          <Input
            label="Term"
            name="term"
            value={form.term || ""}
            onChange={handleChange}
            required
          />

          <Input
            type="date"
            label="Date"
            name="date"
            value={form.date || ""}
            onChange={handleChange}
            required
          />

          <Input
            type="number"
            label="Max Participants"
            min="1"
            name="maxParticipants"
            value={form.maxParticipants || ""}
            onChange={handleChange}
            required
          />

          <CustomSelect
            label="Mode"
            name="mode"
            value={form.mode || ""}
            onChange={(e) =>
              handleSelectChange("mode", e.target ? e.target.value : e)
            }
            options={[
              { title: "For my class/school", value: "class" },
              { title: "I want to host a competition", value: "competition" },
            ]}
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
              className="w-full sm:w-auto px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all"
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
