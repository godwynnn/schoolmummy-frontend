import { useEffect, useState } from "react";
import { useModalContext } from "../../../../contexts/ModalContext";
import EditScore from "./EditScore";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ScoreItem({ score, setScores, schoolProfile }) {
  const { setModalStatus } = useModalContext();
  const [scoreArray, setScoreArry] = useState([]);

  useEffect(() => {
    let scores = [];
    Object.entries(score.scores).forEach((entry) => {
      const [key, value] = entry;
      scores.push({ code: key, score: value });
    });
    setScoreArry(scores);
  }, [score]);

  return (
    <tr
      className="bg-white border-b group w-full  border-gray-200 hover:bg-gray-200 hover:border-2 hover:border-blue-400 cursor-pointer" title="Click to edit"
      onClick={() =>
        setModalStatus(() => ({
          isOpen: true,
          content: (
            <EditScore
              score={score}
              setScores={setScores}
              schoolProfile={schoolProfile}
            />
          ),
          title: `Edit ${
            schoolProfile.school.subjects.find(
              (sb) => sb.id == score.subject.id
            )?.name
          } Score`,
        }))
      }
    >
      {/* <div className="absolute hidden group-hover:flex justify-center w-full h-full items-center">
          <Edit size={15} className="text-gray-400" />
      </div> */}
      <th
        scope="row"
        className="flex items-center p-1 md:px-2 py-2 text-gray-900 whitespace-nowrap "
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
      {scoreArray.map((score) => (
        <td className="p-1 md:px-2 md:py-2 text-xs md:text-sm">
          {score.score}
        </td>
      ))}

      <td className="p-1 md:px-2 py-2">{score.total}</td>
      <td className="p-1 md:px-2 py-2">{score.grade}</td>
      {/* <td className="p-1 md:px-2 py-2">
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
