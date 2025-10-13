// src/pages/cbt/CreateClassTest.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import Input from "../../components/Input";
import CustomSelect from "../../components/CustomSelect";
import { testService } from "../../src/services/testService"; // ✅ your API layer
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import { use } from "react";
import { submitRequest } from "../../utils/submitRequest";
import toastMessage from "../../utils/toast";
import { useSnackBarContext } from "../../contexts/SnackBarContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useNavigate } from "react-router-dom";
import { duration } from "@mui/material";

const CreateClassTest = ({ onCreated }) => {
    const { schoolProfiles } = useSchoolProfilesContext();
  const [loading, setLoading] = useState(false);
  const [campusOptions, setCampusOptions] = useState([]);
  const { setIsLoading } = useLoadingContext();
  const { setSnackBarContext } = useSnackBarContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    school: "",
    campus: "",
    class: "",
    subject: "",
    test_type: "",
    duration: 60,
    no_of_options_per_questions: 4,
  });

    const [btnDisabled, setBtnStatus] = useState(true);

  // ✅ Controlled input handler
    const submitAddTestForm = async (e) => {
      e.preventDefault();
      setIsLoading(() => true);
      submitRequest({
        url: "/cbt/test",
        data: form,
        method: "POST",
        setIsLoading,
        onSuccess: (response) => {
          setIsLoading(() => false);
  
          if (response["status"] == "success") {
            setSnackBarContext(() => ({
              isOpen: true,
              message: "Test added",
            }));
            // setSchoolProfiles((_) => response.profiles);
            navigate(`/cbt/test/${response.test.id}`);
          } else if (response["status"] == "error") {
            toastMessage("error", response["error"]);
          }
        },
        onError: (error) => {
          toastMessage("error", error.error);
          setIsLoading(() => false);
        },
      });
    };

      useEffect(() => {
        let emptyFields = 0;
        Object.entries(form).forEach((entry) => {
          const [key, value] = entry;
          if (value === '') {
            emptyFields++;
          }
        });
    
        if (emptyFields) setBtnStatus(() => true);
        else setBtnStatus(() => false);
      }, [form]);

  useEffect(() => {
    if (form.school) {
      const campus = schoolProfiles.find((s) => s.id === form.school)?.campuses || [];
      setCampusOptions(campus.map((c) => ({ title: c.name, value: c.id })));
    } else {
      setCampusOptions([]);
    }
  }, [form.school, schoolProfiles]);

  console.log({ form, btnDisabled });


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

      <form onSubmit={
        submitAddTestForm
      } className="space-y-4">
        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={(val) =>
            setForm((prev) => ({ ...prev, title: val }))
          }
          placeholder="e.g. Basic 5"
          required
        />

        <CustomSelect
          label="School"
          name="school"
          options={schoolProfiles?.map((school) => ({
            title: school.name,
            value: school.id,
          })) || []}
          value={form.school}
          onChange={(val) => 
            setForm((prev) => ({ ...prev, school: val, campus: "" }))
          }
          placeholder="Enter school name"
          required
        />

        <CustomSelect
          label="Campus"
          name="campus"
          value={form.campus}
          options={campusOptions}
          onChange={(val) => 
            setForm((prev) => ({ ...prev, campus: val }))
          }
          placeholder="e.g. Main Campus"
          required
        />

        <CustomSelect
          label="Class"
          name="class"
          options={schoolProfiles
            ?.find((s) => s.id === form.school)
            ?.classes.map((cls) => ({ title: cls.name, value: cls.id })) || []} 
          value={form.class}
          onChange={(val) => 
            setForm((prev) => ({ ...prev, class: val }))
          }
          placeholder="e.g. Primary 5"
          required
        />

        <CustomSelect
          label="Subject"
          name="subject"
          value={form.subject}
          onChange={(val) => 
            setForm((prev) => ({ ...prev, subject: val }))
          }
          options={schoolProfiles
            ?.find((s) => s.id === form.school)
            ?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []}
          placeholder="e.g. Mathematics"
          required
        />



        <CustomSelect
          label="Test Type"
          name="test"
          value={form.test_type}
          onChange={(val) => setForm((prev) => ({ ...prev, test_type: val }))}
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
          name="optionsCount"
          value={form.no_of_options_per_questions}
          onChange={(val) => setForm((prev) => ({ ...prev, no_of_options_per_questions: val }))}
          required
        />
        <Input
          type="number"
          min="10"
          max="120"
          label="Duration (in minutes)"
          name="duration"
          value={form.duration}
          onChange={(val) => setForm((prev) => ({ ...prev, duration: val }))}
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
