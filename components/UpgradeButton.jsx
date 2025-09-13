import React from "react";
import LinkButton from "./LinkButton";

function UpgradeButton({ text, element }) {
  return (
    <div className="p-4 border border-neutral-300 rounded-2xl w-full">
      <p className="font-semibold text-xl">Upgrade to Premium</p>
      {/* <div className="h-max relative cursor-not-allowed opacity-30 mt-5">
        {element}
        <div className="absolute top-0 w-full h-full opacity-15 cursor-not-allowed"></div>
      </div> */}
      <p className="text-sm">
        {text || "Subscribe to unlock new features"}
      </p>
<div className="mt-5">

      <LinkButton text={"Upgrade"} to={"/account/choose-plan"} className={"mt-3"} />
</div>
    </div>
  );
}

export default UpgradeButton;
