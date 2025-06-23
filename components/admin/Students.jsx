import React, { useState } from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import LinkButton from "../LinkButton";
import UpgradeWrapper from "../UpgradeWrapper";
import SearchInput from "../SearchInput";

function Students({ students, campus }) {
  const [filteredStudents, setFilteredStudents] = useState(students.map((student, _) =>({...student.user,...student,})));
  return (
    <div className="w-full">
      {campus && (
        <div className="mt-5">
          <UpgradeWrapper
            used={students?.length}
            text={"Upgrade now to add more students"}
            limits={[
              { plan: "free", limit: 1 },
              { plan: "basic", limit: -1 },
            ]}
            element={
              <LinkButton
                text={"Add Student"}
                to={`/sms/admin/add-student/${campus?.school}/${campus?.id}`}
                className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
              />
            }
          />
        </div>
      )}
      {students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 w-md mt-10">
          <SearchInput
              data={students.map((student, _) =>({...student,...student.user}))}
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
                  { plan: "free", limit: 1 },
                  { plan: "basic", limit: -1 },
                ]}
                element={
                  <LinkButton
                    text={"Add Student"}
                    to={`/sms/admin/add-student/${campus?.school}/${campus?.id}`}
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

export default Students;
