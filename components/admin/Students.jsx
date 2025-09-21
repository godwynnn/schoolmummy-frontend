import React, { useState } from "react";
import { Link } from "react-router-dom";
import StudentItem from "./StudentItem";
import LinkButton from "../LinkButton";
import UpgradeWrapper from "../UpgradeWrapper";
import SearchInput from "../SearchInput";
import Button from "../Button";

function Students({ students, campus }) {
  const [filteredStudents, setFilteredStudents] = useState(
    students?.map((student, _) => ({ ...student.user, ...student }))
  );
  return (
    <div className="w-full">
      {students?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 md:w-md">
          {campus && (
            <div className="mt-5 flex">
              <Button
                size="sm"
                to={`/schools/add-student/${campus?.school}/${campus?.id}`}
                text={"+ Add Student"}
              />
            </div>
          )}
          <div className="mt-5">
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
              {filteredStudents?.map((studentProfile, _) => (
                <StudentItem
                  studentProfile={studentProfile}
                  key={studentProfile.id}
                  campus={campus}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No students found</p>
            {!campus ? (
              <p className="font-semibold">
                Students are added through campuses
              </p>
            )
          :
            <div className="mt-5">
              <Button
                text={"Add Student"}
                to={`/schools/add-student/${campus?.school}/${campus?.id}`}
              />
            </div>
          }

          </div>
        </>
      )}
    </div>
  );
}

export default Students;
