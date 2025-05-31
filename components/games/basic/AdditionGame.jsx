import { useEffect, useState } from "react";
const AdditionGame = () => {
  const [level, setLevel] = useState(
    () => parseInt(localStorage.getItem("level")) || 1
  );
  const [score, setScore] = useState(
    () => parseInt(localStorage.getItem("score")) || 0
  );
  const [options, setOptions] = useState([]);
  const [problem, setProblem] = useState([]);
  const [draggedNumber, setDraggedNumber] = useState(null);
  const [feedback, setFeedback] = useState("");

  function generateProblem(level) {
    const maxNum = level * 10 + 10;
    const num1 = Math.floor(Math.random() * maxNum) + 1;
    const num2 = Math.floor(Math.random() * maxNum) + 1;
    const correctAnswer = num1 + num2;
    const wrongAnswers = [
      correctAnswer + Math.floor(Math.random() * 5) + 1,
      correctAnswer - Math.floor(Math.random() * 5) - 1,
      correctAnswer + Math.floor(Math.random() * 10) + 5,
    ].filter((num) => num !== correctAnswer && num > 0);
    const options = [correctAnswer, ...wrongAnswers].sort(
      () => Math.random() - 0.5
    );
    setOptions(options);
    return { num1, num2, correctAnswer };
  }
  useEffect(()=>{
    generateProblem(level)
  },[])

  useEffect(() => {
    localStorage.setItem("level", level);
    localStorage.setItem("score", score);
    setProblem(generateProblem(level));
  }, [level]);

  const handleDragStart = (e, number) => {
    setDraggedNumber(number);
    e.dataTransfer.setData("text/plain", number);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (parseInt(draggedNumber) === problem.correctAnswer) {
      setFeedback("Correct! Great job!");
      setScore(score + 10 * level);
      setTimeout(() => {
        if (score + 10 * level >= level * 50) {
          setLevel(level + 1);
        }
        setProblem(generateProblem(level));
        setFeedback("");
      }, 1000);
    } else {
      setFeedback("Try again!");
      setScore(Math.max(0, score - 5));
      setTimeout(() => setFeedback(""), 1000);
    }
    setDraggedNumber(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const resetGame = () => {
    setLevel(1);
    setScore(0);
    setProblem(generateProblem(1));
    setFeedback("");
    localStorage.setItem("level", 1);
    localStorage.setItem("score", 0);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-purple-300 mb-6">
        Addition Adventure
      </h1>
      <div className="bg-amber-900 rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex justify-between mb-4">
          <span className="text-2xl font-semibold text-blue-300">
            Level: {level}
          </span>
          <span className="text-2xl font-semibold text-green-300">
            Score: {score}
          </span>
        </div>
        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-gray-300">
            {problem.num1} + {problem.num2} = ?
          </p>
          <div
            className="mt-4 p-4 border-4 border-dashed bg-green-500 shadow-xl border-yellow-400 rounded-xl text-2xl font-bold text-gray-300 min-h-[60px] flex items-center justify-center"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {feedback || "Drop the answer here!"}
          </div>
        </div>
        <div className="flex justify-around mb-4">
          {options.map((number, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, number)}
              className="bg-purple-500 text-white text-xl font-bold p-4 rounded-lg cursor-move hover:bg-purple-600 transition"
            >
              {number}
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
export default AdditionGame;
