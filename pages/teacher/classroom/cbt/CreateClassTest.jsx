// src/pages/cbt/CreateClassTest.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";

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
    // title: "",
    // school: "",
    // campus: "",
    classroom: classroom.id,
    // topics:"",
    // generate_by_ai: "",
    score:1,
    duration: 60,
    no_of_options_per_questions: 4,
    application_deadline: "",
    competition_date: "",

  });



  // ✅ Enable or disable submit button
  useEffect(() => {
    console.log(form)
     const {...rest } = form;   // 🚫 exclude academic_cycle
    const hasEmpty = Object.values(rest).some((val) => val === "");
    setBtnStatus(hasEmpty);
  }, [form]);

  // ✅ Update campus list based on selected school
  // useEffect(() => {
  //   if (form.school) {
  //     const campus =
  //       schools.find((s) => s.id === form.school)?.campuses || [];
  //     setCampusOptions(campus.map((c) => ({ title: c.name, value: c.id })));
  //   } else {
  //     setCampusOptions([]);
  //   }
  // }, [form.school, schools]);



  // ✅ Submit handler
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
          toastMessage("success", response.message || "test created sucessfully");
          // setSnackBarContext({
          //   isOpen: true,
          //   message: `"${createdTest.title}" created successfully!`,
          // });

          // ✅ Reset form
          setForm({
            score:0,
            duration: 60,
            no_of_options_per_questions: 4,
            application_deadline: "",
            competition_date: "",
          });

          // ✅ Trigger dashboard refresh if callback exists
          if (onCreated) {
            onCreated(createdTest);
          }
          // ✅ Navigate back to CBT home (dashboard)
          navigate(`/teacher-workspace/classrooms/${classId}/manage/tests/${response.data.id}`, 
            { state: { refresh: true } });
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

        <Input
          type="number"
          min="2"
          max="6"
          label="Score per Question"
          name="no_of_score_per_question"
          value={form.score}
          onChange={(val) =>
            setForm((p) => ({ ...p, score: val }))
          }
          required
        />


        <Input
          type="datetime-local"
          label="Competition Date and Time"
          name="competition_date"
          value={form.competition_date}
          onChange={(val) =>
            setForm((p) => ({ ...p, competition_date: val }))
          }
          required
        />

        <Input
          type="datetime-local"
          label="Application Deadline"
          name="application_deadline"
          value={form.application_deadline}
          onChange={(val) =>
            setForm((p) => ({ ...p, application_deadline: val }))
          }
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

