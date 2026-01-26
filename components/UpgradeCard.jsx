import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useModalContext } from "../contexts/ModalContext";
import Button from "./Button";

function UpgradeCard({ text, element }) {
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  return (
    <div className="relative z-10 w-full flex flex-col overflow-hidden rounded-xl bg-white :bg-[#1C2B2B] animate-fade-in-up">
      <div className="flex flex-col items-center px-6 pt-6 pb-8 text-center">
        {/* Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-5">
          <Lock size={40} className="text-primary" />
        </div>

        {/* Title */}
        <h2 className="text-[#111818] :text-white tracking-tight text-[24px] font-extrabold leading-tight mb-3">
          Upgrade Required
        </h2>
        <p className="text-[#111818] :text-gray-300 text-[15px] font-medium leading-relaxed opacity-80">
          Hello there!, it seems you've exhausted your limit on your current
          plan.
        </p>
        {/* <div className="h-max relative cursor-not-allowed opacity-30 mt-5">
        {element}
        <div className="absolute top-0 w-full h-full opacity-15 cursor-not-allowed"></div>
      </div> */}
        <p className="text-sm font-medium">
          {text || "Subscribe to unlock new features"}
        </p>
        <div className="mt-5">
          <Button
            text={"Upgrade now"}
            onClick={() => {
              setModalStatus(false);
              navigate("/account/upgrade");
            }}
            className={"mt-3 rounded-full"}
          />
        </div>
      </div>
    </div>
  );
}

export default UpgradeCard;
