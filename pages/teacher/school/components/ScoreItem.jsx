import { useModalContext } from "../../../../contexts/ModalContext";
import EditScore from "./EditScore";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ScoreItem({ score, setScores, schoolProfile }) {
  const { setModalStatus } = useModalContext();
  // const [scoreArray, setScoreArry] = useState([]);

  // useEffect(() => {
  //   let scores = [];
  //   Object.entries(score.scores).forEach((entry) => {
  //     const [key, value] = entry;
  //     scores.push({ code: key, score: value });
  //   });
  //   setScoreArry(scores);
  // }, [score]);

  // console.log(schoolProfile.school.test_types)

  return (
    <tr
      className="bg-white border-b group w-full  border-gray-200 hover:bg-gray-200 hover:border-2 hover:border-blue-400 cursor-pointer"
      title="Click to edit"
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
            {score.user?.avatar ? (
              <img
                className="w-8 h-8 rounded-full"
                src={ENDPOINT + score.user.avatar}
                alt="Neil image"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                {score.user.first_name[0]}
              </div>
            )}
          </div>
          <div className="flex-1 ml-1">
            <p className="text-xs md:text-sm font-medium text-gray-900 truncate ">
              {score.user.first_name} {score.user.last_name}
            </p>
          </div>
        </div>
      </th>
      {schoolProfile?.school?.test_types
        ?.sort((a, b) => a.code.localeCompare(b.code))
        .map((tt) => (
          <td className="p-1 md:px-2 md:py-2 text-xs md:text-sm">
            {score?.scores[tt?.code]}
          </td>
        ))}

      <td className="p-1 md:px-2 py-2">{score.total}</td>
      <td className="p-1 md:px-2 py-2">{score.grade}</td>
    </tr>
  );
}

export default ScoreItem;
