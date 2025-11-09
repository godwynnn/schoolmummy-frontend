import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import SearchInput from "../../../components/SearchInput";
import { useModalContext } from "../../../contexts/ModalContext";
import InviteTeacher from "./InviteTeacher";
import TeacherItem from "./TeacherItem";

function Teachers({ teachers, campus, school }) {
  const { setModalStatus } = useModalContext();
  const [filteredTeachers, setFilteredTeachers] = useState(teachers);

  const [filteredTeachersData, setFilteredTeachersData] = useState(teachers.map((teacher, _) => (teacher.user)));

  useEffect(() => {
    filteredTeachersData &&
      setFilteredTeachers(
        school.teacher_school_profiles.filter((tsp) =>
          filteredTeachersData.map((ftd) => ftd.id).includes(tsp.user.id)
        )
      );
  }, [filteredTeachersData]);

  return (
    <div className="w-full">
      {teachers?.length > 0 ? (
        <div className="w-full md:w-xl  bg-white ">
          <div className="flex flex-col md:gap-1 gap-1 md:w-md mt-10">
            <div className="mb-4">
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <InviteTeacher school={school} />,
                    title: "Invite Teacher",
                  }))
                }
                className=""
                // Icon={UserPlusIcon}
                text={"Invite Teacher"}
              />
            </div>
            <SearchInput
              data={teachers.map((teacher, _) => (
                teacher.user)
              )}
              setter={setFilteredTeachersData}
              attributes={["first_name", "last_name"]}
              placeholder={"Enter Teacher name to search"}
            />
            <div className="mt-10">
              {filteredTeachers.map((teacher, _) => (
                <TeacherItem
                  teacher={teacher}
                  key={teacher.id}
                  school={school}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
            <p>No teachers added.</p>
            <div className="mt-4">
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <InviteTeacher school={school} />,
                    title: "Invite Teacher",
                  }))
                }
                className=""
                text={"Invite Teacher"}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Teachers;
