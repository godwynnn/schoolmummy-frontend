import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  UserIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import React from "react";
import { Link } from "react-router-dom";
import OverviewCard from "../OverviewCard";
import { PersonOutline, School } from "@mui/icons-material";

function AdminOverview({ students_count, teachers_count }) {
  return (
    <section className="">
      <div className="flex flex-wrap flex-row justify-between gap-2 w-full">
        <OverviewCard
          number={
            students_count > 999 ? students_count / 1000 + "K" : students_count
          }
          title={"Student Count"}
          Icon={School}
        />
        <OverviewCard
          number={
            teachers_count > 999 ? teachers_count / 1000 + "K" : teachers_count
          }
          title={"Teachers Count"}
          Icon={PersonOutline}
        />
        {/* <OverviewCard
                number={
                  dashboard?.schools?.length > 999
                    ? dashboard?.schools?.length / 1000 + "K"
                    : dashboard?.schools?.length
                }
                title={"Schools"}
                Icon={BuildingOfficeIcon}
              /> */}
      </div>
    </section>
  );
}

export default AdminOverview;
