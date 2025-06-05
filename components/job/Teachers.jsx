import React, { useState } from "react";
import TeacherCard from "./TeacherCard";
import SearchInput from "../SearchInput";

function Teachers({ teachers }) {
  const [filteredTeachers, setFilteredTeachers] = useState(
    teachers.map((teacher, _) => ({ ...teacher.user, ...teacher }))
  );
  return (
    <>
      <div className="md:w-full w-full items-center flex flex-col">
        <div className="md:w-md w-full p-5">
          <SearchInput
            data={teachers.map((teacher, _) => ({
              ...teacher.user,
              ...teacher,
            }))}
            setter={setFilteredTeachers}
            attributes={["first_name", "last_name", "subjects", "username"]}
            placeholder={"Search Teacher"}
          />
        </div>
          <div className="flex flex-col w-full">
            {filteredTeachers.map((teacher) => (
              <TeacherCard teacher={teacher} key={teacher.id} />
            ))}
        </div>
      </div>
    </>
  );
}

export default Teachers;
