import React from "react";
import { BuildingOfficeIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function CampusCard({ campus }) {
  return (

      <div className="shadow-lg rounded-xl relative lg:w-[25%] md:w-[33%] sm:w-[100%] w-[100%]
      border-neutral-100 border bg-white ">
      <Link className="p-5 block" to={`/teacher/campus/${campus.school}/${campus.id}`}>
      <p className="font-display mb-2 font-bold text-gray-700">
        {campus?.name}
      </p>
      <div className="flex flex-row justify-items-center items-center gap-3">
        <div className="flex justify-center sm:justify-start sm:w-auto w-20 h-20 ">
          <img
            className="w-16 h-16 rounded-full border border-gray-200"
            src={ENDPOINT + campus?.photo}
          />
        </div>

        <div className="sm:w-auto flex flex-col">
          <div className="md:text-lg text-gray-400 flex flex-col">
            <div className="flex flex-row gap-2 items-center">
              <UsersIcon width={15} color="black" />
              <div className="capitalize  text-sm">{campus?.gender}</div>
            </div>

            <div className="flex flex-row gap-2 items-center">
              <BuildingOfficeIcon width={15} color="black" />
              <div className="capitalize  text-sm">{campus?.mode}</div>
            </div>
          </div>
        </div>
      </div>
     
      </Link>
    </div>
  );
}

export default CampusCard;
