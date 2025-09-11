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
    teachers.map((teacher, _) => ({ ...teacher.user , ...teacher }))
  );
  return (
    <div className="w-full">
      <div className="flex items-center  mb-4">
        <Button
          onClick={() =>
            setModalStatus(() => ({
              isOpen: true,
              content: <InviteTeacher school={school} campus={campus} />,
              title: "Invite Teacher",
            }))
          }
          Icon={UserPlusIcon}
          className=""
          text={"Invite Teacher"}
        />
      </div>
      {teachers?.length > 0 ? (
        <div className="flex flex-col md:gap-1 gap-1 md:w-md mt-10">
          <SearchInput
            data={teachers.map((teacher, _) => ({
              ...teacher.user,
              ...teacher,
            }))}
            setter={setFilteredTeachers}
            attributes={["first_name", "last_name"]}
            placeholder={"Enter Teacher name to search"}
          />
          <div className="mt-10">
            {filteredTeachers.map((teacher, _) => (
              <TeacherItem teacher={teacher} key={teacher.id} campus={campus} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div>No Teacher added yet.</div>
        </>
      )}
    </div>
  );
}

export default Teachers;
