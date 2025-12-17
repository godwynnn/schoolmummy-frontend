import { useEffect, useState } from "react";
import { useConfirmContext } from "../../../../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../../../../contexts/LoadingContext";
import { useModalContext } from "../../../../contexts/ModalContext";
import EditScore from "./EditScore";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ScoreItem({ score, setScores, schoolProfile }) {
  const { setModalStatus } = useModalContext();
  const { setConfirmStatus } = useConfirmContext();
  const { setIsLoading } = useLoadingContext();
  const  [scoreArray, setScoreArry] = useState([])

    useEffect(() => {
      let scores = []
      Object.entries(score.scores).forEach((entry) => {
        const [key, value] = entry;
        scores.push({code:key,score:value})
      });
      setScoreArry(scores);
    }, [score]);


  return (
    <tr className="bg-white border-b   border-gray-200 hover:bg-gray-50 :bg-gray-600 cursor-pointer"  onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <EditScore score={score} setScores={setScores} schoolProfile={schoolProfile} />,
                title: `Edit ${schoolProfile.school.subjects.find((sb)=>sb.id == score.subject.id)?.name} Score`,
              }))
            }>
      <th
        scope="row"
        className="flex items-center p-1 md:px-6 py-4 text-gray-900 whitespace-nowrap "
      >
        <div className="flex items-center">
          <div className="shrink-0 hidden md:block">
            {score.student?.passport_photograph ? (
              <img
                className="w-8 h-8 rounded-full"
                src={ENDPOINT + score.student.passport_photograph}
                alt="Neil image"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                {score.student.user.first_name[0]}
              </div>
            )}
          </div>
          <div className="flex-1 ml-1">
            <p className="text-xs md:text-sm font-medium text-gray-900 truncate ">
              {score.student.user.first_name} {score.student.user.last_name}
            </p>
          </div>
        </div>
      </th>
      {
        scoreArray.map((score)=>  <td className="p-1 md:px-6 md:py-4 text-xs md:text-sm">{score.score}</td>)
      }
    

      <td className="p-1 md:px-6 py-4">{score.total}</td>
      {/* <td className="p-1 md:px-6 py-4">
        <div className="hidden md:flex flex-row gap-2 items-center">
          <button
            onClick={() =>
              setModalStatus(() => ({
                isOpen: true,
                content: <EditScore score={score} setScores={setScores} schoolProfile={schoolProfile} />,
                title: `Edit ${schoolProfile.school.subjects.find((sb)=>sb.id == score.subject.id)?.name} Score`,
              }))
            }
            className="font-medium text-blue-600  cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: submitDeleteScoreForm,
                isOpen: true,
                title: "Are you sure you want to delete this score?",
                message: <p>This score will be deleted</p>,
                status: "danger",
              }))
            }
            className="font-medium text-red-600  cursor-pointer"
          >
            Delete
          </button>
        </div>
      </td> */}
    </tr>
  );
}

export default ScoreItem;
