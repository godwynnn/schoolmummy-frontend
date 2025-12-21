import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useTeacherClassProfilesContext } from "../contexts/teacher/TeacherClassProfilesContext";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";

export default function TeacherSchoolHOC() {
  const { spid, cpid } = useParams();
  const { schoolProfiles } = useTeacherSchoolProfilesContext();
  const { classProfiles } = useTeacherClassProfilesContext();

  const [schoolProfile, setSchoolProfile] = useState(null);
  const [classProfile, setClassProfile] = useState(null);

  useEffect(() => {
    if (!schoolProfiles?.length || !spid) return;
    let profile = schoolProfiles.find(
      (p) => String(p.school.id) === String(spid)
    );

    if (profile) {
      setSchoolProfile(() => profile);
    } else {
      setSchoolProfile(false);
    }
  }, [schoolProfiles, spid]);

  useEffect(() => {
    if (!classProfiles) return;

    const class_profile = classProfiles?.find(
      (p) => String(p.school_class.id) === String(cpid) || false
    );
    if (class_profile) {
      setClassProfile(class_profile);
    } else {
      setClassProfile(false);
    }
  }, [classProfiles]);

  if (schoolProfile == null || classProfile == null) return <CircularLoading />;

  if (schoolProfile === false || classProfile == false) return <NotFound />;
  console.log(schoolProfile.school)

  return !schoolProfile.school.unpaid_invoices ? (
    <Outlet
      context={{
        schoolProfile,
        classProfile,
        setSchoolProfile,
      }}
    />
  ) : (
    <div className="p-2">

      <InfoCard
        status={"warning"}
        message={
          "Hello there!, it seems this school's subscription has expired. Kindly check with an Administrator and try again."
        }
      />
    </div>
  );
}
