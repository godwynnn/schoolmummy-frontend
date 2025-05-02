import { MapPinIcon } from "@heroicons/react/20/solid";
import React from "react";
import { BuildingOfficeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school }) {
  return (
    <div
      className="relative space-y-4 lg:w-[33%] md:w-[45%] sm:w-[100%] w-[100%] sm:space-y-0 sm:space-x-6
  border-gray-200 border rounded-2xl"
    >
      <Link className="p-5 block" to={`/teacher/school/${school.id}`}>
      <p className="font-display mb-2 text-xl text-gray-700">
        {school.name}
      </p>{" "}
      <div className="flex flex-row justify-items-center items-center gap-3">
        <div className="flex justify-center sm:justify-start sm:w-auto w-20 h-20 ">
          <img
            className="w-16 h-16 rounded-full border border-gray-200"
            src={ENDPOINT + school.logo}
          />
        </div>

        <div className="sm:w-auto flex flex-col">
          <div className="mb-4 md:text-lg text-gray-400 flex flex-col">
            <div className="flex flex-row gap-2 items-center">
              <UsersIcon width={15} color="black" />
              <div className="capitalize  text-sm">{school.gender}</div>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <BuildingOfficeIcon width={15} color="black" />
              <div className="capitalize  text-sm">{school.mode}</div>
            </div>
          </div>
        </div>
      </div>
      </Link>
    </div>
  );
}

export default SchoolCard;
