import { useEffect, useState } from "react";
import CircularLoading from "./CircularLoading";
import UpgradeCard from "./UpgradeCard";

function PageUpgradeWrapper({ element, limits, used, plan, max, text }) {
  const [planObj, setPlanObj] = useState(null);
  useEffect(() => {
    if (plan) {
      setPlanObj(
        () =>
          limits?.find(
            (limit, _) =>
              limit?.plan.toLowerCase() == plan?.name?.toLowerCase(),
          ) || false,
      );
    }
  }, [plan]);

  return (
    <div className="">
      {planObj != null ? (
        planObj ? (
          planObj.limit == -1 || used < planObj.limit ? (
            element
          ) : used >= max ? (
            ""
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
