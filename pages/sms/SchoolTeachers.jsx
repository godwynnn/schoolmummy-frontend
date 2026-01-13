import { UserPlus2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { useModalContext } from "../../contexts/ModalContext";
import InviteTeacher from "./components/InviteTeacher";
import TeacherItem from "./components/TeacherItem";

export default function SchoolTeachers() {
  const { setModalStatus } = useModalContext();
  const { school, getSchool } = useOutletContext();
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [filteredTeachersData, setFilteredTeachersData] = useState([]);

  useEffect(() => {
    school && setFilteredTeachers(school?.teacher_school_profiles);
  }, [school]);

  useEffect(() => {
    filteredTeachersData &&
      setFilteredTeachers(
        school?.teacher_school_profiles.filter((tsp) =>
          filteredTeachersData.map((ftd) => ftd.id).includes(tsp.user.id)
        )
      );
  }, [filteredTeachersData]);

  return school != null ? (
    <div>
      <div>
        <p className="font-semibold text-xl ">School Teachers</p>
      </div>
      {school?.teacher_school_profiles?.length > 0 ? (
        <div className="w-full  bg-white ">
          <div className="flex flex-col md:gap-1 gap-1 mt-10">
            <div className="mb-4 justify-end flex flex-row">
              <Button
                onClick={() =>
                  setModalStatus(() => ({
                    isOpen: true,
                    content: <InviteTeacher school={school} />,
                    title: "Invite Teacher",
                  }))
                }
                className=""
                Icon={UserPlus2Icon}
                text={"Invite Teacher"}
              />
            </div>
            <div className="flex justify-center">
              <SearchInput
                data={school?.teacher_school_profiles.map((teacher, _) => ({
                  ...teacher.user,
                }))}
                setter={setFilteredTeachersData}
                attributes={["first_name", "last_name"]}
                placeholder={"Enter Teacher name to search"}
              />
            </div>
            <div className="mt-10">
              {filteredTeachers?.map((teacher, _) => (
                <TeacherItem
                  teacher={teacher}
                  key={teacher.user.id}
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
  ) : (
    <CircularLoading />
  );
}
