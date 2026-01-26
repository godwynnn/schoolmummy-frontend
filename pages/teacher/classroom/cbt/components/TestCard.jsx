import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../../utils/DateTimeFormat";
export default function TestCard({ test, classroom }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() =>
        navigate(
          `/teacherworkspace/classrooms/${classroom.id}/manage/tests/${test.id}`,
        )
      }
      className="cursor-pointer bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-lg hover:bg-teal-50 transition"
    >
      <div className="flex items-center space-x-3 mb-3">
        {/* <test.icon className="w-8 h-8 text-teal-500" /> */}
        <h3 className="text-lg font-semibold ">{test.title}</h3>
      </div>
      <p className="text-gray-600">
        <strong>created:</strong> {formatDateTime(test.created_at)}
      </p>
    </div>
  );
}
