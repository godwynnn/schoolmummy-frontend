import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import NotFound from "../components/NotFound";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";

export default function TeacherSchoolHOC() {
  const { spid, cpid } = useParams();
  const { schoolProfiles } = useTeacherSchoolProfilesContext();

  const [schoolProfile, setSchoolProfile] = useState(null);

  useEffect(() => {
    if (!schoolProfiles?.length || !spid) return;

    let profile = schoolProfiles.find((p) => String(p.id) === String(spid));

    if (profile) {
      profile.class_profile = profile.class_profiles?.find(
        (p) => String(p.id) === String(cpid) || false
      );
      setSchoolProfile(profile);
    } else {
      setSchoolProfile(false);
    }
  }, [schoolProfiles, spid]);

  if (schoolProfile == null) return <CircularLoading />;
  if (schoolProfile && !schoolProfile?.class_profile)
    return <NotFound />;
  if (schoolProfile === false)
    return <NotFound />;

  return (
    <Outlet
      context={{
        schoolProfile,
      }}
    />
  );
}
