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
import { School } from "@mui/icons-material";
import RequestCard from "../../components/RequestCard";
import Button from "../../components/Button";
import LinkButton from "../../components/LinkButton";

function Dashboard() {
  document.title = "Dashboard - SchoolMummy";

  const { plan } = usePlanContext();
  const { schools } = useSchoolsContext();
  const { user } = useUserContext();
  const { dashboard } = useDashboardContext();
  // const schools = '';
  return (
    <div className="">
      <div className="">
        <span className="text-2xl font-semibold">Dashboard</span>
      </div>
      <div className="mt-10">
        {plan?.name.toLowerCase() != "premium" && (
          <div className="p-5">
            <div className="p-3 border border-neutral-300 rounded-xl">
              <p className="font-semibold text-xl">Upgrade to Premium</p>
              <p className="text-sm mt-3">Subscribe to unlock new features</p>
              <LinkButton text={"Upgrade"} to={"/upgrade"} className={"mt-3"} />
            </div>
          </div>
        )}
        {schools ? (
          schools.length > 0 ? (
            <div className="flex flex-wrap flex-row justify-between gap-2 w-full">
              <OverviewCard
                number={
                  dashboard?.teachers?.length > 999
                    ? dashboard?.teachers?.length / 1000 + "K"
                    : dashboard?.teachers?.length
                }
                title={"Teachers"}
                Icon={UsersIcon}
              />
              <OverviewCard
                number={
                  dashboard?.students?.length > 999
                    ? dashboard?.students?.length / 1000 + "K"
                    : dashboard?.students?.length
                }
                title={"Students"}
                Icon={School}
              />
              <OverviewCard
                number={
                  dashboard?.schools?.length > 999
                    ? dashboard?.schools?.length / 1000 + "K"
                    : dashboard?.schools?.length
                }
                title={"Schools"}
                Icon={BuildingOfficeIcon}
              />
            </div>
          ) : (
            <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-fit">
              <h2 className="text-3xl">
                Welcome <b>{user.first_name}</b>
              </h2>
              <p>
                You have not added any school yet. Click on the button below to
                add.
              </p>

              <p className="mt-10">
                <Link
                  to="/admin/add-school"
                  className="bg-blue-500 rounded-3xl hover:bg-blue-600 text-white p-3 px-10 shadow-lg"
                >
                  Add School
                </Link>
              </p>
            </div>
          )
        ) : (
          <CircularLoading />
        )}
      </div>
      <div className="border p-5 mt-10 border-neutral-200 rounded-xl ">
        <div className=" flex justify-between">
          <span className="text-lg rounded-full p-1 text-sm bg-blue-50 px-3 font-semibold">
            For You
          </span>
          <Link
            to={"/admin/for-you"}
            className="text-black hover:bg-gray-100 px-2 rounded-full text-sm p-1"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 flex flex-col items-center">
          <div className="flex flex-col gap-2 w-full items-center">
            {dashboard?.teacher_join_requests?.slice(0, 4).map((request, _) => (
              <RequestCard request={request} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { Dashboard };
