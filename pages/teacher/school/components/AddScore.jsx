import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/Button";
import CustomSelect from "../../../../components/CustomSelect";
import Input from "../../../../components/Input";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { submitRequest } from "../../../../utils/submitRequest";
import toastMessage from "../../../../utils/toast";

function AddScore({
  setScores,

  schoolProfile,
  subject,
  academic_cycle,
}) {
  const [studentsList, setStudentsList] = useState([]);
  const [total, setTotal] = useState(0);
  const [addScoreForm, setAddScoreForm] = useState({
    scores: schoolProfile.school.test_types.reduce((acc, t) => {
      acc[t.code] = 0;
      return acc;
    }, {}),
    school_id: schoolProfile.school.id,
    student_school_profile: "",
    final_exam: 0,
    subject: subject,
    school_class: schoolProfile.class_profile?.school_class.id,
    academic_cycle: academic_cycle,
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    let total = 0;
    Object.entries(addScoreForm.scores).forEach((entry) => {
      const [_, value] = entry;
      total += value;
    });
    setTotal(total);
  }, [addScoreForm.scores]);

  useEffect(() => {
    if (
      total == 0 ||
      !addScoreForm.subject ||
      !addScoreForm.student_school_profile ||
      !addScoreForm.school_class ||
      !addScoreForm.academic_cycle
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [addScoreForm]);

  const submitAddScoreForm = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/teacher/school/scores",
      data: addScoreForm,
      method: "POST",
      setIsLoading,
      onSuccess: (response) => {
        if (response["status"] == "success") {
          toastMessage("success", "Score added successfully");

          setScores((_) => response.scores);
          setAddScoreForm((current) => ({
            ...current,
            student_school_profile: "",
            scores: schoolProfile.school.test_types.reduce((acc, t) => {
              acc[t.code] = 0;
              return acc;
            }, {}),
          }));
          // setStudentsList(() =>
          //   students.map((student) => ({
          //     value: student.id,
          //     title: `${student.user.first_name} ${student.user.last_name}`,
          //   }))
          // );
        } else if (response.error) {
          toast.error(response["error"]);
        }
      },
      onError: (res) => {
        toast.error(res.error);
      },
    });
  };

  useEffect(() => {
    if (schoolProfile.class_profile.students.length > 0) {
      setStudentsList(() =>
        schoolProfile.class_profile.students.map((student) => ({
          value: student.id,
          title: `${student.user.first_name} ${student.user.last_name}`,
        }))
      );
    }
  }, [schoolProfile.class_profile]);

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
      <div className="grid grid-cols-2  md:grid-cols-3 gap-3 mt-3">
        {schoolProfile.school.test_types
          ?.sort((a, b) => a.code.localeCompare(b.code))
          .map((st) => (
            <div>
              <label
                for="mid_term_project"
                title="Mid-Term Project"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                {st.code}
              </label>
              <Input
                type={"number"}
                value={addScoreForm?.scores[st.code]}
                onChange={(value) =>
                  setAddScoreForm((current) => {
                    let code = st.code;
                    return {
                      ...current,
                      scores: {
                        ...current.scores,
                        [code]: Number(value),
                      },
                    };
                  })
                }
              />
            </div>
          ))}

        {/* <div className="">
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
        </div> */}

        {/* <div className="">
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
        </div> */}
        {/* <div className="">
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
        </div> */}
      </div>
      <div className=" items-center flex mt-5">
        <p className="text-2xl">
          <strong>Total: {total}</strong>
        </p>
      </div>

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b ">
        <Button text={"Save Score"} disabled={btnDisabled} type="submit" />
      </div>
    </form>
  );
}

export default AddScore;
