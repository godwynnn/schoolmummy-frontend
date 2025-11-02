import { useEffect, useState } from "react";
import SearchInput from "../../../components/SearchInput";
import IdCard from "./IdCard";

export default function StudentIdCards({ data, school, campus, role }) {
  const [filteredStudents, setFilteredStudents] = useState(data);
  const [filteredStudentsData, setFilteredStudentsData] = useState(data.map((item, _) => (item.user)));
  useEffect(() => {
    filteredStudentsData &&
      setFilteredStudents(
        data.filter((tp) =>
          filteredStudentsData.map((ftd) => ftd.id).includes(tp.user.id)
        )
      );
  }, [filteredStudentsData]);
  return (
    <div>
      <div className="flex justify-center">
        <SearchInput
          data={data.map((item, _) => (item.user))}
          setter={setFilteredStudentsData}
          attributes={["first_name", "last_name"]}
          placeholder={"Enter Student name to search"}
        />
      </div>
      <div className="flex flex-row flex-wrap gap-2  py-5 mt-10">
        {filteredStudents.map((item) => {
          return (
            <IdCard
              key={item.user.id}
              role={role}
              campus={campus}
              school={school}
              user={item.user}
              studentClass={item.current_class?.name}
            />
          );
        })}
      </div>
      {/* <IdCardGrid
          data={school.student_campus_profiles || []}
          school={school}
          campus={campus}
          role="Student"
        /> */}
    </div>
  );
}
