import { useEffect, useState } from "react";
import { usePlanContext } from "../contexts/PlanContext";
import CircularLoading from "./CircularLoading";
import UpgradeCard from "./UpgradeCard";

function PageUpgradeWrapper({ element, limits, used, text }) {
  const [planObj, setPlanObj] = useState(null);
  const {plan} = usePlanContext()

  console.log(limits)
  useEffect(() => {
    if (plan) {
      setPlanObj(
        () =>
          limits?.find(
            (limit, _) =>
              limit?.plan.toLowerCase() == plan?.name?.toLowerCase()
          )
      );
    }
  }, [plan]);
  return (
    <div className="">
      {planObj != null ? (
        planObj?.plan.toLowerCase() == "premium" || planObj.limit == -1 ? (
          element
        ) : used < planObj.limit ? (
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
