import React from "react";
import {
  BuildingOfficeIcon,
  MapPinIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function ClassCard({ schoolProfile, classProfile, campusProfile }) {
  // console.log(classProfile)
  return (
    <div className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
    border-neutral-100 border bg-white ">
      <Link to={`/sms/teacher/class/${schoolProfile.id}/${campusProfile?.id}/${classProfile?.class?.id}`} className="text-black block lg:p-6 p-5 ">
        <div className="flex flex-row gap-5 justify-items-center justify-between">
          <p className="text-lg text-gray-800">{classProfile.students.length}</p>
          <UsersIcon className="text-green-400" width={20} />
        </div>
        <div className="flex flex-row justify-between gap-10 justify-items-center xl:mt-4 mt-2">
          <p className="sm:text-xl text-lg lg:text-xl font-semibold text-gray-800">
            {classProfile?.class?.section.name} {classProfile?.class?.index}
          </p>
          {/* <UsersIcon className="text-green-400" width={20} /> */}
        </div>
      </Link>
    </div>
  );
}

export default ClassCard;
