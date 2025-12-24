import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useTeacherClassProfilesContext } from "../contexts/teacher/TeacherClassProfilesContext";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";

export default function TeacherSchoolHOC() {
  const { spid, cpid } = useParams();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  const { classProfiles } = useTeacherClassProfilesContext();

  const [schoolProfile, setSchoolProfile] = useState(null);
  const [classProfile, setClassProfile] = useState(null);

  useEffect(() => {
    if (!teacherSchoolProfiles?.length || !spid) return;
    let profile = teacherSchoolProfiles.find(
      (p) => String(p.school.id) === String(spid)
    );

    if (profile) {
      setSchoolProfile(() => profile);
    } else {
      setSchoolProfile(false);
    }
  }, [teacherSchoolProfiles, spid]);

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

  if (schoolProfile === false) return <NotFound />;
  if (classProfile === false)
    return (
      <div className="p-2">
        <InfoCard
          status={"info"}
          message={
            `Hello there!, it seems you have not been assigned any classrooms yet in ${schoolProfile.school.name}. Kindly check with an Administrator and try again.`
          }
        />
      </div>
    );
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
