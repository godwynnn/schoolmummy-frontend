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
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);

  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/admin/campus-profile",
        params: { campus_id: campusId, school_id: schoolId },
      }).then((response) => {
        if (response.profile) {
          setCampus(() => response.profile.campus);
          setSchool(() => response.profile.school);
        } else if (response.error) {
          setCampus(() => false);
          setSchool(() => false);
        }
      });
    }
  }, [campusId, schoolId]);

  return (
    <section className="relative container md:p-5 p-3">
      {campus != null && school != null ? (
        <>
          <div className="container pb-3">
            <span className="text-md font-semibold">Campus Settings</span>
            <p className="text-2xl">
              <span className="font-semibold">
                {campus?.name}
              </span>
            </p>
            <p className="text-sm"> {school?.name}</p>
          </div>
          <div className="capitalize">
            <div>
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
                <p className="font-semibold text-lg"></p>
              </div>

              <div className="flex flex-wrap gap-5 mt-3">
                <p className="font-semibold">Name:</p>{" "}
                <p>{campus?.name}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p>{" "}
                <p>{campus?.gender}</p>
              </div>
              <div className="flex flex-wrap gap-5 ">
                <p className="font-semibold ">Mode:</p>{" "}
                <p>{campus?.mode}</p>
              </div>
              <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Sections:</p>{" "}
                <p>
                  {campus?.sections
                    ?.map((section) => section.name)
                    .join(", ")}
                </p>
              </div>
            </div>
            <div className="mt-3">
              <LinkButton
                to={`/sms/teacher/campus/edit/${school?.id}/${campus?.id}`}
                text={"Edit "}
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
                  {campus?.longitude}{" "}
                  {campus?.latitude}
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
        </>
      ) : (
        <CircularLoading />
      )}
    </section>
  );
}

export default CampusSettings;
