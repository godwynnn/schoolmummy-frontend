import { useState } from "react";
import Button from "../Button";
import CircularLoading from "../CircularLoading";
import SearchInput from "../SearchInput";
import StudentItem from "./StudentItem";

function Students({ students, campus, school }) {
  const [filteredStudents, setFilteredStudents] = useState(
    students.map((student, _) => ({ ...student.user, ...student })),
  );
  return (
    <div className="w-full">
      {campus && (
        <div className="mt-5">
          <Button
            text={"Add Student"}
            to={`/add-student/${campus?.school}/${campus?.id}`}
          />
        </div>
      )}
      {students ? (
        students?.length > 0 ? (
          <div className="flex flex-col md:gap-1 gap-1 md:w-md mt-10">
            <SearchInput
              data={students.map((student, _) => ({
                ...student,
                ...student.user,
              }))}
              setter={setFilteredStudents}
              attributes={["first_name", "last_name"]}
              placeholder={"Enter Student name to search"}
            />
            <div className="mt-10">
              {filteredStudents.map((student, _) => (
                <StudentItem
                  student={student}
                  key={student.id}
                  campus={campus}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div>
              <p className="text-center">No student found</p>
            </div>
          </>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default Students;
