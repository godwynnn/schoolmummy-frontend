import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import useResizeObserver from "use-resize-observer";
import LinkButton from "../../components/LinkButton";
import CampusCard from "../../components/teacher/CampusCard";
import CircularLoading from "../../components/CircularLoading";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function School() {
  const { teacherProfiles } = useTeacherProfilesContext();
  const [school, setSchool] = useState(false);
  const params = useParams();
  const schoolId = params.id;
  document.title = `${school?.school?.name || ""}  - SchoolMummy`;

  useEffect(() => {
    if (teacherProfiles) {
      setSchool(
        (_) =>
          teacherProfiles.school_profiles.filter(
            (schoolProfile) => schoolProfile.school.id == schoolId
          )[0]
      );
    }
  }, [teacherProfiles]);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="md:p-5 p-2">
      <div className="container pb-3 ">
        <span className="text-2xl font-semibold">School</span>
        <p className="text-2xl">
          <span className="font-semibold">{school?.school?.name}</span>
        </p>
      </div>

      {school ? (
        school.campuses?.length > 0 ? (
            <div className="w-full flex flex-wrap gap-5 mt-10">
           {school.campuses.map((campus) => (
              <CampusCard key={campus.id} campus={campus.campus} />
            ))}
            </div>
          ) : (
            <>
              <div className="text-center">
                <p>You have not been added to a campus yet.</p>
                <p>Contact School administrator</p>
              </div>
            </>
          )
        )
       : (
        <CircularLoading />
      )}
    </div>
  );
}

export default School;
