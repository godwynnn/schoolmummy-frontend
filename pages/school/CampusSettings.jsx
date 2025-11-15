import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import { useSchoolProfilesContext } from "../../contexts/business/school//SchoolProfilesContext";

function CampusSettings() {
  const params = useParams();
  const schoolId = params.sid;
  const campusId = params.cid;
  const [school, setSchool] = useState(null);
  const [campus, setCampus] = useState(null);
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();

  document.title = "Campus Settings - SchoolMummy";
  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((profile) => profile?.id == schoolId)
      );
    }
  }, [schoolProfiles]);

  useEffect(() => {
    if (school) {
      setCampus(
        (_) => school.campuses?.filter((campus) => campus.id == campusId)[0]
      );
    }
  }, [school]);

  return (
    <section className="relative container md:p-5 p-3">
      {campus != null && school != null ? (
        <>
          <div className="container pb-3">
            <span className="text-sm text-gray-600">Campus Settings</span>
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
                to={`/business/school/campus/edit/${schoolId}/${campusId}`}
                text={"Edit Profile"}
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
