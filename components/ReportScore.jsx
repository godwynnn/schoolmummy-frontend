import { useEffect, useState } from "react";

function ReportScore({ score }) {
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
    <tr className="border odd:bg-white even:bg-gray-100">
      <td className="p-1 border">{score.subject.name}</td>
      {scoreArray.sort((a,b)=>a.code.localeCompare(b.code)).map((score) => (
        <td className="">{score.score}</td>
      ))}
      <td className="p-1 border">{score.total}</td>
      <td className="p-1 border">{score.grade}</td>
    </tr>
  );
}

export default ReportScore;
