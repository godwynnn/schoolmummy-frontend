import { useState } from "react";
import LinkButton from "../../../components/LinkButton";
import SearchInput from "../../../components/SearchInput";
import UpgradeWrapper from "../../../components/UpgradeWrapper";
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
          <div>No student found</div>
          {campus && (
            <div className="mt-5">
              <UpgradeWrapper
                used={students?.length}
                text={"Upgrade now to add more students"}
                limits={[
                  { plan: "free", limit: 100 },
                  { plan: "basic", limit: -1 },
                ]}
                element={
                  <LinkButton
                    text={"Add Student"}
                    to={`/add-student/${campus?.school}/${campus?.id}`}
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
