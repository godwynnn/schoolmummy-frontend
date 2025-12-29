import Upgrade from "./Upgrade";

export default function UpgradeHOC({ Element, requiredPlan, activePlan }) {
  const activePlanName = activePlan?.name?.toLowerCase();
  const requiredPlanName = requiredPlan?.toLowerCase();

  if (activePlanName === requiredPlanName) {
    return <Element />;
  }

  return <Upgrade requiredPlan={requiredPlan} />;
}
