import { CircularProgress } from "@mui/material";
import { useOutletContext } from "react-router-dom";
import BasicEducationSetup from "./BasicEducationSetup";

function SetUpSchool() {
  const { school } = useOutletContext();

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
