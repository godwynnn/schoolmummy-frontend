import {
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";
import React from "react";
import { Link } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext";
import CircularLoading from "../../components/CircularLoading";
import OverviewCard from "../../components/OverviewCard";
import { useTeacherProfilesContext } from "../../contexts/teacher/TeacherProfiles";

function Dashboard() {
  const { teacherProfiles } = useTeacherProfilesContext();
document.title = 'Dashboard - SchoolMummy'
  return (
    <div className="">
      <div className="">
        <span className="text-xl font-semibold">
          Dashboard
        </span>
      </div>
      <div className="mt-10">

      {teacherProfiles ? (
            <div className="flex flex-wrap flex-row gap-5 w-full">
          <OverviewCard
            title={"Schools"}
            Icon={BuildingOfficeIcon}
            number={teacherProfiles.school_profiles.length}
          />
        </div>
      ) : (
        <CircularLoading />
      )}
      </div>
    </div>
  );
}

export default Dashboard;
