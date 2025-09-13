import React from "react";
import CampusCard from "./CampusCard";
import LinkButton from "../LinkButton";
import UpgradeWrapper from "../UpgradeWrapper";
import { usePlanContext } from "../../contexts/PlanContext";

function Campuses({ school }) {
  const {plan} = usePlanContext()
  return school.campuses?.length > 0 ? (
    <>
      <div className="flex flex-col">
        <div className="md:w-md">
          <UpgradeWrapper
          defaultPlan={plan}
            used={school.campuses?.length}
            text={"Upgrade now to add more campuses"}
            limits={[
              { plan: "free", limit: 1 },
              { plan: "basic", limit: -1 },
            ]}
            element={
              <LinkButton
                text={"Add campus"}
                to={`/sms/admin/school/add-campus/${school?.id}`}
              />
            }
          />
        </div>
        <div className="mt-5">
          <div className="w-full flex flex-wrap gap-2 justify-between">
            {school.campuses.map((campus) => (
              <CampusCard campus={campus} />
            ))}
          </div>
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="mt-5 p-10 rounded-2xl border border-gray-200 text-center w-full">
        <div>No campus added</div>
        <LinkButton
          text={"Add campus"}
          to={`/sms/admin/school/add-campus/${school.id}`}
          className={"mt-5"}
        />
      </div>
    </>
  );
}

export default Campuses;
