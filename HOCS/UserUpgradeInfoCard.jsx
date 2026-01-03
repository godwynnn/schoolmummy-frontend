import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useModalContext } from "../contexts/ModalContext";

const PLAN_ORDER = [
  "free",
  "studentlite",
  "studentpro",
  "basic",
  "standard",
  "premium",
];

export default function UserUpgradeInfoCard({
  requiredPlan,
  activePlan,
  element,
}) {
  const requiredIndex = PLAN_ORDER.indexOf(requiredPlan?.toLowerCase());
  const activeIndex = PLAN_ORDER.indexOf(activePlan?.toLowerCase());
  const {setModalStatus} = useModalContext()
  const navigate = useNavigate()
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
    <div className="relative z-10 w-full flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#1C2B2B] animate-fade-in-up">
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
          You are currently on the{" "}
          <span className="font-bold capitalize">{activePlan}</span> plan. To
          access this feature, you need the{" "}
          <span className="font-bold capitalize">{requiredPlan}</span> plan or
          higher.
        </p>

        <p className="font-medium text-[15px] text-[#111818] dark:text-gray-300">
          Please consider upgrading your plan to gain access.
        </p>
        <div className="mt-5">
          <Button
            text={"Upgrade now"}
            onClick={() => {
              setModalStatus(false);
              navigate("/account/choose-plan");
            }}
            className={"mt-3 rounded-full"}
          />
        </div>
      </div>
    </div>
  );
}
