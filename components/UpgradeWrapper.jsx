import UpgradeButton from "./UpgradeButton";

function UpgradeWrapper({ defaultPlan, element, used, limits, text, max }) {
  return limits?.find(
    (limit, _) => limit.plan.toLowerCase() == defaultPlan?.name?.toLowerCase(),
  )?.limit == -1 ? (
    element
  ) : used <
    limits?.find(
      (limit, _) =>
        limit.plan.toLowerCase() == defaultPlan?.name?.toLowerCase(),
    )?.limit ? (
    element
  ) : used >= max ? (
    <div className="p-3 border border-neutral-300 bg-gray-50 rounded-2xl w-full md:max-w-md">
      <p className="font-semibold text-gray-700 text-lg">Quota Exhausted</p>
      <p className="text-xs text-gray-600">
        {"Max usage reached. No upgrade is required."} {text}
      </p>
    </div>
  ) : (
    <UpgradeButton element={element} text={text} />
  );
}

export default UpgradeWrapper;
