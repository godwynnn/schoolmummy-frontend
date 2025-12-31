import { useEffect, useState } from "react";
import CircularLoading from "./CircularLoading";
import UpgradeCard from "./UpgradeCard";

function PageUpgradeWrapper({ element, limits, used, plan, text }) {
  const [planObj, setPlanObj] = useState(null);
  // const {plan} = usePlanContext()

  useEffect(() => {
    if (plan) {
      setPlanObj(
        () =>
          limits?.find(
            (limit, _) => limit?.plan.toLowerCase() == plan?.name?.toLowerCase()
          ) || false
      );
    }
  }, [plan]);

  return (
    <div className="">
      {planObj != null ? (
        planObj ? (
          planObj.limit == -1 ? (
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
          <div className="md:px-10 px-5">
            <UpgradeCard
              element={element}
              text={text || "Upgrade now to use more features"}
            />
          </div>
        )
      ) : (
        <CircularLoading />
      )}
    </div>
  );
}

export default PageUpgradeWrapper;
