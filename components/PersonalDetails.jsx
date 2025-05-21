import React from "react";
import Button from "./Button";
import LinkButton from "./LinkButton";
import { TrashIcon } from "@heroicons/react/20/solid";
import SecurityProfile from "./SecurityProfile";

function PersonalDetails({ user }) {
  return (
    <section className="text-sm">
      <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-lg">Profile</p>{" "}
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">First Name:</p> <p>{user?.first_name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Last Name:</p> <p>{user?.last_name}</p>
        </div>
        {/* <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Phone Number:</p>
          {user?.phone_number}
        </div> */}
        <LinkButton
            to={`/account/profile/edit`}
            text={"Edit Profile"}
          />
      </div>
      <SecurityProfile user={user} />
      <div className="border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize mt-5">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-lg text-gray-600">Account</p>{" "}

        </div>

      
        <div className="flex flex-wrap mt-10">
          <Button icon={<TrashIcon width={15}/>} className={'hover:bg-red-500 bg-transparent text-red-500 border-2 border-red-500'} textColor={'hover:text-white text-red-500'} text={'Delete My Account'}></Button>
        </div>
      </div>
    </section>
  );
}

export default PersonalDetails;
