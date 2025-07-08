import React, { useEffect, useState } from "react";
import { usePlanContext } from "../contexts/PlanContext";
import CircularLoading from "./CircularLoading";
import UpgradeCard from "./UpgradeCard";

function PageUpgradeWrapper({ element, plans, used, text }) {
  const { plan } = usePlanContext();
    const [planObj, setPlanObj] = useState(null);

  useEffect(() => {
    if (plan) {
      setPlanObj(
        () =>
          plans?.filter(
            (planObj, _) =>
              planObj?.name.toLowerCase() == plan?.name?.toLowerCase()
          )[0]
      );
    }
  }, [plan]);
  return (
    <div className="md:p-3 p-2">
      {planObj != null ? (
        planObj?.name.toLowerCase() == "premium" ||
      planObj.limit == -1 ? (
        element
      ) : used <
        planObj.limit ? (
        element
      ) : (
          <>
            <div className="md:px-10 px-5">
              <UpgradeCard
                element={element}
                text={text || "Upgrade now to use more features"}
              />
            </div>
          </>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default PageUpgradeWrapper;
