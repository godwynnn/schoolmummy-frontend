import React from "react";
import UpgradeButton from "./UpgradeButton";

function UpgradeWrapper({ defaultPlan, element, used, limits, text }) {
  return (
    <div>
      {(defaultPlan)?.name?.toLowerCase() == "premium" ||
      limits?.filter(
        (limit, _) =>
          limit.plan.toLowerCase() == (defaultPlan)?.name?.toLowerCase()
      )[0]?.limit == -1 ? (
        element
      ) : used <
        limits?.filter(
          (limit, _) =>
            limit.plan.toLowerCase() ==
            (defaultPlan)?.name?.toLowerCase()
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
