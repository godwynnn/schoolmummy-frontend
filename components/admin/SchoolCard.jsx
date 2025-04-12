import { MapPinIcon } from "@heroicons/react/20/solid";
import React from "react";
import { BuildingOfficeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school }) {
  return (
    <div
      class="relative space-y-4 lg:flex-[25%] md:flex-[45%] sm:flex-[100%] flex-1 sm:flex-row sm:space-y-0 sm:space-x-6 p-5 
  border-gray-200 border rounded-2xl"
    >
      <p class="font-display mb-2 text-xl text-gray-700">
        {school.name}
      </p>{" "}
      <div class="flex flex-row justify-items-center items-center gap-3">
        <div class="flex justify-center sm:justify-start sm:w-auto w-20 h-20 ">
          <img
            class="w-20 h-20 rounded-full border border-gray-200"
            src={ENDPOINT + school.logo}
          />
        </div>

        <div class="sm:w-auto flex flex-col">
          <div class="mb-4 md:text-lg text-gray-400 flex flex-col">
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
      <div class="mt-5 w-max">
        <Link
          className={
            "text-sm rounded-2xl text-black font-semibold hover:bg-blue-50 p-3 py-2 border border-gray-200"
          }
          to={`/admin/school/${school.id}`}
        >
          Manage School{" "}
        </Link>
      </div>
    </div>
  );
}

export default SchoolCard;
