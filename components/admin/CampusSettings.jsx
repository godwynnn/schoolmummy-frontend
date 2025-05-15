import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";

function CampusSettings({ campus, school }) {
  return (
    <section>
      <div className="bg-gray-50 border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-400 pb-2">
          <p className="font-semibold text-lg text-gray-600">Profile</p> <LinkButton to={`/admin/campus/edit/${school.id}/${campus.id}`} text={'Edit Profile'}  />
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{campus?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Location:</p>{" "}
          <p>
            {campus?.longitude} {campus?.latitude}
          </p>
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
      </div>
    </section>
  );
}

export default CampusSettings;
