import React from "react";
import { UserCircle } from "lucide-react";

export default function ParticipantsList() {
  const participants = [
    { id: 1, name: "Jane Doe", gender: "Female" },
    { id: 2, name: "John Smith", gender: "Male" },
    { id: 3, name: "Ayo Ade", gender: "Male" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {participants.map((p) => (
        <div
          key={p.id}
          className="p-4 border border-teal-100 rounded-xl flex items-center gap-3 hover:bg-teal-50 transition"
        >
          <UserCircle className="w-10 h-10 text-teal-600" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.gender}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
