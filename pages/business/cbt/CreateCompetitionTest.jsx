// src/pages/cbt/CreateCompetitionTest.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import Input from "../../../components/Input";
import CustomSelect from "../../../components/CustomSelect";

const CreateCompetitionTest = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    organizer: "",            // ✅ Nothing selected by default
    organization: "",
    competitionDate: "",
    applicationDeadline: "",
    hasAgeLimit: "",
    minAge: "",
    maxAge: "",
    isBasicEducation: "",
    classes: [],
    subjects: [],
  });

  // Example organizations (replace with API later)
  const organizations = [
    { title: "Eden International Academy", value: "eden-academy" },
    { title: "Bright Minds School", value: "bright-minds" },
    { title: "Future Scholars", value: "future-scholars" },
  ];

  const classes = [
    "Nursery 1", "Nursery 2", "Primary 1", "Primary 2", "Primary 3",
    "Primary 4", "Primary 5", "JSS 1", "JSS 2", "SS 1", "SS 2", "SS 3",
  ];

  const subjects = [
    "Mathematics", "English", "Science", "Social Studies",
    "Computer Studies", "Civic Education",
  ];

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: prev[name].includes(value)
        ? prev[name].filter((v) => v !== value)
        : [...prev[name], value],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: If organizer = organization but none selected
    if (form.organizer === "organization" && !form.organization) {
      toast.error("Please select an organization");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      toast.success("🏆 Competition Test Created Successfully!");
      console.log("Competition Test Data:", form);
      setLoading(false);

      setForm({
        title: "",
        organizer: "",
        organization: "",
        competitionDate: "",
        applicationDeadline: "",
        hasAgeLimit: "",
        minAge: "",
        maxAge: "",
        isBasicEducation: "",
        classes: [],
        subjects: [],
      });
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-white shadow-lg rounded-2xl max-w-3xl mx-auto mt-6 mb-10"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
        🏆 Create Competition Test
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={(val) => handleChange("title", val)}
          placeholder="Enter competition title"
          required
        />

        <CustomSelect
          label="Organizer"
          name="organizer"
          value={form.organizer}
          onChange={(val) => handleChange("organizer", val)}
          options={[
            { title: "Me", value: "me" },
            { title: "Organization", value: "organization" },
          ]}
          placeholder="Select organizer"
          required
        />

        {/* Show organization dropdown only if organizer = organization */}
        {form.organizer === "organization" && (
          <CustomSelect
            label="Organization"
            name="organization"
            value={form.organization}
            onChange={(val) => handleChange("organization", val)}
            options={organizations}
            placeholder="Select your organization"
            required
          />
        )}

        <Input
          type="datetime-local"
          label="Competition Date and Time"
          name="competitionDate"
          value={form.competitionDate}
          onChange={(val) => handleChange("competitionDate", val)}
          required
        />

        <Input
          type="datetime-local"
          label="Application Deadline"
          name="applicationDeadline"
          value={form.applicationDeadline}
          onChange={(val) => handleChange("applicationDeadline", val)}
          required
        />

        {/* Age Limit */}
        <CustomSelect
          label="Is there an age limit for this competition?"
          name="hasAgeLimit"
          value={form.hasAgeLimit}
          onChange={(val) => handleChange("hasAgeLimit", val)}
          options={[
            { title: "No", value: "No" },
            { title: "Yes", value: "Yes" },
          ]}
          placeholder="Select option"
          required
        />

        {form.hasAgeLimit === "Yes" && (
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              label="Minimum Age"
              name="minAge"
              value={form.minAge}
              onChange={(val) => handleChange("minAge", val)}
              placeholder="e.g. 10"
              required
            />
            <Input
              type="number"
              label="Maximum Age"
              name="maxAge"
              value={form.maxAge}
              onChange={(val) => handleChange("maxAge", val)}
              placeholder="e.g. 15"
              required
            />
          </div>
        )}

        {/* Education Level */}
        <CustomSelect
          label="Is this competition for basic education level?"
          name="isBasicEducation"
          value={form.isBasicEducation}
          onChange={(val) => handleChange("isBasicEducation", val)}
          options={[
            { title: "Yes", value: "Yes" },
            { title: "No", value: "No" },
          ]}
          placeholder="Select option"
          required
        />

        {form.isBasicEducation === "Yes" && (
          <>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Classes
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {classes.map((cls) => (
                  <label
                    key={cls}
                    className="flex items-center space-x-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={form.classes.includes(cls)}
                      onChange={() => handleCheckboxChange("classes", cls)}
                    />
                    <span>{cls}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Subjects
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {subjects.map((subj) => (
                  <label
                    key={subj}
                    className="flex items-center space-x-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={form.subjects.includes(subj)}
                      onChange={() => handleCheckboxChange("subjects", subj)}
                    />
                    <span>{subj}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Submit Button */}
        <div className="flex justify-center pt-6">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Competition"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreateCompetitionTest;
