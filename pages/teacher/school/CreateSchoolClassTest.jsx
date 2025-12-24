// src/pages/cbt/CreateClassTest.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useSchoolsContext } from "../../../contexts/business/school/schoolsContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";
import { useParams } from "react-router-dom";
import { useOutletContext } from "react-router-dom";


const CreateSchoolClassTest = () => {
  // const { schools } = useSchoolsContext();
  // const[schools,setSchools]=useState(null)
  const { setIsLoading } = useLoadingContext();
  const [selectedAcademicCycle, setSelectedAcademicCycle] = useState("");
  const { setSnackBarContext } = useSnackBarContext();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const { schoolProfile, classProfile } = useOutletContext();
 
  const onCreated = location.state?.onCreated; // ✅ get callback from CbtHome

  const [loading, setLoading] = useState(false);
  const [campusOptions, setCampusOptions] = useState([]);
  const [btnDisabled, setBtnStatus] = useState(true);
  const [classroom, setClassroom] = useState(null);
  const classId = params.cpid;
  const SchoolId=params.spid

  const [form, setForm] = useState({
    // title: "",
    school: SchoolId,
    // campus: "",
    class: classId,
    subject: "",
    forSchoolClass:true,
    // topics:"",
    // generate_by_ai: "",
    score:1,
    academic_cycle: "",
    test_type: "",
    duration: 60,
    no_of_options_per_questions: 4,
    applicationDeadline: "",
    competitionDate: "",

  });


  // console.log(classProfile)
  // ✅ Enable or disable submit button
  useEffect(() => {
     const { academic_cycle,test_type, ...rest } = form;   // 🚫 exclude academic_cycle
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

  useEffect(() => {
    if (classId) {
      submitRequest({
        url: "/classroom/classroom",
        method: "GET",
        params: { classroom_id: classId },
        setIsLoading,
        onSuccess: (response) => {
          setClassroom(() => response.classroom);
          // setSchools(response?.classroom?.)
        },
        onError: (err) => {
          setClassroom("");
          toastMessage("error", err?.error || "Failed to load classroom");
        },
      });
    }
  }, [classId]);




  // ✅ Submit handler
  const submitAddTestForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoading(true);
    console.log(form)

    submitRequest({
      url: "/cbt/tests",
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
            // topics: "",
            school: SchoolId,
            // campus: "",
            class: classId,
            score:0,
            subject: "",
            academic_cycle: "",
            test_type: "",
            duration: 60,
            no_of_options_per_questions: 4,
            applicationDeadline: "",
            competitionDate: "",
            forSchoolClass:true
            
          });

          // ✅ Trigger dashboard refresh if callback exists
          if (onCreated) {
            onCreated(createdTest);
          }
          console.log(response)

          // ✅ Navigate back to CBT home (dashboard)
          navigate(`/business/classroom/${classId}/manage/test/${response.data.id}`, 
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
        🧠 Create Class Test?
      </h2>

      <form onSubmit={submitAddTestForm} className="space-y-4">


        {/* <CustomSelect
          label="School"
          name="school"
          options={
            classProfile?.school?.map((s) => ({ title: s.name, value: s.id })) || []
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

        <CustomSelect
          label="Subject"
          name="subject"
          value={form.subject}
          onChange={(val) => setForm((p) => ({ ...p, subject: val }))}
          options={
            
              classProfile?.school?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
          }
          // options={
          //   schools
          //     ?.find((s) => s.id === form.school)
          //     ?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
          // }
          placeholder="Select subject"
          required
        />

        <CustomSelect
          label="Academic Cycle"
          name="academic_cycle"
          options={
            
              classProfile?.school?.academic_cycles.map((sub) => ({ title: sub.name, value: sub.id })) || []
          }
          // options={
          //   schools
          //     ?.find((s) => s.id === form.school)
          //     ?.academic_cycles?.map((cycle) => ({
          //       title: `${cycle.name} ${cycle.session?.name || ""}`,
          //       value: cycle.id,
          //     })) || []
          // }
          value={form.academic_cycle}
          onChange={(val) => setForm((p) => ({ ...p, academic_cycle: val }))}
          placeholder="Select academic cycle"
          required
        />

        <CustomSelect
          label="Test Type"
          name="test_type"
          value={form.test_type}
          onChange={(val) => setForm((p) => ({ ...p, test_type: val }))}
            options={
            
              classProfile?.school?.test_types.map((sub) => ({ title: sub.name, value: sub.id })) || []
          }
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
          name="competitionDate"
          value={form.competitionDate}
          onChange={(val) =>
            setForm((p) => ({ ...p, competitionDate: val }))
          }
          required
        />

        <Input
          type="datetime-local"
          label="Application Deadline"
          name="applicationDeadline"
          value={form.applicationDeadline}
          onChange={(val) =>
            setForm((p) => ({ ...p, applicationDeadline: val }))
          }
          required
        />



        {/* <CustomSelect
          label="Generate With AI"
          name="generate_with _ai"
          value={form.generate_by_ai}
          onChange={(val) => setForm((p) => ({ ...p, generate_by_ai: val }))}
          options={[{title:'True',value:true},{title:'False',value:false}]}
          placeholder="Choose option"
          required
        /> */}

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

export default CreateSchoolClassTest;

