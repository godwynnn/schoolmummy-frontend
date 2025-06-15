import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";

function SchoolSettings({ school }) {
  return (
    <section>
      <div className="bg-gray-50 border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-400 pb-2">
          <p className="font-semibold text-lg text-gray-600">Profile</p> <LinkButton to={`/sms/admin/school/edit/${school.id}`} text={'Edit Profile'}  />
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{school?.name}</p>
        </div>
        {/* <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Location:</p>{" "}
          <p>
            {school?.longitude} {school?.latitude}
          </p>
        </div> */}
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{school?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Mode:</p> <p>{school?.mode}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Sections:</p>{" "}
          <p>{school?.sections.split("|").join(", ")}</p>
        </div>
      </div>
    </section>
  );
}

export default SchoolSettings;
