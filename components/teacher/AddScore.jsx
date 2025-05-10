import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import SearchableDropdown from "../SearchableDropdown";
import SearchInput from "../SearchInput";
import StudentItem from "./StudentItem";
import Select from "../Select";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTermsContext } from "../../contexts/TermsContext";

function AddScore({ students, setScores, campusClass, subjects }) {
  const { terms } = useTermsContext();

  const [studentsList, setStudentsList] = useState("");
  const [subjectsList, setSubjectsList] = useState("");
  const [addScoreForm, setAddScoreForm] = useState({
    test: "",
    ca: "",
    mid_term_project: "",
    mid_term_exam: "",
    final_exam: "",
    student: "",
    subject: "",
    student_class: campusClass.class.id,
    term: terms?.filter((term, _) => term.is_current)[0].id,
  });

  const [btnDisabled, setBtnDisabled] = useState(false);
  const { isLoading, setIsLoading } = useLoadingContext();

  useEffect(() => {
    if (
      addScoreForm.test +
        addScoreForm.ca +
        addScoreForm.final_exam +
        addScoreForm.mid_term_exam +
        addScoreForm.mid_term_project ==
        0 ||
      !addScoreForm.subject ||
      !addScoreForm.student
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [addScoreForm]);

  const submitAddScoreForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    POST({
      url: "/teacher/scores",
      body: addScoreForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Score added successfully");
          setScores((_) => response.scores);
          setAddScoreForm((current) => ({
            ...current,
            ca: "",
            test: "",
            mid_term_project: "",
            mid_term_exam: "",
            final_exam: "",
          }));
          setSelectedStudent(() => []);
          setStudentsList(() => ({
            options: students.map((student) => ({
              value: student.id,
              title: `${student.first_name} ${student.last_name}`,
            })),
          }));
        } else if (response["status"] == "error") {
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
      setStudentsList(() => ({
        options: students.map((student) => ({
          value: student.id,
          title: `${student.first_name} ${student.last_name}`,
        })),
      }));
    }
  }, [students]);

  useEffect(() => {
    if (subjects.length > 0) {
      setSubjectsList(() => ({
        options: subjects.map((subject) => ({
          value: subject.id,
          title: subject.name,
        })),
      }));
    }
  }, [subjects]);

  return (
    <form
      onSubmit={submitAddScoreForm}
      className="relative bg-white rounded-lg dark:bg-gray-700"
    >
      <div class="w-full items-center justify-center">
        <div class="w-full">
          <Select
            // searchable = {true}
            multiple={0}
            title={"Select Subject"}
            options={subjectsList}
            onChange={(value) => {
              setAddScoreForm((current) => ({
                ...current,
                subject: value,
              }));
            }}
          />
        </div>
        <div class="w-full mt-3">
          <Select
            searchable={true}
            multiple={0}
            title={"Search Students"}
            options={studentsList}
            onChange={(value) => {
              setAddScoreForm((current) => ({
                ...current,
                student: value,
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
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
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
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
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
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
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
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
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
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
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

      <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b dark:border-gray-600">
        <Button text={"Save Score"} disabled={btnDisabled} />
      </div>
    </form>
  );
}

export default AddScore;
