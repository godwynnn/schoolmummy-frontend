import React from "react";
import { BuildingOfficeIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function CampusCard({ campus }) {
  return (
    <div
      className="border rounded-xl relative lg:w-[48%] md:w-[48%] sm:w-[100%] w-[100%]
      border-neutral-200 bg-white hover:bg-gray-50"
    >
      <Link className="p-5 block" to={`/sms/admin/campus/${campus?.school}/${campus?.id}`}>
        <p className="font-display mb-2 font-semibold text-gray-700">{campus.name}</p>{" "}
        <div className="flex flex-row justify-items-center items-center gap-3">
          <div className="flex rounded-full items-center justify-center border-gray-200 border">
                       {
              campus.photo ?
              <img
                className="w-10 h-10 rounded-full "
                src={ENDPOINT + campus.photo}
              />
              :
              <span className="text-3xl">{campus.name[0]}</span>
            }
          </div>

          <div className="sm:w-auto flex flex-col">
            <div className="md:text-lg text-gray-400 flex flex-col">
              <div className="flex flex-row gap-2 items-center">
                <UsersIcon width={15} color="black" />
                <div className="capitalize  text-sm">{campus.gender}</div>
              </div>

              <div className="flex flex-row gap-2 items-center">
                <BuildingOfficeIcon width={15} color="black" />
                <div className="capitalize  text-sm">{campus.mode}</div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default CampusCard;
