import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { GET } from "../../utils/request";

function CampusSettings() {
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  document.title = "Campus Settings - SchoolMummy";
  useEffect(() => {
    if (campusId && schoolId) {
      GET({
        url: "/academy/school-campus-profile",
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
              <span className="font-semibold">{campus?.name}</span>
            </p>
            <p className="text-sm"> {school?.name}</p>
          </div>
          <div className="capitalize">
            <div>
              <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
                <p className="font-semibold text-lg"></p>
              </div>

              <div className="flex flex-wrap gap-5 mt-3">
                <p className="font-semibold">Name:</p> <p>{campus?.name}</p>
              </div>
              {!campus?.school_country && (
                <div className="flex flex-wrap gap-5">
                  <p className="font-semibold">Country:</p>{" "}
                  <p>{campus?.country}</p>
                </div>
              )}
              {/* <div className="flex flex-wrap gap-5">
                <p className="font-semibold">Gender:</p> <p>{campus?.gender}</p>
              </div>
              <div className="flex flex-wrap gap-5 ">
                <p className="font-semibold ">Mode:</p> <p>{campus?.mode}</p>
              </div> */}
            </div>
            <div className="mt-3">
              <Button
                to={`/schools/campus/edit/${school?.id}/${campus?.id}`}
                text={"Edit Profile"}
              />
            </div>
          </div>
          <div className="mt-5">
            <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-1">
              <p className="font-semibold text-lg">Location</p>
            </div>
            <div className="mt-3">
              {campus?.longitude ? (
                <p>
                  This Camus is located at{" "}
                  <strong>
                    {campus?.longitude} {campus?.latitude}
                  </strong>
                </p>
              )
              :
              <p className="text-gray-600 text-sm">Location not set</p>
            }
              <p>Use the button below to update Campus location</p>
            </div>
            <div className="mt-3">
              <Button
                to={`/schools/campus/set-location/${school?.id}/${campus?.id}`}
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
