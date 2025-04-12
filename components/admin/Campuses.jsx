import React from "react";
import { Link } from "react-router-dom";
import CampusCard from "./CampusCard";

function Campuses({ campuses }) {
  return (
    <div className="w-full flex flex-wrap gap-2 justify-between">
      {campuses.map((campus) => (
        <CampusCard campus={campus} />
      ))}
    </div>
  );
}

export default Campuses;
