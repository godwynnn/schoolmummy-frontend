import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableItem = ({ id }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="bg-green-400 text-white text-lg px-4 py-2 rounded mb-2 cursor-grab shadow"
    >
      {id}
    </div>
  );
};

const generateLevelNumbers = (level) => {
  const range = level * 10;
  return Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * range)
  );
};

const SortTheNumbers = () => {
  const [level, setLevel] = useState(1);
  const [items, setItems] = useState(generateLevelNumbers(level));
  const [message, setMessage] = useState('');

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const oldIndex = items.indexOf(active.id);
    const newIndex = items.indexOf(over.id);
    const newItems = arrayMove(items, oldIndex, newIndex);
    setItems(newItems);

    if (newItems.every((v, i, a) => i === 0 || a[i - 1] <= v)) {
      setMessage('✅ Sorted! Leveling up...');
      setTimeout(() => {
        const next = level + 1;
        setLevel(next);
        setItems(generateLevelNumbers(next));
        setMessage('');
      }, 1500);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto text-center bg-green-50 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">🔢 Sort Numbers - Level {level}</h2>
      <p className="mb-4">Drag the numbers to sort them in ascending order</p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col items-center">
            {items.map((id) => (
              <SortableItem key={id} id={id} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {message && <p className="mt-4 text-lg font-semibold">{message}</p>}
    </div>
  );
};

export default SortTheNumbers;
