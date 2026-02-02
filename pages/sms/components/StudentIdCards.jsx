import { useEffect, useState } from "react";
import SearchInput from "../../../components/SearchInput";
import BulkIdCardExport from "./BulkIdCardExport";
import IdCard from "./IdCard";

export default function StudentIdCards({ data, school, campus, role }) {
  const [filteredStudents, setFilteredStudents] = useState(data);
  const [filteredStudentsData, setFilteredStudentsData] = useState(
    data.map((item, _) => ({
      ...item.class_profile.school_class,
      ...item.user,
    })),
  );
  useEffect(() => {
    filteredStudentsData &&
      setFilteredStudents(
        data.filter((sp) =>
          filteredStudentsData.map((ftd) => ftd.id).includes(sp.user.id),
        ),
      );
  }, [filteredStudentsData]);

  return (
    <div>
      <div className="flex justify-center">
        <SearchInput
          data={data.map((item, _) => ({
            ...item.class_profile.school_class,
            ...item.user,
          }))}
          setter={setFilteredStudentsData}
          attributes={["first_name", "last_name", "name"]}
          placeholder={"Enter student's or class name"}
        />
      </div>
      <div className="mt-5">
        <BulkIdCardExport
          students={filteredStudents}
          school={school}
          campus={campus}
          role={role}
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
              studentClass={item.class_profile.school_class?.name}
            />
          );
        })}
      </div>
    </div>
  );
}
