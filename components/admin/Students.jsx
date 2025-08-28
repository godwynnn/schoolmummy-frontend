import React, { useState } from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import LinkButton from "../LinkButton";
import UpgradeWrapper from "../UpgradeWrapper";
import SearchInput from "../SearchInput";

function Students({ students, campus }) {
  const [filteredStudents, setFilteredStudents] = useState(students?.map((student, _) =>({...student.user,...student,})));
  return (
    <div className="w-full">

      {students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 md:w-md">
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
                to={`/sms/admin/add-student/${campus?.school}/${campus?.id}`}
                className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
              />
            }
          />
        </div>
      )}
      <div className="mt-5">

          <SearchInput
              data={students.map((student, _) =>({...student,...student.user}))}
            setter={setFilteredStudents}
            attributes={["first_name", "last_name"]}
            placeholder={"Enter Student name to search"}
          />
          <div className="mt-10">
            {filteredStudents?.map((studentProfile, _) => (
              <StudentItem studentProfile={studentProfile} key={studentProfile.id} campus={campus} />
            ))}
          </div>
      </div>
        </div>
      ) : (
        <>
          <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No students found</p>
          {!campus && <p className="font-semibold">Students are added through campuses</p>}  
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
                    to={`/sms/admin/add-student/${campus?.school}/${campus?.id}`}                  />
                }
              />
            </div>
          )}
            
            </div>
        </>
      )}
    </div>
  );
}

export default Students;
