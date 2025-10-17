// src/pages/cbt/CreateClassTest.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Input from "../../components/Input";
import CustomSelect from "../../components/CustomSelect";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useNavigate, useLocation } from "react-router-dom";

const CreateClassTest = () => {
  const { schoolProfiles } = useSchoolProfilesContext();
  const { setIsLoading } = useLoadingContext();
  const [selectedAcademicCycle, setSelectedAcademicCycle] = useState("");
  const { setSnackBarContext } = useSnackBarContext();
  const navigate = useNavigate();
  const location = useLocation();

  const onCreated = location.state?.onCreated; // ✅ get callback from CbtHome

  const [loading, setLoading] = useState(false);
  const [campusOptions, setCampusOptions] = useState([]);
  const [btnDisabled, setBtnStatus] = useState(true);

  const [form, setForm] = useState({
    title: "",
    school: "",
    campus: "",
    class: "",
    subject: "",
    academic_cycle_id: "",
    test_type: "",
    duration: 60,
    no_of_options_per_questions: 4,
  });

  // ✅ Enable or disable submit button
  useEffect(() => {
    const hasEmpty = Object.values(form).some((val) => val === "");
    setBtnStatus(hasEmpty);
  }, [form]);

  // ✅ Update campus list based on selected school
  useEffect(() => {
    if (form.school) {
      const campus =
        schoolProfiles.find((s) => s.id === form.school)?.campuses || [];
      setCampusOptions(campus.map((c) => ({ title: c.name, value: c.id })));
    } else {
      setCampusOptions([]);
    }
  }, [form.school, schoolProfiles]);

  // ✅ Submit handler
  const submitAddTestForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoading(true);

    submitRequest({
      url: "/cbt/test",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(false);
        setLoading(false);

        if (response.status === "success") {
          const createdTest = response.test;

          // ✅ Success feedback
          setSnackBarContext({
            isOpen: true,
            message: `"${createdTest.title}" created successfully!`,
          });

          // ✅ Reset form
          setForm({
            title: "",
            school: "",
            campus: "",
            class: "",
            subject: "",
            academic_cycle_id: "",
            test_type: "",
            duration: 60,
            no_of_options_per_questions: 4,
          });

          // ✅ Trigger dashboard refresh if callback exists
          if (onCreated) {
            onCreated(createdTest);
          }

          // ✅ Navigate back to CBT home (dashboard)
          navigate("/cbt", { state: { refresh: true } });
        } else {
          toastMessage("error", response.error || "Failed to create test.");
        }
      },
      onError: (error) => {
        toastMessage("error", error.error || "Error creating test.");
        setIsLoading(false);
        setLoading(false);
      },
    });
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

      <form onSubmit={submitAddTestForm} className="space-y-4">
        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={(val) => setForm((p) => ({ ...p, title: val }))}
          placeholder="e.g. Basic 5"
          required
        />

        <CustomSelect
          label="School"
          name="school"
          options={
            schoolProfiles?.map((s) => ({ title: s.name, value: s.id })) || []
          }
          value={form.school}
          onChange={(val) =>
            setForm((p) => ({ ...p, school: val, campus: "" }))
          }
          placeholder="Select school"
          required
        />

        <CustomSelect
          label="Campus"
          name="campus"
          value={form.campus}
          options={campusOptions}
          onChange={(val) => setForm((p) => ({ ...p, campus: val }))}
          placeholder="Select campus"
          required
        />

        <CustomSelect
          label="Class"
          name="class"
          options={
            schoolProfiles
              ?.find((s) => s.id === form.school)
              ?.classes.map((cls) => ({ title: cls.name, value: cls.id })) || []
          }
          value={form.class}
          onChange={(val) => setForm((p) => ({ ...p, class: val }))}
          placeholder="Select class"
          required
        />

        <CustomSelect
          label="Subject"
          name="subject"
          value={form.subject}
          onChange={(val) => setForm((p) => ({ ...p, subject: val }))}
          options={
            schoolProfiles
              ?.find((s) => s.id === form.school)
              ?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
          }
          placeholder="Select subject"
          required
        />

        <CustomSelect
          label="Academic Cycle"
          name="academic_cycle_id"
          options={
            schoolProfiles
              ?.find((s) => s.id === form.school)
              ?.academic_cycles?.map((cycle) => ({
                title: `${cycle.name} ${cycle.session?.name || ""}`,
                value: cycle.id,
              })) || []
          }
          value={form.academic_cycle_id}
          onChange={(val) => setForm((p) => ({ ...p, academic_cycle_id: val }))}
          placeholder="Select academic cycle"
          required
        />

        <CustomSelect
          label="Test Type"
          name="test_type"
          value={form.test_type}
          onChange={(val) => setForm((p) => ({ ...p, test_type: val }))}
          options={[
            { title: "Class Test", value: "class" },
            { title: "Mid Term Exam", value: "midterm" },
            { title: "Final Exam", value: "final" },
          ]}
          required
        />

        <Input
          type="number"
          min="2"
          max="6"
          label="Number of Options per Question"
          name="no_of_options_per_questions"
          value={form.no_of_options_per_questions}
          onChange={(val) =>
            setForm((p) => ({ ...p, no_of_options_per_questions: val }))
          }
          required
        />

        <Input
          type="number"
          min="10"
          max="120"
          label="Duration (minutes)"
          name="duration"
          value={form.duration}
          onChange={(val) => setForm((p) => ({ ...p, duration: val }))}
          required
        />

        <div className="flex justify-center pt-4">
          <button
            type="submit"
            disabled={btnDisabled || loading}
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
