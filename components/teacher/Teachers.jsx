import React from "react";
import { Link } from "react-router-dom";
import TeacherItem from "./TeacherItem";
import { useModalContext } from "../../contexts/ModalContext";
import Button from "../Button";
import InviteTeacher from "./InviteTeacher";

function Teachers({ teachers, campus, school }) {
  const { setModalStatus } = useModalContext();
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
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-2 text-sm px-5 shadow-lg"
              text={"Invite Teacher"}
            />
          </div>
      {teachers?.length > 0 ? (
        <div className="w-full md:w-xl p-4 bg-white sm:p-8  ">
          <div className="flex flex-col gap-3">
            {teachers.map((teacher, _) => (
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
  );
}

export default Teachers;
