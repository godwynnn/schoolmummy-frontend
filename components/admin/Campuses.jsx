import React from "react";
import CampusCard from "./CampusCard";

function Campuses({ campuses }) {
  return (
    <div className="w-full flex flex-wrap gap-2">
      {campuses.map((campus) => (
        <CampusCard campus={campus} />
      ))}
    </div>
  );
}

export default Campuses;
