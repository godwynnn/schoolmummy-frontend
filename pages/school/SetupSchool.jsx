import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSchoolProfilesContext } from "../../contexts/school/SchoolProfilesContext";
import BasicEducationSetup from "./BasicEducationSetup";
import OtherSchoolSetup from "./OtherSchoolSetup";
import UniversitySetup from "./UniversitySetup";

function SetUpSchool() {
  const { schoolProfiles, setSchoolProfiles } = useSchoolProfilesContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.id;

  useEffect(() => {
    if (schoolProfiles) {
      setSchool(
        (_) =>
          schoolProfiles.find((school) => school.school.id == schoolId)?.school
      );
    }
  }, [schoolId, schoolProfiles]);

  return school != null ? (
    school.category == "basic" ? (
      <BasicEducationSetup />
    ) : school.category == "university" || school.category == "polytechnic" ? (
      <UniversitySetup />
    ) : (
      <OtherSchoolSetup />
    )
  ) : (
    <p className="text-center">
      <CircularProgress />
    </p>
  );
}

export default SetUpSchool;
