import React from "react";
import { Link } from "react-router-dom";
import TeacherItem from "./TeacherItem";

function Teachers({ teachers, campus, school }) {
  return (
    <div className="w-full flex flex-col items-center">
      {teachers?.length > 0 ? (
        <div className="w-full md:w-xl p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-end mb-4">
            <Link
              to={`/teacher/add-teacher/${campus?.school}/${campus?.id}`}
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
            >
              Add Teacher
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {teachers.map((teacher, _) => (
              <TeacherItem teacher={teacher} key={teacher.id} school={school}/>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>No teacher found</div>
          <p className="mt-10">
            <Link
              to={`/teacher/add-teacher/${campus?.school}/${campus?.id}`}
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
            >
              Add Teacher
            </Link>
          </p>
        </>
      )}
    </div>
  );
}

export default Teachers;
