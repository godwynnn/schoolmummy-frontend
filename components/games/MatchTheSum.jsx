import React, { useState } from "react";
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core";

const DraggableItem = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-blue-400 text-white px-4 py-2 rounded cursor-grab select-none shadow"
    >
      {children}
    </div>
  );
};

const DroppableZone = ({ id, children }) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`mt-4 p-4 border-4 border-dashed bg-purple-500 shadow-xl border-green-400 rounded-xl text-2xl font-bold text-gray-300 min-h-[60px] flex items-center justify-center ${
        isOver ? "border-green-500 bg-green-100" : "border-gray-400"
      }`}
    >
      {children}
    </div>
  );
};

const generateLevel = (level) => {
  const max = level * 10;
  const fixed = Math.floor(Math.random() * max);
  const target = fixed + Math.floor(Math.random() * max);
  const options = [target - fixed];
  while (options.length < 5) {
    const rand = Math.floor(Math.random() * max);
    if (!options.includes(rand)) options.push(rand);
  }
  return {
    target,
    fixed,
    options: options.sort(() => Math.random() - 0.5),
  };
};

const MatchTheSum = () => {
  const [level, setLevel] = useState(1);
  const [data, setData] = useState(generateLevel(level));
  const [droppedValue, setDroppedValue] = useState(null);
  const [message, setMessage] = useState("");

  const handleDrop = (event) => {
    const dragged = parseInt(event.active.id);
    setDroppedValue(dragged);
    if (dragged + data.fixed === data.target) {
      setMessage("✅ Correct! Going to next level...");
      setTimeout(() => {
        setLevel((l) => l + 1);
        setData(generateLevel(level + 1));
        setDroppedValue(null);
        setMessage("");
      }, 1500);
    } else {
      setMessage("❌ Try again!");
    }
  };

  return (
        <div className="flex flex-col items-center justify-center p-4">

    <div className="bg-pink-800 rounded-lg shadow-lg p-6 w-full max-w-md text-center">
      <h2 className="text-2xl font-bold mb-4 text-green-200">
         Match the Sum - Level {level}
      </h2>
      <p className="mb-4 text-lg text-amber-100">
        What number + <strong>{data.fixed}</strong> ={" "}
        <strong>{data.target}</strong>?
      </p>

      <DndContext onDragEnd={handleDrop}>
        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          {data.options.map((num) => (
            <DraggableItem key={num} id={num.toString()}>
              {num}
            </DraggableItem>
          ))}
        </div>

        <DroppableZone id="drop-zone">
          {droppedValue !== null ? (
            <span className="text-2xl font-semibold">{droppedValue}</span>
          ) : (
            <span className="text-gray-400">Drop answer here</span>
          )}
        </DroppableZone>
      </DndContext>

      {message && <p className="mt-4 text-lg font-semibold">{message}</p>}
    </div>
    </div>
  );
};

export default MatchTheSum;
