import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CircularLoading from "../../../components/CircularLoading";
import { useTeacherClassProfilesContext } from "../../../contexts/teacher/TeacherClassProfilesContext";
import { useTeacherSchoolProfilesContext } from "../../../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../../../contexts/UserContext";
import ClassCard from "../components/ClassCard";

export default function SchoolClasses() {
  const { sid } = useParams();
  const { user } = useUserContext();
  const { classProfiles } = useTeacherClassProfilesContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const [schoolClassProfiles, setSchoolClassProfiles] = useState(null);
  document.title = "My Schools - SchoolMummy";
  useEffect(() => {
    if (teacherSchoolProfiles == null || !sid) return;
    setSchool(
      teacherSchoolProfiles.find((tsp) => tsp.school.id == sid)?.school,
    );
    setSchoolClassProfiles(classProfiles.filter((clp) => clp.school.id == sid));
  }, [teacherSchoolProfiles, sid]);

  return (
    <div className="p-2">
      <div className="">
        <p className="text-sm font-semibold">{school?.name} </p>
      </div>

      <div className="mt-10 w-full">
        {schoolClassProfiles != null && school != null ? (
          schoolClassProfiles.length === 0 ? (
            // Teacher has schools but zero class assignments
            <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
              <p className="text-sm">
                No class has been assigned to you in this school. Kindly check
                with your school's administrator(s)
              </p>
            </div>
          ) : (
            // Teacher has class assignments – show cards
            <div className="grid md:grid-cols-2 gap-5 max-w-7xl mt-10 p-2">
              {schoolClassProfiles.map((cp) => (
                <ClassCard classProfile={cp} key={cp?.id} />
              ))}
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}
