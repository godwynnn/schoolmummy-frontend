import React from "react";
import LinkButton from "./LinkButton";

function SecurityProfile({user}) {
  return (
    <div className="w-full">

    <div className="p-3 flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
              Personal Information
            </p>
          </div>

      <div className="">
        <p className="flex flex-col gap-2">
          <span className="font-semibold"> Password</span> <span>*******</span>
          <LinkButton
            to={`/account/profile/password/change`}
            text={"Change Password"}
            className={"py-1"}
          />
        </p>
      </div>
      <div className="mt-5">
        <p className="flex flex-col gap-2">
          <span className="font-semibold"> Email:</span>{" "}
          <span className="lowercase">{user?.email}</span>
          <LinkButton
            to={`/account/profile/email/change`}
            text={"Change Email"}
            className={"py-1"}
          />
        </p>
      </div>
    </div>
    </div>
  );
}

export default SecurityProfile;
