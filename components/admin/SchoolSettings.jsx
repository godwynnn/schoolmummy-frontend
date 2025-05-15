import React from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";
import { ENDPOINT } from "../../utils/env";
import { Link } from "react-router-dom";

function SchoolSettings({ school }) {
  return (
    <section>
      <div className="border-gray-100 rounded-3xl p-5 flex flex-col gap-3 capitalize">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-400 pb-2">
          <p className="font-semibold text-lg text-gray-600">Profile</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Name:</p> <p>{school?.name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Gender:</p> <p>{school?.gender}</p>
        </div>
        <div className="flex flex-wrap gap-5 ">
          <p className="font-semibold ">Mode:</p> <p>{school?.mode}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Sections:</p>{" "}
          <p>{school?.sections.map((section) => section.name).join(", ")}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold ">Logo:</p>{" "}
          <p>
            {" "}
            {school.logo ? (
              <>
                <p className="flex gap-5 items-center">
                  <img
                    className="w-12 h-12 rounded-full "
                    src={ENDPOINT + school.logo}
                  />
                  <Link
                    to={`/admin/school/upload-logo/${school.id}`}
                    className={
                      "bg-transparent border border-blue-600 rounded-lg text-sm  p-2 text-blue-600 hover:bg-blue-50"
                    }
                  >
                    Change Logo
                  </Link>
                </p>
              </>
            ) : (
              <span className="text-3xl">{school.name[0]}</span>
            )}
          </p>
        </div>
        <LinkButton
          to={`/admin/school/edit/${school.id}`}
          text={"Edit Profile"}
        />
      </div>
    </section>
  );
}

export default SchoolSettings;
