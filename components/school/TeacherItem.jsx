import React from "react";
import { Link } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext";
import CustomBadge from "../CustomBadge";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function TeacherItem({ teacher, school }) {
  const { user } = useUserContext();
  console.log(teacher);
  return (
    <div className="border-b border-gray-200 w-full">
      <Link
        className="text-sm hover:bg-gray-100 block py-2 p-3"
        to={`/schools/teacher/profile/${school.id}/${teacher.id}`}
      >
          <div className="flex items-center">
            <div className="shrink-0">
              {teacher.avatar ? (
                <img
                  className="w-8 h-8 rounded-full"
                  src={ENDPOINT + teacher.avatar}
                  alt={teacher?.first_name}
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-green-200 items-center justify-center flex">
                  {teacher?.first_name[0]}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0 ms-4">
              <p className="text-sm font-medium text-gray-900 truncate ">
                {teacher.first_name} {teacher.last_name}  {user.id == teacher.user && (
         <CustomBadge text={"You"} />
          )}
              </p>
             
              {/* <p className="text-sm text-gray-500 truncate ">
                {teacher.current_class.section.name} {teacher.current_class.index}
              </p> */}
            </div>
          </div>
          
      
      </Link>
    </div>
  );
}

export default TeacherItem;
