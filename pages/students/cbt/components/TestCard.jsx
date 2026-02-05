import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../utils/DateTimeFormat";
export default function TestCard({ test, url }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(url)}
      className="cursor-pointer bg-white shadow-md rounded-2xl p-5 border border-sky-100 hover:shadow-lg hover:bg-sky-50 transition"
    >
      <div className="flex items-center space-x-3 mb-3">
        {/* <test.icon className="w-8 h-8 text-sky-500" /> */}
        <h3 className="text-lg font-semibold text-sky-700">
          {test?.subject?.name || test?.title || "Untitled"}
        </h3>
      </div>
      <p className="text-gray-600">
        <strong>Subject:</strong> {test.subject.name}
      </p>
      <p className="text-gray-600">
        <strong>Term:</strong> {test?.academic_cycle?.name}{" "}
        {test?.academic_cycle?.session.name}
      </p>
      <p className="text-gray-600">
        <strong>created:</strong> {formatDateTime(test?.created_at)}
      </p>
    </div>
  );
}
