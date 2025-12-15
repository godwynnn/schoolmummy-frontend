import { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import CircularLoading from "../components/CircularLoading";
import NotFound from "../components/NotFound";
import { useTeacherSchoolProfilesContext } from "../contexts/teacher/TeacherSchoolProfilesContext";

export default function TeacherSchoolHOC() {
  const { spid, cpid } = useParams();
  const { schoolProfiles } = useTeacherSchoolProfilesContext();

  const [schoolProfile, setSchoolProfile] = useState(null);
  const [classProfile, setClassProfile] = useState(null);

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

  useEffect(() => {
    if (!classProfile) return;

    setSchoolProfile((prev) => ({ ...prev, class_profile: classProfile }));
  }, [classProfile]);

  useEffect(() => {
    if (!schoolProfile) return;

    const class_profile = schoolProfile.class_profiles?.find(
      (p) => String(p.id) === String(cpid) || false
    );
    if (class_profile) {
      setClassProfile(class_profile);
    } else {
      setClassProfile(false);
    }
  }, [schoolProfile]);

  if (schoolProfile == null || classProfile == null) return <CircularLoading />;

  if (schoolProfile === false || classProfile == false) return <NotFound />;

  return (
    <Outlet
      context={{
        schoolProfile,
        classProfile,
        setSchoolProfile,
      }}
    />
  );
}
