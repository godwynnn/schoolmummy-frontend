import { MapPinIcon } from "@heroicons/react/20/solid";
import React from "react";
import { BuildingOfficeIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { BusinessOutlined, PeopleOutline } from "@mui/icons-material";
import CustomBadge from "../CustomBadge";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function SchoolCard({ school, user }) {
  return (
    <div
      className="border rounded-xl relative
      border-neutral-200 bg-white hover:bg-gray-50"
    >
      <Link className="p-4 block" to={`/schools/${school.id}`}>
        <div className=" flex flex-row flex-wrap items-start gap-2">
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
          <div className="flex flex-col items-start">
            <p className="text-gray-700 font-semibold leading-none">
              {school.name}{" "}
              {
                <CustomBadge
                  text={school.user.id == user.id ? "Owner" : "Member"}
                />
              }
            </p>

            <div className="text-gray-400 flex flex-row gap-2">
              <div className="flex flex-row gap-1 items-center">
                <PeopleOutline fontSize={"small"} color="black" />
                <div className="capitalize  text-xs">{school.gender}</div>
              </div>

              <div className="flex flex-row gap-1 items-center">
                <BusinessOutlined fontSize={"small"} color="black" />
                <div className="capitalize  text-xs">{school.mode}</div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default SchoolCard;
