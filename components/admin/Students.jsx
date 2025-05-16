import React from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import LinkButton from "../LinkButton";

function Students({ students, campus }) {
  return (
    <div className="w-full flex flex-col items-center">
      {students?.length > 0 ? (
        <div className="w-full md:w-xl p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700">
          <div className="flex items-center justify-end mb-4">
          <div className="flex items-center justify-end mb-4">
            {
              campus &&
          <LinkButton
            text={'Add Student'}
              to={`/admin/add-student/${campus?.school}/${campus?.id}`}
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
            />
            }
          </div>
          </div>
          <div className="flex flex-col gap-3">
            {students.map((student, _) => (
              <StudentItem student={student} key={student.id} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>No student found</div>
          {
            campus && 
          <div className="flex items-center justify-end mt-5">
            <LinkButton
            text={'Add Student'}
              to={`/admin/add-student/${campus?.school}/${campus?.id}`}
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
            />
              
          
          </div>
          }
        </>
      )}
    </div>
  );
}

export default Students;
