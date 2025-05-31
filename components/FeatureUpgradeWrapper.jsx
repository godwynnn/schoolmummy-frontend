import React from "react";
import { usePlanContext } from "../contexts/PlanContext";
import UpgradeCard from "./UpgradeCard";
import LinkButton from "./LinkButton";

function FeatureUpgradeWrapper({ element, limits, text }) {
  const { plan } = usePlanContext();

  return (
    <div>
      {plan?.name == "premium" ? (
        element
      ) :
        limits?.filter((limit, _) => limit.plan == plan?.name)[0]?.is_enabled ? (
        element
      ) : (
        <>
          <UpgradeCard element={element} text={text} />
        </>
      )}
    </div>
  );
}

export default FeatureUpgradeWrapper;
