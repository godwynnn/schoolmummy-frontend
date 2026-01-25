import { Lock } from "lucide-react";

const PLAN_ORDER = [
  "free",
  "studentlite",
  "family",
  "businessgo",
  "businessplus",
  "premium",
  "prime",
];

export default function UpgradeInfoCard({
  requiredPlan,
  activePlan,
  element,
  onNotifyAdmin,
  onViewPlans,
}) {
  const requiredIndex = PLAN_ORDER.indexOf(requiredPlan?.toLowerCase());
  const activeIndex = PLAN_ORDER.indexOf(activePlan?.toLowerCase());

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
    <div className="relative z-10 w-full  flex flex-col overflow-hidden rounded-xl bg-white :bg-[#1C2B2B]  animate-fade-in-up">
      <div className="flex flex-col items-center px-6 pt-6 pb-8 text-center">
        {/* Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-5">
          <Lock size={40} className="text-primary" />
        </div>

        {/* Title */}
        <h2 className="text-[#111818] :text-white tracking-tight text-[24px] font-extrabold leading-tight mb-3">
          Upgrade Required
        </h2>

        {/* Description */}
        <p className="text-[#111818] text-[15px] font-medium leading-relaxed opacity-80">
          Your school is currently on the{" "}
          <span className="font-bold capitalize">{activePlan}</span> plan. This
          feature requires{" "}
          <span className="font-bold capitalize">{requiredPlan}</span>
          {requiredIndex < PLAN_ORDER.length - 1 && " plan or higher"}.
        </p>
        <p className="font-medium text-[15px] text-[#111818] opacity-80">
          Kindly contact this school's Administrator
        </p>
      </div>
    </div>
  );
}
