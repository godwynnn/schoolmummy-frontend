import React from "react";
import LinkButton from "./LinkButton";
import { PencilIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;


function Profile({user}) {
  return (
    <>
    <div className="w-full">
              <div className="p-5 flex justify-center">
                <p className="relative h-20 w-20">
                  {user.avatar ? (
                    <img
                      className="md:w-20 md:h-20 h-20 w-20 mx-auto rounded-full"
                      src={ENDPOINT + user.avatar}
                      alt={user.first_name[0]}
                    />
                  ) : (
                    <div className="md:w-20 md:h-20 h-20 w-20 rounded-full mx-auto bg-blue-50 items-center justify-center flex relative">
                      <span className="text-3xl">{user?.first_name[0]}</span>
                    </div>
                  )}
                  <Link
                    to={"/account/profile/upload-avatar"}
                    className="h-6 w-6 rounded-full bg-white absolute bottom-0 hover:bg-gray-100 -right-1 flex items-center justify-center border border-neutral-300"
                  >
                    <PencilIcon width={14} className="" />
                  </Link>
                </p>
              </div>
      <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-lg text-blue-600">Personal Information</p>{" "}
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{user?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Phone Number:</p> <p>{user?.phone_number}</p>
        </div>
        <LinkButton to={`/profile/edit`} text={"Edit Profile"} />
      </div>
    </div>
    </>
  );
}

export default Profile;
