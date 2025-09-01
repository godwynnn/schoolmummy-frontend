import React, { useEffect, useState } from "react";
import Button from "../Button";
import LinkButton from "../LinkButton";
import { GET } from "../../utils/request";
import { useParams } from "react-router-dom";
import CircularLoading from "../CircularLoading";

function CampusSettings() {
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [schoolProfile, setSchoolProfile] = useState(null);
  const [campusProfile, setCampusProfile] = useState(null);

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/teacher/campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampusProfile(() => response.profile);
          setSchoolProfile(() => response.profile.school_profile);
        } else if (response.error) {
          setCampusProfile(() => false);
          setSchoolProfile(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  return (
    <section className="relative container md:p-5 p-3">
      {campusProfile != null && schoolProfile != null ? (
        <>
          <div className="container pb-3">
            <span className="text-md font-semibold">Campus Settings</span>
            <p className="text-2xl">
              <span className="font-semibold">
                {campusProfile?.campus?.name}
              </span>
            </p>
            <p className="text-sm"> {schoolProfile?.school?.name}</p>
          </div>
          <div className="capitalize">
            <div>
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
                <p className="font-semibold text-lg">Profile</p>
              </div>

              <div className="flex flex-wrap gap-5 mt-3">
                <p className="font-semibold">Name:</p>{" "}
                <p>{campusProfile?.campus?.name}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p>{" "}
                <p>{campusProfile?.campus?.gender}</p>
              </div>
              <div className="flex flex-wrap gap-5 ">
                <p className="font-semibold ">Mode:</p>{" "}
                <p>{campusProfile?.campus?.mode}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Sections:</p>{" "}
                <p>
                  {campusProfile?.campus?.sections
                    ?.map((section) => section.name)
                    .join(", ")}
                </p>
              </div>
            </div>
            <div className="mt-3">
              <LinkButton
                to={`/sms/teacher/campus/edit/${schoolProfile?.school?.id}/${campusProfile?.campus?.id}`}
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
                  {campusProfile?.campus?.longitude}{" "}
                  {campusProfile?.campus?.latitude}
                </strong>
              </p>
              <p>Use the button below to update Campus location</p>
            </div>
            <div className="mt-3">
              <LinkButton
                to={`/sms/teacher/campus/set-location/${schoolProfile?.school?.id}/${campusProfile?.campus?.id}`}
                text={"Update Location"}
              />
            </div>
          </div>
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}

export default CampusSettings;
