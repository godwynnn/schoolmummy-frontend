import { useEffect, useState } from "react";

const generateProblem = (level) => {
  let maxNum;
  if (level <= 3) maxNum = 10;
  else if (level <= 6) maxNum = 20;
  else if (level <= 9) maxNum = 50;
  else maxNum = 100;

  const num1 = Math.floor(Math.random() * maxNum) + 1;
  const num2 = Math.floor(Math.random() * num1) + 1;
  const answer = num1 - num2;
  const options = [
    answer,
    answer + Math.floor(Math.random() * 5) + 1,
    answer - Math.floor(Math.random() * 5) - 1,
    answer + Math.floor(Math.random() * 3) + 2,
  ].sort(() => Math.random() - 0.5);

  return { num1, num2, answer, options };
};

const SubtractionGame = () => {
  const [level, setLevel] = useState(
    () => parseInt(localStorage.getItem("level")) || 1
  );
  const [score, setScore] = useState(
    () => parseInt(localStorage.getItem("score")) || 0
  );
  const [problem, setProblem] = useState(generateProblem(level));
  const [dragged, setDragged] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [progress, setProgress] = useState(
    () => parseInt(localStorage.getItem("progress")) || 0
  );

  useEffect(() => {
    localStorage.setItem("level", level);
    localStorage.setItem("score", score);
    localStorage.setItem("progress", progress);
  }, [level, score, progress]);

  const handleDragStart = (e, value) => {
    setDragged(value);
    e.dataTransfer.setData("text/plain", value);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedValue = parseInt(dragged);
    if (droppedValue === problem.answer) {
      setFeedback("Correct! Well done!");
      setScore(score + level * 10);
      setProgress(progress + 1);
      if (progress + 1 >= level * 3) {
        setLevel(level + 1);
        setProgress(0);
      }
      setTimeout(() => {
        setProblem(generateProblem(level));
        setFeedback("");
      }, 1000);
    } else {
      setFeedback("Try again!");
      setScore(Math.max(0, score - 5));
      setTimeout(() => setFeedback(""), 1000);
    }
    setDragged(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const resetGame = () => {
    setLevel(1);
    setScore(0);
    setProgress(0);
    setProblem(generateProblem(1));
    setFeedback("");
    localStorage.setItem("level", 1);
    localStorage.setItem("score", 0);
    localStorage.setItem("progress", 0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="bg-blue-800 rounded-lg shadow-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-200 mb-4">
          Subtraction Math Game
        </h1>
        <div className="flex justify-between mb-4 text-purple-300">
          <div>Level: {level}</div>
          <div>Score: {score}</div>
          <div>
            Progress: {progress}/{level * 3}
          </div>
        </div>
        <div className="text-center mb-6">
          <div className="text-xl font-semibold text-white">
            {problem.num1} - {problem.num2} = ?
          </div>
          <div className="mt-4 p-4 border-4 border-dashed bg-purple-500 shadow-xl border-green-400 rounded-xl text-2xl font-bold text-gray-300 min-h-[60px] flex items-center justify-center"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {feedback || "Drop your answer here"}
          </div>
        </div>
        <div className="flex justify-center gap-4 mb-6">
          {problem.options.map((option, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, option)}
              className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center cursor-move hover:bg-blue-600 transition"
            >
              {option}
            </div>
          ))}
        </div>
        <button
          onClick={resetGame}
          className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Reset Game
        </button>
      </div>
    </div>
  );
};
export default SubtractionGame;
