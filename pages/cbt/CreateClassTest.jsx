// src/pages/cbt/CreateClassTest.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import Input from "../../components/Input";
import CustomSelect from "../../components/CustomSelect";
import { testService } from "../../src/services/testService"; // ✅ your API layer

const CreateClassTest = ({ onCreated }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    school: "",
    campus: "",
    className: "",
    subject: "",
    testType: "",
    examType: "",
    optionsCount: 4,
  });

  // ✅ Controlled input handler
  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Submit form and refresh it after toast
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const created = await testService.createTest(form);

      // ✅ Toast feedback
      toast.success(`✅ "${form.title}" test created successfully!`, {
        duration: 4000,
        position: "top-center",
      });

      // ✅ Optional callback (e.g., to update "View All" list)
      if (onCreated) onCreated(created);

      // ✅ Reset form fields smoothly
      setForm({
        title: "",
        school: "",
        campus: "",
        className: "",
        subject: "",
        testType: "",
        examType: "",
        optionsCount: 4,
      });
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to create test. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-white shadow-lg rounded-2xl max-w-3xl mx-auto mt-6"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
        🧠 Create Class Test
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={(val) => handleChange("title", val)}
          placeholder="e.g. Basic 5"
          required
        />

        <Input
          label="School"
          name="school"
          value={form.school}
          onChange={(val) => handleChange("school", val)}
          placeholder="Enter school name"
          required
        />

        <Input
          label="Campus"
          name="campus"
          value={form.campus}
          onChange={(val) => handleChange("campus", val)}
          placeholder="e.g. Main Campus"
          required
        />

        <Input
          label="Class"
          name="className"
          value={form.className}
          onChange={(val) => handleChange("className", val)}
          placeholder="e.g. Primary 5"
          required
        />

        <Input
          label="Subject"
          name="subject"
          value={form.subject}
          onChange={(val) => handleChange("subject", val)}
          placeholder="e.g. Mathematics"
          required
        />

        <CustomSelect
          label="Test Type"
          name="testType"
          value={form.testType}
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
          value={form.examType}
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
          value={form.optionsCount}
          onChange={(val) => handleChange("optionsCount", val)}
          required
        />

        <div className="flex justify-center pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Test"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreateClassTest;
