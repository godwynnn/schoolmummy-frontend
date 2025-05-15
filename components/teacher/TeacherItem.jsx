import React from "react";
import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherItem({ teacher, school }) {
  return (
    <div className="py-3 sm:py-4 border p-3 border-gray-200 rounded-3xl hover:bg-gray-100">
      <div className="flex items-center">
        <div className="shrink-0">
          {teacher.avatar ? (
            <img
              className="w-8 h-8 rounded-full"
              src={ENDPOINT + teacher.avatar}
              alt={teacher.first_name}
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
              {teacher.first_name[0]}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 ms-4">
          <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
            {teacher.first_name} {teacher.last_name}
          </p>
          <p className="text-sm text-gray-500 truncate dark:text-gray-400">
            {/* {teacher.current_class.section.name} {teacher.current_class.index} */}
          </p>
        </div>
        <div className="inline-flex items-center text-gray-900 dark:text-white">
          <Link className="text-sm" to={`/teacher/teacher/profile/${school.id}/${teacher.id}`}>
            See more
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TeacherItem;
