import { Lock } from "lucide-react";

const PLAN_ORDER = ["free", "basic", "standard", "premium"];

export default function UpgradeInfoCard({
  requiredPlan,
  activePlan,
  element,
  onNotifyAdmin,
  onViewPlans,
}) {
  const requiredIndex = PLAN_ORDER.indexOf(
    requiredPlan?.toLowerCase()
  );
  const activeIndex = PLAN_ORDER.indexOf(
    activePlan?.toLowerCase()
  );

  // Invalid plan names → fail safe (render element)
  if (requiredIndex === -1 || activeIndex === -1) {
    return element;
  }

  // Access granted
  if (activeIndex >= requiredIndex) {
    return element;
  }

  // Access denied → show upgrade info card
  return (
    <div className="relative z-10 w-full  flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#1C2B2B]  animate-fade-in-up">
      {/* Header */}
      {/* <div className="flex items-center justify-between p-4 pb-0">
        <h2 className="text-[#111818] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1">
          Feature Locked
        </h2>


      </div> */}

      {/* Content */}
      <div className="flex flex-col items-center px-6 pt-6 pb-8 text-center">
        {/* Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-5">
          <Lock size={40} className="text-primary" />
        </div>

        {/* Title */}
        <h2 className="text-[#111818] dark:text-white tracking-tight text-[24px] font-extrabold leading-tight mb-3">
          Upgrade Required
        </h2>

        {/* Description */}
        <p className="text-[#111818] dark:text-gray-300 text-[15px] font-medium leading-relaxed opacity-80">
          Your school is currently on the{" "}
          <span className="font-bold capitalize">{activePlan}</span>{" "}
          plan. This feature requires the{" "}
          <span className="font-bold capitalize">{requiredPlan}</span>{" "}
          plan or higher.
        </p>
        <p className="font-medium text-[15px] text-[#111818] dark:text-gray-300">Kindly contact this school's Administrator</p>

        {/* Actions */}
        {/* <div className="w-full space-y-3">
          <button
            onClick={onNotifyAdmin}
            className="flex w-full items-center justify-center rounded-full h-12 px-5 bg-primary hover:bg-[#15bdbd] transition-colors text-[#111818] text-base font-bold tracking-[0.015em]"
          >
            Notify Administrator
          </button>

          <button
            onClick={onViewPlans}
            className="flex w-full items-center justify-center rounded-full h-12 px-5 bg-transparent hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-primary font-bold text-base tracking-[0.015em]"
          >
            View Plan Details
          </button>
        </div> */}
      </div>
    </div>
  );
}
