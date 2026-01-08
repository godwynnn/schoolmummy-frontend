
export default function StudentTests() {
  return (
          <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-teal-700">
            Competitions I Joined
          </h2>
          <button
            onClick={() => navigate("competitions")}
            className="text-teal-600 hover:underline"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tests.map((comp, i) => (
            <div
              key={i}
              onClick={() => navigate(`competition/${comp.id}/questions`)}
              className="cursor-pointer bg-white shadow-md rounded-2xl p-5 border border-teal-100 hover:shadow-lg hover:bg-teal-50 transition"
            >
              <div className="flex items-center space-x-3 mb-3">
                <PenTool className="w-8 h-8 text-teal-500" />
                <h3 className="text-lg font-semibold text-teal-700">{comp.subject.name}</h3>
              </div>
              {/* <p className="text-gray-600">
                <strong>Date:</strong> {comp.date}
              </p> */}
            </div>
          ))}
        </div>
      </div>
  )
}
