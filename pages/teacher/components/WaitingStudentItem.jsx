import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { ENDPOINT } from "../../../utils/env";
import WaitingStudentClassDropdown from "../school/components/WaitingStudentClassDropdown";

export default function WaitingStudentItem({
  studentProfile,
  setSelectedStudents,
  setStudentProfiles,
  selectedStudents,

}) {
  const { setIsLoading } = useLoadingContext();
  const { user } = useUserContext();

  return (
    <div
      className={`hover:bg-gray-100  ${
        selectedStudents.includes(studentProfile.user.id) && "bg-teal-100 hover:bg-teal-50"
      }  flex justify-between items-center transition-colors duration-150 cursor-pointer pr-4`}
    >
      <div
        className="flex flex-row items-center gap-3 p-2 pl-4 flex-1"
        onClick={() =>
          setSelectedStudents((prev) =>
            prev.includes(studentProfile.user.id)
              ? prev.filter((p) => p != studentProfile.user.id)
              : [...prev, studentProfile.user.id]
          )
        }
      >
        <div className="relative">
          {(studentProfile?.user || participant)?.avatar ? (
            <img
              className="w-9 h-9 rounded-full object-cover"
              src={ENDPOINT + (studentProfile?.user || participant)?.avatar}
              alt={(studentProfile?.user || participant)?.first_name?.[0]}
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-sm font-medium text-teal-800">
                {(studentProfile?.user || participant)?.first_name?.[0]}
              </span>
            </div>
          )}
        </div>

        <div>
          <p className="font-medium text-sm text-gray-800 truncate">
            {(studentProfile?.user)?.first_name}{" "}
            {(studentProfile?.user)?.last_name}{" "}
            
          </p>

          {studentProfile?.department && (
            <p className="text-gray-500 text-xs truncate">
              {studentProfile.department.name}
            </p>
          )}
        </div>
      </div>

      {/* MENU */}
        <WaitingStudentClassDropdown
          studentProfile={studentProfile}
          setStudentProfiles={setStudentProfiles}
        />
 
    </div>
  );
}