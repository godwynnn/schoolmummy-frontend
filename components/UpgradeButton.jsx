import Button from "./Button";

function UpgradeButton({ text }) {
  return (
    <div className="p-3 border border-neutral-300 bg-gray-50 rounded-2xl w-full  md:max-w-xs">
      <p className="font-semibold text-gray-700 text-lg">
        Upgrade to BusinessPlus
      </p>
      <p className="text-xs text-gray-600">
        {text || "Subscribe to unlock new features"}
      </p>
      <div className="mt-2 ">
        <Button
          size="xs"
          text={"Upgrade"}
          to={"/account/upgrade"}
          fullWidth
          className={"rounded-full bg-black hover:bg-gray-800"}
        />
      </div>
    </div>
  );
}

export default UpgradeButton;
