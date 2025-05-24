import React, { useState } from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import SearchInput from "../SearchInput";
import CircularLoading from "../CircularLoading";

function Students({ students, campus }) {
  const [filteredStudents, setFilteredStudents] = useState(students)
  return (
    <div className="w-full flex flex-col">
      {students? students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 w-md">
          <SearchInput data={students} setter={setFilteredStudents} attributes={['first_name','last_name']} placeholder={'Enter Student name to search'}/>
          <div className="mt-10">

          {filteredStudents.map((student, _) => (
            <StudentItem student={student} key={student.id} campus={campus} />
          ))}
          </div>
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
      ):
      <CircularLoading />}
    </div>
  );
}

export default Students;
