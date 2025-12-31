import Button from "./Button";

function UpgradeButton({ text }) {
  return (
    <div className="p-3 border border-neutral-300 bg-gray-50 rounded-2xl max-w-max">
      <p className="font-semibold text-gray-700 text-lg">Upgrade to Standard</p>
      {/* <div className="h-max relative cursor-not-allowed opacity-30 mt-5">
        {element}
        <div className="absolute top-0 w-full h-full opacity-15 cursor-not-allowed"></div>
      </div> */}
      <p className="text-xs text-gray-600">{text || "Subscribe to unlock new features"}</p>
      <div className="mt-2">
        <Button
        size="xs"
          text={"Upgrade"}
          to={"/account/choose-plan"}
          fullWidth
          className={"rounded-full bg-black hover:bg-gray-800"}
        />
      </div>
    </div>
  );
}

export default UpgradeButton;
