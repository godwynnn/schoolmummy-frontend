import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import SearchInput from "../../components/SearchInput";
import { useModalContext } from "../../contexts/ModalContext";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";
import InviteTeacher from "./components/InviteTeacher";
import TeacherItem from "./components/TeacherItem";


export default function SchoolTeachers() {
  const { setModalStatus } = useModalContext();
    const { schoolProfiles } = useSchoolProfilesContext();
    const [school, setSchool] = useState(null);
    const params = useParams();
    const schoolId = params.sid;
  
    useEffect(() => {
      if (schoolProfiles) {
        setSchool(() => schoolProfiles.find((s) => s.id == schoolId) || "");
      }
    }, [schoolProfiles, schoolId]);

    const [filteredTeachers, setFilteredTeachers] = useState([]);
    const [filteredTeachersData, setFilteredTeachersData] = useState([]);
  
    useEffect(() => {
      school &&
        setFilteredTeachers(
           school?.teacher_school_profiles);
    }, [school]);

    useEffect(() => {
      filteredTeachersData &&
        setFilteredTeachers(
           school?.teacher_school_profiles.filter((tsp)=> filteredTeachersData.map((ftd)=>ftd.id).includes(tsp.user.id)
           ));
    }, [filteredTeachersData]);


  return (
    school != null ?
    <div className="w-full p-3">
      <div>
        <span className="text-gray-500">School Teachers</span>
      </div>
      <div className="container pb-3">
        <p className="text-xl font-semibold ">{school?.name}</p>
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
            // Icon={UserPlusIcon}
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
              <TeacherItem teacher={teacher} key={teacher.user.id} school={school} />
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
    :
    <CircularLoading />
 
  );
}
