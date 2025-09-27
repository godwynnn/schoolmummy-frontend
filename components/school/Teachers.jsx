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
    teachers?.map((teacher, _) => ({  ...teacher.user,...teacher, }))
  );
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
              <TeacherItem teacher={teacher} key={teacher.id} school={school} />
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
