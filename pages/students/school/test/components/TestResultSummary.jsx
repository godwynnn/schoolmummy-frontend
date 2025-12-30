export default function TestResultSummary({
  test,
  questions = [],
  score='',
  initialTime,
}) {
  const totalScore = score || 0;
  const maxScore = (questions.length || 0) * (test?.score || 0);
  const percent = maxScore ? (totalScore / maxScore) * 100 : 0;

  return (
    <main className="flex-1 px-6 pb-24">
      <h1 className="text-2xl font-extrabold text-center mt-6">
        {test?.title || "Test Summary"}
      </h1>

      <div className="flex justify-center mt-8">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
            {/* Background Circle */}
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="#E5E7EB" // gray-200
              strokeWidth="8"
              fill="none"
            />
            {/* Progress Circle */}
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="#0EA5E9" // primary color
              strokeWidth="8"
              fill="none"
              strokeDasharray="263.89"
              strokeDashoffset={263.89 - (263.89 * percent) / 100}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold">{totalScore}</span>
            <span className="text-xs">out of {maxScore}</span>
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-sm text-gray-600">
        Test already completed
      </p>
    </main>
  );
}
