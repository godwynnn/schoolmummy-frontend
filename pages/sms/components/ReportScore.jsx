import { useEffect, useState } from "react";

function ReportScore({ score, report }) {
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
    <tr className="border border-gray-400 odd:bg-white even:bg-gray-100">
      <td className="p-1 border border-gray-400">{score.subject.name}</td>
      {report?.school?.test_types
        ?.sort((a, b) => a.code.localeCompare(b.code))
        .map((tt) => (
          <td className="p-1 border border-gray-400">
            {score?.scores[tt?.code] || '-'}
          </td>
        ))}
      <td className="p-1 border border-gray-400">{score.total}</td>
      <td className="p-1 border border-gray-400">{score.grade}</td>
    </tr>
  );
}

export default ReportScore;
