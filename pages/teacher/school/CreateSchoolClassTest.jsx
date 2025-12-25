// src/pages/cbt/CreateClassTest.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import CustomSelect from "../../../components/CustomSelect";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useSnackBarContext } from "../../../contexts/SnackBarContext";
import { submitRequest } from "../../../utils/submitRequest";
import toastMessage from "../../../utils/toast";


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
    school: classProfile.school.id,
    // campus: "",
    school_class: classProfile.school_class.id,
    subject: "",
    // topics:"",
    // generate_by_ai: "",
    score:1,
    academic_cycle: "",
    test_type: "",
    duration: 60,
    no_of_options_per_questions: 4,
    competition_date: "",
  });

 console.log(form)

  // console.log(classProfile)
  // ✅ Enable or disable submit button
  useEffect(() => {
     const { academic_cycle,test_type, ...rest } = form;   // 🚫 exclude academic_cycle
    const hasEmpty = Object.values(rest).some((val) => val === "");
    setBtnStatus(hasEmpty);
  }, [form]);



  // ✅ Submit handler
  const submitAddTestForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoading(true);
    console.log(form)

    submitRequest({
      url: "/teacher/school/class/tests",
      method: "POST",
      data: form,
      setIsLoading,
      onSuccess: (response) => {
        setIsLoading(false);
        setLoading(false);

        if (response.status === "success") {
          // ✅ Success feedback
          toast.success(response.message || "test created sucessfully");

          console.log(response)

          // ✅ Navigate back to CBT home (dashboard)
          navigate(`..`, 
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
        Create Test
      </h2>

      <form onSubmit={submitAddTestForm} className="space-y-4">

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
            
              classProfile?.subjects.map((sub) => ({ title: sub.name, value: sub.id })) || []
          }
          placeholder="Select subject"
          required
        />

        <CustomSelect
          label="Academic Cycle"
          name="academic_cycle"
          options={
            
              classProfile?.school?.academic_cycles.map((ac) => ({ title: `${ac.name} ${ac.session.name}`, value: ac.id })) || []
          }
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
          label="Test Date and Time"
          name="competitionDate"
          value={form.competition_date}
          onChange={(val) =>
            setForm((p) => ({ ...p, competition_date: val }))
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
          <Button
            type="submit"
            isLoading={loading}
            text={"Create Test"}
            disabled={btnDisabled || loading}        
          />
        </div>
      </form>
    </motion.div>
  );
};

export default CreateSchoolClassTest;

