import { useState } from "react";
import SearchInput from "../../../components/SearchInput";
import StudentItem from "./StudentItem";

function StudentsList({ students, campus, school }) {
  const [filteredStudents, setFilteredStudents] = useState(students.map((student, _) =>({...student.user,...student})));

  return (
    <div className="w-full">

      {students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 w-md">
          <SearchInput
              data={students.map((student, _) =>({...student.user,...student}))}
            setter={setFilteredStudents}
            attributes={["first_name", "last_name"]}
            placeholder={"Enter Student name to search"}
          />
          <div className="mt-10">
            {filteredStudents.map((student, _) => (
              <StudentItem studentProfile={student} key={student.id} school={school} campus={campus} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-600">No students found</p>
        </>
      )}
    </div>
  );
}

export default StudentsList;
