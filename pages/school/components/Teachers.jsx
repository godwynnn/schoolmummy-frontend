import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import SearchInput from "../../../components/SearchInput";
import { useModalContext } from "../../../contexts/ModalContext";
import InviteTeacher from "./InviteTeacher";
import TeacherItem from "./TeacherItem";

function Teachers({ teachers, campus, school }) {
  const { setModalStatus } = useModalContext();
  const [filteredTeachers, setFilteredTeachers] = useState(teachers);
  const [filteredTeachersData, setFilteredTeachersData] = useState(
    teachers.map((teacher, _) => teacher.user)
  );

  console.log(teachers);
  useEffect(() => {
    filteredTeachersData &&
      setFilteredTeachers(
        teachers.filter((tsp) =>
          filteredTeachersData.map((ftd) => ftd.id).includes(tsp.user.id)
        )
      );
  }, [filteredTeachersData]);

  return (
    <div className="w-full">
      {teachers?.length > 0 ? (
        <div className="w-full bg-white ">
          <div className="flex justify-end">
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
          <div className="flex items-center justify-center mt-5">
            <SearchInput
              data={teachers.map((teacher, _) => teacher.user)}
              setter={setFilteredTeachersData}
              attributes={["first_name", "last_name"]}
              placeholder={"Enter Teacher name to search"}
            />
            </div>
            <div>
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
