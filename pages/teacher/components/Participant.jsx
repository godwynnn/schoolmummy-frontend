import CustomBadge from "../../../components/CustomBadge";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import StudentClassDropdown from "../school/components/StudentClassDropdown";

function Participant({
  participant,
  profile,
  isAdmin,
  isTeacher,
  showMenu,
  setSelectedStudents,
  setStudentProfiles,
  selectedStudents,
  classProfile,
  schoolProfile,
}) {
  const { setIsLoading } = useLoadingContext();
  const { user } = useUserContext();

  return (
    <div
      className={`hover:bg-gray-100  ${
        selectedStudents?.includes(profile.user.id) &&
        "bg-sky-100 hover:bg-sky-50"
      }  flex justify-between items-center transition-colors duration-150 cursor-pointer pr-4`}
    >
      <div
        className="flex flex-row items-center gap-3 p-2 pl-4 flex-1"
        onClick={() =>
          setSelectedStudents((prev) =>
            prev.includes(profile.user.id)
              ? prev.filter((p) => p != profile.user.id)
              : [...prev, profile.user.id],
          )
        }
      >
        <div className="relative">
          {(profile?.user || participant)?.avatar ? (
            <img
              className="w-9 h-9 rounded-full object-cover"
              src={ENDPOINT + (profile?.user || participant)?.avatar}
              alt={(profile?.user || participant)?.first_name?.[0]}
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-sky-100 flex items-center justify-center">
              <span className="text-sm font-medium text-sky-800">
                {(profile?.user || participant)?.first_name?.[0]}
              </span>
            </div>
          )}
        </div>

        <div>
          <p className="font-medium text-sm text-gray-800 truncate">
            {(profile?.user || participant)?.first_name}{" "}
            {(profile?.user || participant)?.last_name}{" "}
            {(profile?.user || participant)?.id == user.id ? (
              <CustomBadge text="You" />
            ) : (
              (isAdmin || isTeacher) && <CustomBadge text="Teacher" />
            )}
          </p>

          {profile?.department && (
            <p className="text-gray-500 text-xs truncate">
              {profile.department.name}
            </p>
          )}
        </div>
      </div>

      {/* MENU */}
      {showMenu && (
        <StudentClassDropdown
          studentProfile={profile}
          setStudentProfiles={setStudentProfiles}
        />
      )}
    </div>
  );
}

export default Participant;
