import { useState } from "react";
import SearchInput from "../../../components/SearchInput";
import TeacherCard from "./TeacherCard";

function Teachers({ teachers }) {
  const [filteredTeachers, setFilteredTeachers] = useState(teachers);

  // Transform teacher objects into searchable arrays
  const searchableData = teachers.map((teacher) => [
    teacher.id,
    teacher.user.first_name,
    teacher.user.last_name,
    ...teacher.subjects,
  ]);

  const matcher = (teacherArray, value) =>
    teacherArray.some((field) =>
      String(field).toLowerCase().includes(value)
    );

  return (
    <div className="md:w-full w-full items-center flex flex-col">
      <div className="md:w-md w-full p-5">
        <SearchInput
          data={searchableData}
          setFiltered={(filteredData) => {
            // Map filtered array results back to actual teacher objects
            const matchedIds = new Set(filteredData.map((f) => f[0]));
            const newList = teachers.filter((t) => matchedIds.has(t.id));
            setFilteredTeachers(newList);
          }}
          placeholder="Search Teachers"
          matcher={matcher}
        />
      </div>

      <div className="flex flex-col w-full">
        {filteredTeachers.map((teacher) => (
          <TeacherCard teacher={teacher} key={teacher.id} />
        ))}
      </div>
    </div>
  );
}

export default Teachers;
