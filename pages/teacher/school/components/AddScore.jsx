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
  classProfile,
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
    school:schoolProfile.school.id,
    campus:classProfile.campus?.id || null,
    user: "",
    final_exam: 0,
    subject: subject,
    school_class: classProfile?.school_class.id,
    academic_cycle: academic_cycle,
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();
  const [studentProfiles, setStudentProfiles] = useState(null);

  useEffect(() => {
      submitRequest({
        url: "/teacher/school/class/students",
        params: {
          school_id: schoolProfile.school.id,
          campus_id:classProfile.campus?.id || '',
          school_class_id: classProfile.school_class.id,
        },
        method: "GET",
        onSuccess: (res) => {
          if (res.status == "success") {
            setStudentProfiles(() => res.profiles);
          }
        },
      });
    },[])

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
      !addScoreForm.user ||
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
            user: "",
            scores: schoolProfile.school.test_types.reduce((acc, t) => {
              acc[t.code] = 0;
              return acc;
            }, {}),
          }));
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
    if (studentProfiles?.length > 0) {
      setStudentsList(() =>
        studentProfiles.map((student) => ({
          value: student.user.id,
          title: `${student.user.first_name} ${student.user.last_name}`,
        }))
      );
    }
  }, [studentProfiles]);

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
            value={addScoreForm.user}
            options={studentsList}
            onChange={(value) => {
              setAddScoreForm((current) => ({
                ...current,
                user: value,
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
