import React from "react";
import { usePlanContext } from "../contexts/PlanContext";
import UpgradeButton from "./UpgradeButton";

function UpgradeWrapper({ defaultPlan, element, used, limits, text }) {
  const { plan } = usePlanContext();

  return (
    <div>
      {(defaultPlan || plan)?.name.toLowerCase() == "premium" ||
      limits?.filter(
        (limit, _) =>
          limit.plan.toLowerCase() == (defaultPlan || plan)?.name.toLowerCase()
      )[0]?.limit == -1 ? (
        element
      ) : used <
        limits?.filter(
          (limit, _) =>
            limit.plan.toLowerCase() ==
            (defaultPlan || plan)?.name.toLowerCase()
        )[0]?.limit ? (
        element
      ) : (
        <>
          <UpgradeButton element={element} text={text} />
        </>
      )}
    </div>
  );
}

export default UpgradeWrapper;
