import { Link } from "react-router-dom";
import { useUserContext } from "../../../contexts/UserContext";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentItem({ studentProfile, school }) {
  const { user } = useUserContext();
  return (
    <div className="w-full text-sm hover:bg-gray-50 pr-3 block border-b border-b-gray-200">
      <Link
        className="flex items-center cursor-pointer flex-1  py-2 p-3"
        to={`${
          user.id == school.user.id ||
          school.school_admins.some((sca) => sca.user.id == user.id)
            ? `/sms/schools/${studentProfile.school.id}/student/profile/${studentProfile.user.id}`
            : `/sms/schools/${studentProfile.school.id}/manage/campus/${studentProfile.campus.id}/student/profile/${studentProfile.user.id}`
        }`}
      >
        <div className="flex items-center">
          <div className="shrink-0">
            <img
              className="w-10 h-10 rounded-full"
              src={ENDPOINT + studentProfile.user?.avatar}
              alt={studentProfile.user?.first_name[0]}
            />
          </div>
          <div className="flex-1 min-w-0 ms-4">
            <p className="text-sm font-medium text-gray-900 truncate ">
              {studentProfile.user?.first_name} {studentProfile.user?.last_name}
            </p>
            <p className="text-sm text-gray-500 truncate ">
              {studentProfile.current_class?.name}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default StudentItem;
