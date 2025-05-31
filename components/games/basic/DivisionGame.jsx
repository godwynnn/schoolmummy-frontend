import React from 'react'
import { useEffect, useState, useRef } from "react";

 const generateQuestion = (level) => {
      let maxNum;
      if (level <= 5) maxNum = 5;
      else if (level <= 10) maxNum = 8;
      else maxNum = 12;
      
      const quotient = Math.floor(Math.random() * maxNum) + 1;
      const divisor = Math.floor(Math.random() * maxNum) + 1;
      const dividend = quotient * divisor;
      const correctAnswer = quotient;
      const answers = [
        correctAnswer,
        correctAnswer + Math.floor(Math.random() * 5) + 1,
        correctAnswer - Math.floor(Math.random() * 5) - 1,
        correctAnswer + Math.floor(Math.random() * 10) - 5
      ].filter(a => a > 0).sort(() => Math.random() - 0.5);
      
      while (answers.length < 4) {
        answers.push(Math.floor(Math.random() * maxNum) + 1);
      }
      
      return { dividend, divisor, correctAnswer, answers };
    };

    const DraggableAnswer = ({ answer, onDropAnswer, index }) => {
      const handleDragStart = (e) => {
        e.dataTransfer.setData('answer', answer);
        e.target.style.opacity = '0.5';
      };

      const handleDragEnd = (e) => {
        e.target.style.opacity = '1';
      };

      return (
        <div
          draggable
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          className="bg-blue-500 text-white p-4 rounded-lg text-lg cursor-move select-none"
        >
          {answer}
        </div>
      );
    };

    const DropZone = ({ onDropAnswer, isCorrect }) => {
      const handleDragOver = (e) => {
        e.preventDefault();
      };

      const handleDrop = (e) => {
        e.preventDefault();
        const answer = parseInt(e.dataTransfer.getData('answer'));
        onDropAnswer(answer);
      };

      return (
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`mt-4 p-4 border-4 border-dashed bg-green-500 shadow-xl border-yellow-400 rounded-xl text-2xl font-bold text-gray-300 min-h-[60px] flex items-center justify-center ${
            isCorrect === true ? 'border-green-500 bg-green-100' : 
            isCorrect === false ? 'border-red-500 bg-red-100' : 
            'border-gray-400 bg-gray-100'
          }`}
        >
          {isCorrect === true ? 'Correct!' : isCorrect === false ? 'Try Again!' : 'Drop Answer Here'}
        </div>
      );
    };

    const DivisionGame = () => {
      const [level, setLevel] = useState(() => parseInt(localStorage.getItem('divisionGameLevel')) || 1);
      const [score, setScore] = useState(() => parseInt(localStorage.getItem('divisionGameScore')) || 0);
      const [question, setQuestion] = useState(generateQuestion(level));
      const [isCorrect, setIsCorrect] = useState(null);
      const [attempts, setAttempts] = useState(0);

      useEffect(() => {
        localStorage.setItem('divisionGameLevel', level);
        localStorage.setItem('divisionGameScore', score);
      }, [level, score]);

      const handleDropAnswer = (answer) => {
        setAttempts(attempts + 1);
        if (answer === question.correctAnswer) {
          setIsCorrect(true);
          setScore(score + 10);
          setTimeout(() => {
            setLevel(level + 1);
            setQuestion(generateQuestion(level + 1));
            setIsCorrect(null);
            setAttempts(0);
          }, 1000);
        } else {
          setIsCorrect(false);
          setTimeout(() => setIsCorrect(null), 1000);
        }
      };

      const resetGame = () => {
        setLevel(1);
        setScore(0);
        setQuestion(generateQuestion(1));
        setIsCorrect(null);
        setAttempts(0);
        localStorage.setItem('divisionGameLevel', 1);
        localStorage.setItem('divisionGameScore', 0);
      };

      return (
        <div className="flex flex-col items-center justify-center p-4">
      <div className="bg-teal-800 rounded-lg shadow-lg p-6 w-full max-w-md">
            <h1 className="text-3xl font-bold text-center mb-4 text-teal-100">Division Game</h1>
            <div className="text-center mb-4 flex justify-between text-amber-300">
              <p className="text-lg">Level: {level}</p>
              <p className="text-lg">Score: {score}</p>
            </div>
            <div className="text-center mb-6">
              <p className="text-2xl font-semibold text-red-100">{question.dividend} ÷ {question.divisor} = ?</p>
            </div>
            <DropZone onDropAnswer={handleDropAnswer} isCorrect={isCorrect} />
            <div className="grid grid-cols-2 gap-4 mt-6">
              {question.answers.map((answer, index) => (
                <DraggableAnswer 
                  key={`${answer}-${index}`} 
                  answer={answer} 
                  onDropAnswer={handleDropAnswer} 
                  index={index}
                />
              ))}
            </div>
            <button
              onClick={resetGame}
              className="mt-6 w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
            >
              Reset Game
            </button>
          </div>
        </div>
      );
    };


export default DivisionGame