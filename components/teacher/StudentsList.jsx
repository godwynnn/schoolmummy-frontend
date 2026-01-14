import { useState } from "react";
import StudentItem from "../../pages/sms/components/StudentItem";
import Button from "../Button";
import SearchInput from "../SearchInput";
import UpgradeWrapper from "../UpgradeWrapper";

function StudentsList({ students, campus, school }) {
  const [filteredStudents, setFilteredStudents] = useState(students.map((student, _) =>({...student.user,...student,})));
  return (
    <div className="w-full">

      {students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 w-md">
          <SearchInput
              data={students.map((student, _) =>({...student.user,...student,}))}
            setter={setFilteredStudents}
            attributes={["first_name", "last_name"]}
            placeholder={"Enter Student name to search"}
          />
          <div className="mt-10">
            {filteredStudents.map((student, _) => (
              <StudentItem student={student} key={student.id} campus={campus} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>No student found</div>
          {campus && (
            <div className="mt-5">
              <UpgradeWrapper
                used={students?.length}
                text={"Upgrade now to add more students"}
                limits={[
                  { plan: "free", limit: 50 },
                  { plan: "studentlite", limit: 50 },
                  { plan: "family", limit: 50 },
                  { plan: "businessgo", limit: -1 },
                  { plan: "businessplus", limit: -1 },
                  { plan: "premium", limit: -1 },
                ]}
                element={
                  <Button
                    text={"Add Student"}
                    to={`/add-student/${school?.id}/${campus?.id}`}
                    className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
                  />
                }
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default StudentsList;
