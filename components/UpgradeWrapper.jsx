import UpgradeButton from "./UpgradeButton";

function UpgradeWrapper({ defaultPlan, element, used, limits, text }) {
  return defaultPlan?.name?.toLowerCase() == "standard" ||
    limits?.filter(
      (limit, _) => limit.plan.toLowerCase() == defaultPlan?.name?.toLowerCase()
    )[0]?.limit == -1 ? (
    element
  ) : used <
    limits?.filter(
      (limit, _) => limit.plan.toLowerCase() == defaultPlan?.name?.toLowerCase()
    )[0]?.limit ? (
    element
  ) : (
    <>
      <UpgradeButton element={element} text={text} />
    </>
  );
}

export default UpgradeWrapper;
