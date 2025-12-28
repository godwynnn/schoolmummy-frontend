// src/pages/cbt/CreateClassTest.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import Button from "../../../../components/Button";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";
import CustomSelect from "../../../../components/CustomSelect";

const CreateClassTest = () => {
  // const { schools } = useSchoolsContext();,
  const { classroom } = useOutletContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const onCreated = location.state?.onCreated; // ✅ get callback from CbtHome

  const [loading, setLoading] = useState(false);
  const [btnDisabled, setBtnStatus] = useState(true);
  const classId = params.clid;

  const [form, setForm] = useState({
    title: "",
    classroom: classroom.id,
    description: "",
    score: 1,
    duration: 60,
    no_of_options_per_questions: 4,
    competition_date: "",
  });

  // ✅ Enable or disable submit button
  useEffect(() => {
    const { ...rest } = form; // 🚫 exclude academic_cycle
    const hasEmpty = Object.values(rest).some((val) => val === "");
    setBtnStatus(hasEmpty);
  }, [form]);
  
  const submitAddTestForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoading(true);

    submitRequest({
      url: "/cbt/classroom/tests",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(false);
        setLoading(false);

        if (response.status === "success") {
          const createdTest = response.test;

          // ✅ Success feedback
          toast.success("Test created sucessfully");

          navigate(
            `/teacher-workspace/classrooms/${classId}/manage/tests/${response.data.id}`,
            { state: { refresh: true } }
          );
        } else {
          toast.error(response.error || "Failed to create test.");
        }
      },
      onError: (res) => {
        toast.error(res.error || "Error creating test.");
      },
    });
  };

  // console.log(classroom)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 bg-white shadow-lg rounded-2xl max-w-3xl mx-auto mt-6"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
        Create Class Test
      </h2>

      <form onSubmit={submitAddTestForm} className="space-y-4">

        <CustomSelect
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={(val) => setForm((p) => ({ ...p, subject: val }))}
                  options={
                    
                      classroom?.school?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
                  }
                  // options={
                  //   schools
                  //     ?.find((s) => s.id === form.school)
                  //     ?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
                  // }
                  placeholder="Select subject"
                  required
                />


        {/* <CustomSelect
          label="School"
          name="school"
          options={
            schools?.map((s) => ({ title: s.name, value: s.id })) || []
          }
          value={classroom?.school?.name}
          onChange={(val) =>
            setForm((p) => ({ ...p, school: val }))
          }
          placeholder="Select school"
          required
          
        /> */}

        {/* <CustomSelect
          label="Campus"
          name="campus"
          value={form.campus}
          options={campusOptions}
          onChange={(val) => setForm((p) => ({ ...p, campus: val }))}
          placeholder="Select campus"
          required
        /> */}

        {/* <CustomSelect
          label="Class"
          name="class"
          // options={
          //   schools
          //     ?.find((s) => s.id === form.school)
          //     ?.classes.map((cls) => ({ title: cls.name, value: cls.id })) || []
          // }
          value={classroom?.name}
          onChange={(val) => setForm((p) => ({ ...p, class: val }))}
          placeholder="Select class"
          required
        /> */}

        {/* <Input
          label="Topics"
          name="topic(s)"
          value={form.topics}
          onChange={(val) => setForm((p) => ({ ...p, topics: val }))}
          placeholder="e.g. Respiratory organ"
          // required
        /> */}

        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={(val) => setForm((p) => ({ ...p, title: val }))}
          required
        />
        <Input
          label="Description"
          name="description"
          value={form.description}
          onChange={(val) => setForm((p) => ({ ...p, description: val }))}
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

        <Input
          type="number"
          min="2"
          max="6"
          label="Score per Question"
          name="no_of_score_per_question"
          value={form.score}
          onChange={(val) => setForm((p) => ({ ...p, score: val }))}
          required
        />

        <Input
          type="datetime-local"
          label="Test Date and Time"
          name="competition_date"
          value={form.competition_date}
          onChange={(val) => setForm((p) => ({ ...p, competition_date: val }))}
          required
        />

        <div className="flex justify-center pt-4">
          <Button
            type="submit"
            text={"Create Test"}
            isLoading={loading}
            disabled={btnDisabled || loading}
            className="px-5 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all disabled:opacity-60"
          />
        </div>
      </form>
    </motion.div>
  );
};

export default CreateClassTest;
