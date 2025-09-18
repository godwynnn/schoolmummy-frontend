import { MapPinIcon } from "@heroicons/react/20/solid";
import React from "react";
import { BuildingOfficeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school, user }) {
  return (
    <div
      className="border rounded-xl relative lg:w-[48%] md:w-[48%] sm:w-[45%] w-[100%]
      border-neutral-200 bg-white hover:bg-gray-50"
    >
      <Link className="p-5 block" to={`/schools/${school.id}`}>
        <div className="flex justify-between mb-2 items-start">
          <p className="font-display text-gray-700 font-semibold">
            {school.name}
          </p>{" "}
          {
            <div className="text-xs border text-gray-600 border-neutral-200 rounded-full px-2 py-1">
              {school.user.id == user.id ? "Owner" : "Member"}
            </div>
          }
        </div>
        <div className="flex flex-row items-center gap-3">
          <div className="rounded-full w-10 h-10 border-gray-200 border">
            {school.logo ? (
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + school.logo}
              />
            ) : (
              <span className="text-3xl">{school.name[0]}</span>
            )}
          </div>

          <div className="sm:w-auto flex flex-col">
            <div className="md:text-lg text-gray-400 flex flex-col">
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
