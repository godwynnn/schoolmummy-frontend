import React, { useState } from "react";
import { Link } from "react-router-dom";
import TeacherItem from "./TeacherItem";
import { useModalContext } from "../../contexts/ModalContext";
import Button from "../Button";
import InviteTeacher from "./InviteTeacher";
import SearchInput from "../SearchInput";
import { UserPlusIcon } from "@heroicons/react/24/outline";

function Teachers({ teachers, campus, school }) {
  const { setModalStatus } = useModalContext();
  const [filteredTeachers, setFilteredTeachers] = useState(
    teachers.map((teacher, _) => ({ ...teacher, ...teacher.user }))
  );
  return (
    <div className="w-full">
      <div className="w-full md:w-xl  bg-white ">
        <div className="flex items-center mb-4">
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

      {teachers?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 w-md mt-10">
          <SearchInput
            data={teachers.map((teacher, _) => ({
              ...teacher,
              ...teacher.user,
            }))}
            setter={setFilteredTeachers}
            attributes={["first_name", "last_name"]}
            placeholder={"Enter Teacher name to search"}
          />
          <div className="mt-10">
            {filteredTeachers.map((teacher, _) => (
              <TeacherItem teacher={teacher} key={teacher.id} school={school} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>No Teacher added yet.</div>
        </>
      )}
    </div>
    </div>
  );
}

export default Teachers;
