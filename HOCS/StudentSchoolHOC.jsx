import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import InfoCard from "../components/InfoCard";
import NotFound from "../components/NotFound";
import { useStudentSchoolsContext } from "../contexts/student/StudentSchoolsContext";

export default function StudentSchoolHOC() {
  const { sid } = useParams();
  const { studentSchoolProfiles } = useStudentSchoolsContext();

  const [studentSchoolProfile, setSchoolProfile] = useState(null);
  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (!studentSchoolProfiles?.length || !sid) return;

    const profile = studentSchoolProfiles.find(
      (p) => String(p.school.id) === String(sid)
    );

    if (profile) {
      setSchoolProfile(profile);
      setSchool(profile.school);
    } else {
      setSchoolProfile(false);
      setSchool(false);
    }
  }, [studentSchoolProfiles, sid]);

  if (studentSchoolProfile === null) return <CircularLoading />;
  if (studentSchoolProfile === false) return <NotFound />;
  if (!studentSchoolProfile?.class_profile) return <div className="p-2">
    <InfoCard message={"Hello. You are yet to be assigned a class by your school. Contact an administrator."} />;
  </div> 

  return (
    <Outlet
      context={{
        studentSchoolProfile,
        school,
      }}
    />
  );
}
