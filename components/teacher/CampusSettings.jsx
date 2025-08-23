import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";

function CampusSettings({ campus, school }) {
  return (
    <section className="text-sm">
      <div className="p-5 capitalize">
        <div>

        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
          <p className="font-semibold text-lg">Profile</p>
        </div>

        <div className="flex flex-wrap gap-5 mt-3">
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
          <p>{campus?.sections?.map((section) => section.name).join(", ")}</p>
        </div>
        </div>
        <div className="mt-3">
          <LinkButton
            to={`/sms/teacher/campus/edit/${school?.id}/${campus?.id}`}
            text={"Edit Profile"}
          />
        </div>
      </div>
      <div className="mt-5 p-5">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
          <p className="font-semibold text-lg">Location</p>
        </div>
        <div className="mt-3">
          <p>
            This Camus is located at{" "}
            <strong>
              {campus?.longitude} {campus?.latitude}
            </strong>
          </p>
          <p>Use the button below to update Campus location</p>
        </div>
        <div className="mt-3">

        <LinkButton
          to={`/sms/teacher/campus/set-location/${school?.id}/${campus?.id}`}
          text={"Update Location"}
        />
        </div>
      </div>
    </section>
  );
}

export default CampusSettings;
