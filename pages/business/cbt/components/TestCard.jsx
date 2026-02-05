import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../../utils/DateTimeFormat";
export default function TestCard({ tests }) {
  const navigate = useNavigate();
  return (
    <>
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-sky-700">My Tests</h2>
          <button
            onClick={() => navigate("tests")}
            className="text-sky-600 hover:underline"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tests.map((test, i) => {
            // console.log(test)
            return (
              <div
                key={i}
                onClick={() => navigate(`test/${test.id}`)}
                className="cursor-pointer bg-white shadow-md rounded-2xl p-5 border border-sky-100 hover:shadow-lg hover:bg-sky-50 transition"
              >
                <div className="flex items-center space-x-3 mb-3">
                  {/* <test.icon className="w-8 h-8 text-sky-500" /> */}
                  <h3 className="text-lg font-semibold text-sky-700">
                    {test.subject.name}
                  </h3>
                </div>
                {/* <p className="text-gray-600"><strong>Subject:</strong> {test.subject}</p> */}
                <p className="text-gray-600">
                  <strong>Term:</strong> {test.academic_cycle.name}
                </p>
                <p className="text-gray-600">
                  <strong>created:</strong> {formatDateTime(test.created_at)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
