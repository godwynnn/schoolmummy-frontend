import React from "react";
import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;


function StudentItem({ student, campus }) {
  return (
    <Link className="text-sm hover:bg-gray-50" to={`/teacher/student/profile/${campus.id}/${student.id}`}>

    <div className="py-3 sm:py-4 border p-3 border-gray-200 w-full">
      <div className="flex items-center">
        <div className="shrink-0">
          <img
            className="w-8 h-8 rounded-full"
            src={ENDPOINT+student.passport_photograph}
            alt="Neil image"
          />
        </div>
        <div className="flex-1 min-w-0 ms-4">
          <p className="text-sm font-medium text-gray-900 truncate ">
            {student.first_name}  {student.last_name}
          </p>
          <p className="text-sm text-gray-500 truncate ">
           {student.current_class.section.name} {student.current_class.index}
          </p>
        </div>
     
      </div>
    </div>
    </Link>
  );
}

export default StudentItem;
