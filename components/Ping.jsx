import React from "react";

function Ping() {
  return (
    <span className="absolute flex size-3 right-0 -top-1">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
      <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
    </span>
  );
}

export default Ping;
