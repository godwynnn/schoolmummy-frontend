import { BriefcaseIcon, UsersIcon } from "@heroicons/react/24/outline";
import React from "react";
import { Link } from "react-router-dom";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useUserContext } from "../../contexts/UserContext";

function Dashboard() {
  const { schools } = useSchoolsContext();
  const { user } = useUserContext();
  // const schools = '';
  return (
    <div className="p-5 flex flex-col items-center">
      <div className="container pb-3 ">
        <span className="text-lg rounded-full p-1 text-xs bg-gray-200 px-3 font-semibold">
          /Dashboard
        </span>
      </div>
      {schools?.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-10">
          <div className="shadow-lg rounded-xl xl:p-6 p-4 sm:w-full md:w-[400px] bg-white relative z-20 md:mt-0 sm:-mt-5 mt-4 ">
            <p className="text-base leading-4 text-gray-600">Students</p>
            <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
              <p className="text-3xl font-semibold text-gray-800">15K</p>
              <UsersIcon className="text-blue-400" width={20} />
            </div>
            <div className="mt-10">
              <Link to={"/admin/students"} className="text-black">
                See all
              </Link>
            </div>
          </div>
          <div className="shadow-lg rounded-xl xl:p-6 p-4 sm:w-full md:w-[400px] bg-white relative z-20 md:mt-0 sm:-mt-5 mt-4 ">
            <p className="text-base leading-4 text-gray-600">Teachers</p>
            <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
              <p className="text-3xl font-semibold text-gray-800">15K</p>
              <BriefcaseIcon className="text-blue-400" width={20} />
            </div>
            <div className="mt-10">
              <Link to={"/admin/teachers"} className="text-black">
                See all
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-fit">
          <h2 className="text-3xl">
            Welcome <b>{user.first_name}</b>
          </h2>
          <p>
            You have not added any school yet. Click on the button below to add.
          </p>

          <p className="mt-10">
            <Link
              to="/admin/add-school"
              className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
            >
              Add School
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

export { Dashboard };
