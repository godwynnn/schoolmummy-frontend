import DiamondIcon from "@mui/icons-material/Diamond";
import { Link } from "react-router-dom";
import { usePlanContext } from "../contexts/PlanContext";
function FeatureUpgradeWrapper({ element, limits, text }) {
  const { plan } = usePlanContext();

  return (
    <div>
      {plan?.name == "businessplus" ? (
        element
      ) : limits?.filter((limit, _) => limit.plan.toLowerCase() == plan?.name.toLowerCase())[0]
          ?.is_enabled ? (
        <div>{element}</div>
      ) : (
        <>
          <div className="w-full">
            {/* <p className="font-semibold text-xl">Upgrade to BusinessPlus</p> */}
            <Link to={"/account/choose-plan"} className={"cursor-pointer"}>
              <div className="relative mt-5">
                <div className="">
                  {element}
                          <div className="absolute top-0 w-full h-full opacity-15"></div>

                   </div>
                <div className="absolute -top-3 shadow-md right-3 h-8 items-center justify-center rounded-full flex w-8 bg-amber-300">
                  <DiamondIcon fontSize="small" className="mt-1" />
                </div>
              </div>
            </Link>
            {/* <p className="text-sm">
        {text || "Subscribe to unlock new features"}
      </p> */}
          </div>
        </>
      )}
    </div>
  );
}

export default FeatureUpgradeWrapper;
