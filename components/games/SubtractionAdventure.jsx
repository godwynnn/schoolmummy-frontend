import { useState } from "react";

export default function SubtractionAdventure() {
  const [num1, setNum1] = useState(() => Math.floor(Math.random() * 10));
  const [num2, setNum2] = useState(() => Math.floor(Math.random() * 10));
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const checkAnswer = () => {
    if (parseInt(answer) === num1 - num2) {
      setScore(score + 1);
      setMessage("🎉 Correct!");
    } else {
      setMessage("❌ Try again!");
    }
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * a);
    setNum1(a);
    setNum2(b);
    setAnswer("");
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-yellow-100 rounded-2xl shadow-md text-center">
      <h1 className="text-xl font-bold mb-2">Subtraction Adventure 🌟</h1>
      <p className="text-lg">
        {num1} - {num2} = ?
      </p>
      <input
        type="number"
        className="border p-2 rounded w-24 mt-2 text-center"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <button
        onClick={checkAnswer}
        className="ml-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Check
      </button>
      <p className="mt-3 font-semibold">{message}</p>
      <p className="mt-2">⭐ Score: {score}</p>
    </div>
  );
}
