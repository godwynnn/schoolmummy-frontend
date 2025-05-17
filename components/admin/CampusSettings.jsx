import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";

function CampusSettings({ campus, school }) {
  return (
    <section className="text-sm">
      <div className="border-gray-200 border rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
        <p className="font-semibold text-sm bg-blue-50 p-1 px-2 rounded-lg">Profile</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{campus?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{campus?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Mode:</p> <p>{campus?.mode}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Sections:</p>{" "}
          <p>{campus?.sections?.map((section)=>section.name).join(", ")}</p>
        </div>
        <LinkButton to={`/admin/campus/edit/${school.id}/${campus.id}`} text={'Edit Profile'}  />
      </div>
      <div className="border-gray-200 mt-5 border rounded-3xl p-5 flex flex-col gap-3">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold text-sm bg-blue-50 p-1 px-2 rounded-lg">Location</p>
        </div>
        <div className="">
          <p>This Camus is located at <strong>{campus?.longitude} {campus?.latitude}</strong></p>
          <p>Use the button below to update Campus location</p>
        </div>
      
        <LinkButton to={`/admin/campus/set-location/${school.id}/${campus.id}`} text={'Update Location'}  />
      </div>
    </section>
  );
}

export default CampusSettings;
