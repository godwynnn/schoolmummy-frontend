import { PlusCircle } from "lucide-react";
import { useState } from "react";
import Button from "../../../components/Button";
import SearchInput from "../../../components/SearchInput";
import { useModalContext } from "../../../contexts/ModalContext";
import AddStudent from "../AddStudent";
import StudentItem from "./StudentItem";

function Students({ students, campus, school }) {
  const [filteredStudents, setFilteredStudents] = useState(
    students?.map((student) => ({ ...student.user, ...student }))
  );
  const { setModalStatus } = useModalContext();

  // Build searchable arrays for each student
  const searchableData = students.map((student) => [
    student.id,
    student.user.first_name,
    student.user.last_name,
    student.user.email,
    student.admission_number,
  ]);

  // Matching function to check if search term exists in any field
  const matcher = (studentArray, value) =>
    studentArray.some((field) => String(field).toLowerCase().includes(value));

  return (
    <div className="w-full">
      {students?.length > 0 ? (
        <div className="">
          {campus && (
            <div className="mt-5 flex justify-end">
              <Button
                size="sm"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <AddStudent campus={campus} school={school} />,
                    title: "Add Student",
                  }))
                }
                Icon={PlusCircle}
                text={"Add Student"}
              />
            </div>
          )}

          <div className="mt-5 justify-center flex">
            <SearchInput
              data={searchableData}
              setFiltered={(filteredData) => {
                // Map filtered results back to actual student objects
                const matchedIds = new Set(filteredData.map((f) => f[0]));
                const newList = students
                  .map((s) => ({ ...s.user, ...s }))
                  .filter((s) => matchedIds.has(s.id));
                setFilteredStudents(newList);
              }}
              placeholder="Enter student name to search"
              matcher={matcher}
            />
          </div>
          <div>
            <div className="mt-10">
              {filteredStudents.map((studentProfile) => (
                <StudentItem
                  key={studentProfile.id}
                  school = {school}
                  studentProfile={studentProfile}
                  campus={campus}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
          <p>No student has been assigned to this campus</p>
          {!campus ? (
            <p className="font-semibold">Students are added through campuses</p>
          ) : (
            <div className="mt-5">
              <Button
                text="Add Student"
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <AddStudent campus={campus} school={school} />,
                    title: "Add Student",
                  }))
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Students;
