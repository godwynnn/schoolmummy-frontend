import { useEffect, useState } from "react";
import SearchInput from "../../../components/SearchInput";
import BulkIdCardExport from "./BulkIdCardExport";
import IdCard from "./IdCard";

export default function TeacherIdCards({ data, school, campus, role }) {
  const [filteredTeachers, setFilteredTeachers] = useState(data);
  const [filteredTeachersData, setFilteredTeachersData] = useState(
    data.map((item, _) => item.user),
  );
  useEffect(() => {
    filteredTeachersData &&
      setFilteredTeachers(
        data.filter((tp) =>
          filteredTeachersData.map((ftd) => ftd.id).includes(tp.user.id),
        ),
      );
  }, [filteredTeachersData]);

  return (
    <div>
      <div className="flex justify-center">
        <SearchInput
          data={data.map((item, _) => item.user)}
          setter={setFilteredTeachersData}
          attributes={["first_name", "last_name"]}
          placeholder={"Enter Teacher name to search"}
        />
      </div>
      <div className="mt-5">
        <BulkIdCardExport
          students={filteredTeachers}
          school={school}
          campus={campus}
          role={role}
        />
      </div>
      <div className="flex flex-row flex-wrap gap-2  py-5 mt-10">
        {filteredTeachers.map((item) => {
          return (
            <IdCard
              key={item.user.id}
              role={role}
              campus={campus}
              school={school}
              user={item.user}
            />
          );
        })}
      </div>
      {/* <IdCardGrid
          data={school.teacher_campus_profiles || []}
          school={school}
          campus={campus}
          role="Teacher"
        /> */}
    </div>
  );
}
