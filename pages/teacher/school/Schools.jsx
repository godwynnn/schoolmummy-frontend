import CircularLoading from "../../../components/CircularLoading";
import { useTeacherSchoolProfilesContext } from "../../../contexts/teacher/TeacherSchoolProfilesContext";
import { useUserContext } from "../../../contexts/UserContext";
import SchoolCard from "../components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  return (
    <div className="">
      <div className="">
        <p className="text-sm font-semibold">Schools</p>
      </div>

      <div className="mt-10 w-full">
        {teacherSchoolProfiles != null ? (
          teacherSchoolProfiles.length ? (
            // Teacher has no schools
            <div className="grid md:grid-cols-2 gap-5 max-w-7xl mt-10 p-2">
              {teacherSchoolProfiles.map((tcp) => (
                <SchoolCard school={tcp.school} key={tcp?.id} />
              ))}
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
              <p className="text-sm">
                Hi <b>{user.first_name}</b>, you have not been added to any
                school yet. Check with your school(s).
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
    </div>
  );
}

export default Schools;
