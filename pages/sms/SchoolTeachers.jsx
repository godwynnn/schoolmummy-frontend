import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { useModalContext } from "../../contexts/ModalContext";
import InviteStaff from "./components/InviteStaff";
import TeacherItem from "./components/TeacherItem";

export default function SchoolTeachers() {
  const { setModalStatus } = useModalContext();
  const { school, getSchool } = useOutletContext();
  const [filteredTeachers, setFilteredTeachers] = useState(null);
  const [filteredTeachersData, setFilteredTeachersData] = useState(null);

  useEffect(() => {
    school && setFilteredTeachers(school?.teacher_school_profiles);
  }, [school]);

  useEffect(() => {
    filteredTeachersData &&
      setFilteredTeachers(
        school?.teacher_school_profiles.filter((tsp) =>
          filteredTeachersData.map((ftd) => ftd.id).includes(tsp.user.id),
        ),
      );
  }, [filteredTeachersData]);

  return (
    <div className="max-w-xl">
      {school?.teacher_school_profiles?.length > 0 ? (
        <div className="w-full  bg-white ">
          <div className="flex flex-col md:gap-1 gap-1 mt-10">
            <div className="flex justify-center md:justify-start">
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
              {filteredTeachers != null && filteredTeachersData != null ? (
                filteredTeachers?.map((teacher, _) => (
                  <TeacherItem
                    teacher={teacher}
                    key={teacher.user.id}
                    school={school}
                  />
                ))
              ) : (
                <CircularLoading />
              )}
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
                    content: <InviteStaff school={school} />,
                    title: "Invite Staff",
                  }))
                }
                className=""
                text={"Invite Staff"}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
