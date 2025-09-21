import React from "react";

function CustomBadge({ text }) {
  return (
    <span className="text-[10px] text-teal-600 bg-teal-50 rounded-lg px-2 py-1">
      {text}
    </span>
  );
}

export default CustomBadge;
