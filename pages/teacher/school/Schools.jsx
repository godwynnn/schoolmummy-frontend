import CircularLoading from "../../../components/CircularLoading";
import { useTeacherClassProfilesContext } from "../../../contexts/teacher/TeacherClassProfilesContext";
import { useTeacherSchoolProfilesContext } from "../../../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../../../contexts/UserContext";
import SchoolCard from "../components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { classProfiles } = useTeacherClassProfilesContext();

  document.title = "My Schools - SchoolMummy";

  return (
      <div className="">
        <div className="">
          <p className="text-sm font-semibold">Schools</p>
        </div>

      <div className="mt-10 w-full">
        {teacherSchoolProfiles == null || classProfiles == null ? (
          <CircularLoading />
        ) : teacherSchoolProfiles.length === 0 ? (
          // Teacher has no schools
          <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
            <p className="text-sm">
              Hi <b>{user.first_name}</b>, you have not been added to any school
              yet. Check with your school(s).
            </p>
          </div>
        ) : classProfiles.length === 0 ? (
          // Teacher has schools but zero class assignments
          <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
            <p className="text-sm">
              Hi <b>{user.first_name}</b>, no class has been assigned to you in
              any of your schools. Kindly check with your school's administrator(s)
            </p>
          </div>
        ) : (
          // Teacher has class assignments – show cards
          <div className="grid md:grid-cols-2 gap-5 max-w-7xl mt-10 p-2">
            {classProfiles.map((cp) => (
              <SchoolCard classProfile={cp} key={cp?.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Schools;
