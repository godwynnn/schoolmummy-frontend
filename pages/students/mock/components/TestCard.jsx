import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../utils/DateTimeFormat";
export default function TestCard({ test }) {
  const navigate = useNavigate();
  console.log(test)
  return (
    <div
      onClick={() => navigate(`/studentarea/mock/${test.id}`)}
      className="cursor-pointer bg-white rounded-2xl p-5 border border-gray-100 hover:bg-sky-50"
    >
      <div className="flex items-center space-x-3 mb-3">
        {/* <test.icon className="w-8 h-8 text-sky-500" /> */}
        <h3 className="text-lg font-semibold text-sky-700">
          Test ID: #{test?.id.slice(0, 10)}
        </h3>
      </div>
      {/* <p className="text-gray-600"><strong>Subject:</strong> {test.subject.name}</p>
      <p className="text-gray-600">
        <strong>Term:</strong> {test?.academic_cycle?.name} {test?.academic_cycle?.session.name}
      </p> */}
      <p className="text-gray-600">
        <strong>created:</strong> {formatDateTime(test?.created_at)}
      </p>
    </div>
  );
}
