import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSchoolsContext } from "../../contexts/business/school/schoolsContext";
import BasicEducationSetup from "./BasicEducationSetup";

function SetUpSchool() {
  const { schools, setSchools } = useSchoolsContext();
  const [school, setSchool] = useState(null);
  const params = useParams();
  const schoolId = params.id;

  useEffect(() => {
    if (schools) {
      setSchool(
        (_) =>
          schools.find((school) => school.id == schoolId)
      );
    }
  }, [schoolId, schools]);

  return school != null ? (
    // school.category == "basic" ? (
      <BasicEducationSetup />
    // ) : school.category == "university" || school.category == "polytechnic" ? (
    //   <UniversitySetup />
    // ) : (
    //   <OtherSchoolSetup />
    // )
  ) : (
    <p className="text-center">
      <CircularProgress />
    </p>
  );
}

export default SetUpSchool;
