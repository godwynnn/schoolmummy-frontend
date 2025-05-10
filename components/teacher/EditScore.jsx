import React, { useEffect, useState } from "react";
import Input from "../Input";
import Button from "../Button";
import { useLoadingContext } from "../../contexts/LoadingContext";
import toastMessage from "../../utils/toast";
import { PUT } from "../../utils/request";
import { useModalContext } from "../../contexts/ModalContext";

function EditScore({ score, setScores }) {
  const [btnDisabled, setBtnDisabled] = useState(false);
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();

  const [editScoreForm, setEditScoreForm] = useState({
    test: score?.test,
    ca: score?.ca,
    mid_term_project: score?.mid_term_project,
    mid_term_exam: score?.mid_term_exam,
    final_exam: score?.final_exam,
    id: score?.id,
  });

  useEffect(() => {
    if (
      editScoreForm.test +
        editScoreForm.ca +
        editScoreForm.final_exam +
        editScoreForm.mid_term_exam +
        editScoreForm.mid_term_project ==
        0 ||
      !editScoreForm.id
    )
      setBtnDisabled(() => true);
    else setBtnDisabled(() => false);
  }, [editScoreForm]);

  const submitEditScoreForm = (e) => {
    e.preventDefault();
    setIsLoading(() => true);
    PUT({
      url: "/teacher/scores",
      body: editScoreForm,
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Score edited successfully");
          setScores((_) => response.scores);
          setModalStatus(() => ({
            isOpen: false,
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

  return (
    <form
      className="relative bg-white rounded-lg dark:bg-gray-700"
      onSubmit={submitEditScoreForm}
    >
      <div className="grid grid-cols-3 gap-6">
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
            value={editScoreForm?.ca}
            onChange={(value) =>
              setEditScoreForm((current) => ({ ...current, ca: Number(value) }))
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
            value={editScoreForm?.test}
            onChange={(value) =>
              setEditScoreForm((current) => ({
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
            value={editScoreForm?.mid_term_project}
            onChange={(value) =>
              setEditScoreForm((current) => ({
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
            value={editScoreForm?.mid_term_exam}
            onChange={(value) =>
              setEditScoreForm((current) => ({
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
            value={editScoreForm?.final_exam}
            onChange={(value) =>
              setEditScoreForm((current) => ({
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
              {editScoreForm?.test +
                editScoreForm?.ca +
                editScoreForm?.mid_term_project +
                editScoreForm?.mid_term_exam +
                editScoreForm?.final_exam}
            </strong>
          </p>
        </div>
      </div>

      <div className="flex items-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b dark:border-gray-600">
        <div className="text-center pt-6 space-x-3 rtl:space-x-reverse border-t mt-5 border-gray-200 rounded-b dark:border-gray-600">
          <Button text={"Save Score"} disabled={btnDisabled} />
        </div>
      </div>
    </form>
  );
}

export default EditScore;
