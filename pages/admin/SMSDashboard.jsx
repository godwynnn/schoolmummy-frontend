import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import React from "react";
import { Link } from "react-router-dom";
import { useSchoolsContext } from "../../contexts/admin/SchoolsContext";
import { useUserContext } from "../../contexts/UserContext";
import { usePlanContext } from "../../contexts/PlanContext";
import { useDashboardContext } from "../../contexts/admin/DashboardContext";
import CircularLoading from "../../components/CircularLoading";
import OverviewCard from "../../components/OverviewCard";
import { PersonOutline, School } from "@mui/icons-material";
import RequestCard from "../../components/RequestCard";
import LinkButton from "../../components/LinkButton";
import { UseStudentsContext } from "../../contexts/admin/StudentsContext";
import { useTeacherSchoolProfilesContext } from "../../contexts/admin/TeacherSchoolProfilesContext";
import UpgradeButton from "../../components/UpgradeButton";

function Dashboard() {
  document.title = "Dashboard - SchoolMummy";

  const { plan } = usePlanContext();
  const { schools } = useSchoolsContext();
  const { user } = useUserContext();
  const { students } = UseStudentsContext();
  const { teacherSchoolProfiles } = useTeacherSchoolProfilesContext();
  // const schools = '';
  return (
    <div className="md:p-5 p-3">
      {/* <div className="">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div> */}
      <div className="">
        {plan?.name.toLowerCase() != "premium" && (
      <div className="w-max">
            <UpgradeButton  />
          </div>
        )}
        {schools ? (
          schools.length > 0 ? (
            <div className="flex flex-wrap flex-row justify-between gap-2 w-full mt-10">
              <OverviewCard
                number={
                  teacherSchoolProfiles?.length > 999
                    ? teacherSchoolProfiles?.length / 1000 + "K"
                    : teacherSchoolProfiles?.length
                }
                title={"Teachers"}
                Icon={PersonOutline}
              />
              <OverviewCard
                number={
                  students?.length > 999
                    ? students?.length / 1000 + "K"
                    : students?.length
                }
                title={"Students"}
                Icon={School}
              />
              <OverviewCard
                number={
                  schools?.length > 999
                    ? schools?.length / 1000 + "K"
                    : schools?.length
                }
                title={"Schools"}
                Icon={BuildingOfficeIcon}
              />
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
              <h2 className="text-3xl">
                Welcome <b>{user.first_name}</b>
              </h2>
              <p>
                You have not added any school yet. Click on the button below to
                add.
              </p>

              <p className="mt-10">
                <LinkButton
                  to="/sms/admin/add-school"
                  className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
                  text={'Add School'}
                />
               
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>

    </div>
  );
}

export { Dashboard };
