import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import NotFound from "../components/NotFound";
import { useStudentSchoolsContext } from "../contexts/student/StudentSchoolsContext";

export default function StudentSchoolHOC() {
  const { spid } = useParams();
  const { schoolProfiles } = useStudentSchoolsContext();

  const [schoolProfile, setSchoolProfile] = useState(null);
  const [school, setSchool] = useState(null);

  useEffect(() => {
    if (!schoolProfiles?.length || !spid) return;

    const profile = schoolProfiles.find(
      (p) => String(p.id) === String(spid)
    );

    if (profile) {
      setSchoolProfile(profile);
      setSchool(profile.school);
    } else {
      setSchoolProfile(false);
      setSchool(false);
    }
  }, [schoolProfiles, spid]);

  if (schoolProfile === null) return <CircularLoading />;
  if (schoolProfile === false) return <NotFound />;

  return (
    <Outlet
      context={{
        schoolProfile,
        school,
      }}
    />
  );
}
