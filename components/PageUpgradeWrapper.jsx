import React, { useEffect, useState } from "react";
import { usePlanContext } from "../contexts/PlanContext";
import CircularLoading from "./CircularLoading";
import UpgradeCard from "./UpgradeCard";

function PageUpgradeWrapper({ element, plans, used, text }) {
  const { plan } = usePlanContext();
  const [planObj, setPlanObj] = useState(null);

  useEffect(() => {
    setPlanObj(
      () =>
        plans.filter(
          (planObj, _) =>
            planObj?.name.toLowerCase() == plan.name?.toLowerCase()
        )[0]
    );
  }, [plan]);
  return (
    <div className="md:p-3 p-2 px-10">
      {planObj != null ? (
        used < planObj.limit ? (
          element
        ) : (
          <>
            <UpgradeCard element={element} text={text || 'Upgrade now to use more features'} />
          </>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default PageUpgradeWrapper;
