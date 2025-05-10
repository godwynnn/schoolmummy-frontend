import React from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import SearchInput from "../SearchInput";

function Students({ students, campus }) {
  console.log(students)
  return (
    <div className="w-full flex flex-col items-center">
      <SearchInput />
      {students?.length > 0 ? (
        <div className="flex flex-col gap-3 w-full mt-5">
          {students.map((student, _) => (
            <StudentItem student={student} key={student.id} />
          ))}
        </div>
      ) : (
        <>
          <div>No student found</div>
          <p className="mt-10">
            <Link
              to={`/admin/add-student/${campus.school}/${campus.id}`}
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
            >
              Add Student
            </Link>
          </p>
        </>
      )}
    </div>
  );
}

export default Students;
