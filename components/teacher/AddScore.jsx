import { useEffect, useState } from "react";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import Button from "../Button";
import CustomSelect from "../CustomSelect";
import Input from "../Input";

function AddScore({
  students,
  setScores,
  classProfile,
  subject,
  school,
  campus,
  academic_cycle,
}) {
  const [studentsList, setStudentsList] = useState([]);
  const [addScoreForm, setAddScoreForm] = useState({
    test: 0,
    ca: 0,
    mid_term_project: 0,
    mid_term_exam: 0,
    campus_id: campus.id,
    school_id: school.id,
    student_school_profile: "",
    final_exam: 0,
    subject: subject,
    student_class: classProfile?.class.id,
    academic_cycle: academic_cycle,
  });
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();
  useEffect(() => {
    if (
      addScoreForm.test +
        addScoreForm.ca +
        addScoreForm.final_exam +
        addScoreForm.mid_term_exam +
        addScoreForm.mid_term_project ==
        0 ||
      !addScoreForm.subject ||
      !addScoreForm.student_school_profile ||
      !addScoreForm.student_class ||
      !addScoreForm.academic_cycle
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [addScoreForm]);

  const submitAddScoreForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/academy/scores",
      body: addScoreForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Score added successfully");
          setAddScoreForm((current) => ({
            ...current,
            ca: 0,
            test: 0,
            mid_term_project: 0,
            mid_term_exam: 0,
            final_exam: 0,
          }));
          setScores((_) => response.scores);
          setSelectedStudent(() => []);
          setStudentsList(() =>
            students.map((student) => ({
              value: student.id,
              title: `${student.user.first_name} ${student.user.last_name}`,
            }))
          );
        } else if (response.error) {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  useEffect(() => {
    if (students.length > 0) {
      setStudentsList(() =>
        students.map((student) => ({
          value: student.id,
          title: `${student.user.first_name} ${student.user.last_name}`,
        }))
      );
    }
  }, [students]);

  return (
    <form
      onSubmit={submitAddScoreForm}
      className="relative bg-white rounded-lg "
    >
      <div className="w-full items-center justify-center">
        <div className="w-full mt-3">
          <CustomSelect
            searchable={true}
            label={"Search Students"}
            value={addScoreForm.student_school_profile}
            options={studentsList}
            onChange={(value) => {
              setAddScoreForm((current) => ({
                ...current,
                student_school_profile: value,
              }));
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        <div className="">
          <label
            for="ca"
            title="Continuous Assessment"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            CA
          </label>
          <Input
            type={"number"}
            value={addScoreForm?.ca}
            onChange={(value) =>
              setAddScoreForm((current) => ({ ...current, ca: Number(value) }))
            }
          />
        </div>

        <div className="">
          <label
            for="test"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            Test
          </label>
          <Input
            type={"number"}
            value={addScoreForm?.test}
            onChange={(value) =>
              setAddScoreForm((current) => ({
                ...current,
                test: Number(value),
              }))
            }
          />
        </div>

        <div className="">
          <label
            for="mid_term_project"
            title="Mid-Term Project"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            M-T P
          </label>
          <Input
            type={"number"}
            value={addScoreForm?.mid_term_project}
            onChange={(value) =>
              setAddScoreForm((current) => ({
                ...current,
                mid_term_project: Number(value),
              }))
            }
          />
        </div>
        <div className="">
          <label
            for="mid_term_exam"
            title="Mid-Term Exam"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            M-T E
          </label>
          <Input
            type={"number"}
            value={addScoreForm?.mid_term_exam}
            onChange={(value) =>
              setAddScoreForm((current) => ({
                ...current,
                mid_term_exam: Number(value),
              }))
            }
          />
        </div>
        <div className="">
          <label
            for="final_exam"
            className="block mb-2 text-sm font-medium text-gray-900 "
          >
            Final Exam
          </label>
          <Input
            type={"number"}
            value={addScoreForm?.final_exam}
            onChange={(value) =>
              setAddScoreForm((current) => ({
                ...current,
                final_exam: Number(value),
              }))
            }
          />
        </div>

        <div className=" items-center flex">
          <p className="text-2xl">
            <strong>
              Total:
              {addScoreForm?.test +
                addScoreForm?.ca +
                addScoreForm?.mid_term_project +
                addScoreForm?.mid_term_exam +
                addScoreForm?.final_exam}
            </strong>
          </p>
        </div>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save Score"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default AddScore;
