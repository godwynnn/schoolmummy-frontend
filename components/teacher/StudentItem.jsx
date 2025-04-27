import React from "react";
import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;


function StudentItem({ student }) {
  return (
    <div className="py-3 sm:py-4 border p-3 border-gray-200 rounded-3xl">
      <div className="flex items-center">
        <div className="shrink-0">
          <img
            className="w-8 h-8 rounded-full"
            src={ENDPOINT+student.passport_photograph}
            alt="Neil image"
          />
        </div>
        <div className="flex-1 min-w-0 ms-4">
          <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
            {student.first_name}  {student.last_name}
          </p>
          <p className="text-sm text-gray-500 truncate dark:text-gray-400">
           {student.current_class.section.name} {student.current_class.index}
          </p>
        </div>
        <div className="inline-flex items-center text-gray-900 dark:text-white">
          <Link className="text-sm" to={`/admin/student/profile/${student.id}`}>
            See more
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudentItem;
