import { useEffect, useState } from "react";
import CircularLoading from "../../../components/CircularLoading";
import { useTeacherSchoolProfilesContext } from "../../../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../../../contexts/UserContext";
import SchoolCard from "../components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();

  const [teacherClassProfiles, setTeacherClassProfiles] = useState(null);

  document.title = "My Schools - SchoolMummy";

  useEffect(() => {
    if (teacherSchoolProfiles == null) {
      // Still loading: keep teacherClassProfiles as null
      return;
    }

    // When profiles arrive, flatten class profiles
    const profiles =
      teacherSchoolProfiles.flatMap((sp) => sp.class_profiles || []);

    setTeacherClassProfiles(profiles);
  }, [teacherSchoolProfiles]);

  return (
    <div className="md:p-2">
      <div>
        <span className="text-gray-600">Schools</span>
      </div>

      <div className="mt-10 w-full">
        {teacherSchoolProfiles == null || teacherClassProfiles == null ? (
          <CircularLoading />
        ) : teacherSchoolProfiles.length === 0 ? (
          // Teacher has no schools
          <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
            <p className="text-sm">
              Hi <b>{user.first_name}</b>, you have not been added to any
              school yet. Check with your school(s).
            </p>
          </div>
        ) : teacherClassProfiles.length === 0 ? (
          // Teacher has schools but zero class assignments
          <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
            <p className="text-sm">
              Hi <b>{user.first_name}</b>, no class has been assigned to you
              in any of your schools.
            </p>
          </div>
        ) : (
          // Teacher has class assignments – show cards
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-7xl mt-10">
            {teacherSchoolProfiles.map((sp) => (
              sp.class_profiles.map((cp)=> <SchoolCard schoolProfile={sp} classProfile={cp} key={cp?.id} />)
             
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Schools;
