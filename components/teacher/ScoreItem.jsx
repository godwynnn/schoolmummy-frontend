import React from "react";
import { useModalContext } from "../../contexts/ModalContext";
import EditScore from "./EditScore";
import { UseConfirmContext } from "../../contexts/ConfirmDialogContext";
import { DELETE } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ScoreItem({ score, setScores }) {
  const {
    setModalStatus,
  } = useModalContext();
  const { setConfirmStatus } = UseConfirmContext();
  const { setIsLoading } = useLoadingContext();

  const submitDeleteScoreForm = () => {

    setIsLoading(() => true);
    DELETE({
      url: "/teacher/scores",
      body: {id:score.id},
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Score deleted successfully");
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
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
      <th
        scope="row"
        className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap dark:text-white"
      >
        <div className="flex items-center">
          <div className="shrink-0">
            {score.student?.passport_photograph ? (
              <img
                className="w-8 h-8 rounded-full"
                src={ENDPOINT + score.student.passport_photograph}
                alt="Neil image"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                {score.student.first_name[0]}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 ms-4">
            <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
              {score.student.first_name} {score.student.last_name}
            </p>
            {/* <p className="text-sm text-gray-500 truncate dark:text-gray-400">
            {score.student.current_class.section.name}{" "}
            {score.student.current_class.index}
          </p> */}
          </div>
        </div>
      </th>
      <td className="px-6 py-4">{score.ca}</td>
      <td className="px-6 py-4">{score.test}</td>
      <td className="px-6 py-4">{score.mid_term_project}</td>
      <td className="px-6 py-4">{score.mid_term_exam}</td>
      <td className="px-6 py-4">{score.final_exam}</td>

      <td className="px-6 py-4">{score.total}</td>
      <td className="px-6 py-4">
        <div className=" flex flex-row gap-2 items-center">

        <button
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: (
                <EditScore
                  score={score}
                  setScores={setScores}
                />
              ),
              title: "Add Score",
            }))
          }
          className="font-medium text-blue-600 dark:text-blue-500 cursor-pointer"
        >
          Edit
        </button>
        <button
           onClick={() =>
            setConfirmStatus(() => ({
              onAccept: submitDeleteScoreForm,
              isOpen: true,
              title: "Are you sure you want to delete this score?",
              message: (
                <p>
                 This score will be deleted
                 
                </p>
              ),
              status: "danger",
            }))
          }
          className="font-medium text-red-600 dark:text-red-500 cursor-pointer"
        >
          Delete
        </button>
        </div>
      </td>
    </tr>
  );
}

export default ScoreItem;
