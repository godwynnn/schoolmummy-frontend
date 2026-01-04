import CircularLoading from "../../../components/CircularLoading";
import { useStudentSchoolsContext } from "../../../contexts/student/StudentSchoolsContext";
import { useUserContext } from "../../../contexts/UserContext";
import SchoolCard from "../components/SchoolCard";

function Schools() {
  const { user } = useUserContext();
  const { studentSchoolProfiles } = useStudentSchoolsContext();

  document.title = "My Schools - SchoolMummy";
  return (
    <div className="md:p-2">
      <div className="">
        <p className="text-sm font-semibold">Schools</p>
      </div>
      <div className="mt-10 w-full">
        {studentSchoolProfiles != null ? (
          studentSchoolProfiles?.length > 0 ? (
            <div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-7xl mt-10">
                {studentSchoolProfiles.map((p, index) => (
                  <SchoolCard profile={p} key={p?.id} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-neutral-200 text-center">
              <p className="text-sm">
                Hi <b>{user.first_name}</b>, you have not been added to any school yet.
               Check with your school(s).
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
