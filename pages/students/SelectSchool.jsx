import React from "react";
import { useSchoolProfilesContext } from "../../contexts/student/SchoolsContext";
import SchoolCard from "../../components/student/SchoolCard";

function SelectSchool() {
  const { schoolProfiles } = useSchoolProfilesContext();
  return (
    <div className="flex flex-col items-center">
      <div className="container border-b border-b-gray-200 pb-3 flex flex-wrap items-center justify-between">
        <p className="text-lg">Select School</p>

      </div>

      <div className="w-full flex flex-wrap gap-2 justify-between">
      {schools?.length > 0 ? (schools.map((school, index) => (
            <SchoolCard school={school} />
          ))):
          <div>
            No school found
          </div>
          }
        </div>
    </div>
  );
}

export default SelectSchool;
