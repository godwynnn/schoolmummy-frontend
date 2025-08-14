import React from "react";
import { Link } from "react-router-dom";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function StudentItem({ studentProfile }) {

  console.log(studentProfile)
  return (

    <div className="border-b border-gray-200 w-full">
      <Link
        className="text-sm hover:bg-gray-100 block py-2 p-3"
        to={`/sms/admin/student/profile/${studentProfile.school}/${studentProfile.id}`}
      >
        <div className="flex items-center">
          <div className="shrink-0">
            <img
              className="w-8 h-8 rounded-full"
              src={ENDPOINT + studentProfile.student.passport_photograph}
              alt="Neil image"
            />
          </div>
          <div className="flex-1 min-w-0 ms-4">
            <p className="text-sm font-medium text-gray-900 truncate ">
              {studentProfile.student.user.first_name} {studentProfile.student.user.last_name}
            </p>
            <p className="text-sm text-gray-500 truncate ">
              {studentProfile.current_class.section.name} {studentProfile.current_class.index}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default StudentItem;
