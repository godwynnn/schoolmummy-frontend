import CircularLoading from "../../components/CircularLoading";
import SchoolCard from "../../components/teacher/SchoolCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";
import { useUserContext } from "../../contexts/UserContext";

function Schools() {
  const { user } = useUserContext();
  const { teacherProfiles } = useTeacherProfilesContext();

  document.title = "Schools - SchoolMummy";
  return (
    <div className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-2xl font-semibold">Schools</span>
      </div>
      <div className="mt-10">
        <div className="mt-10 w-full">
          {teacherProfiles != null ? (
            teacherProfiles && teacherProfiles?.school_profiles.length > 0 ? (
              <div className="w-full flex flex-row flex-1 flex-wrap gap-2">
                {teacherProfiles?.school_profiles.map((profile, index) => (
                  <SchoolCard school={profile} key={profile.id} />
                ))}
              </div>
            ) : (
              <div className="mt-5 p-10 rounded-2xl border text-center ">
                <p>
                  Hi <b>{user.first_name}</b>, <br /> you have not been added to
                  any school yet. <br />
                </p>
              </div>
            )
          ) : (
            <CircularLoading />
          )}
        </div>
      </div>
    </div>
  );
}

export default Schools;
