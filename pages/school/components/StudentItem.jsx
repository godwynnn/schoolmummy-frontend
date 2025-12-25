import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentItem({ studentProfile }) {
  // console.log(studentProfile)
  return (

    <div className="w-full">
      <Link
        className="text-sm hover:bg-teal-50 block py-2 p-3 rounded-lg"
        to={`/business/schools/${studentProfile.school.id}/student/profile/${studentProfile.user.id}`}
      >
        <div className="flex items-center">
          <div className="shrink-0">
            <img
              className="w-8 h-8 rounded-full"
              src={ENDPOINT + studentProfile.user.avatar}
              alt={studentProfile.user.first_name[0]}
            />
          </div>
          <div className="flex-1 min-w-0 ms-4">
            <p className="text-sm font-medium text-gray-900 truncate ">
              {studentProfile.user.first_name} {studentProfile.user.last_name}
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
