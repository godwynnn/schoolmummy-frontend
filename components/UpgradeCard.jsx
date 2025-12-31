import { useNavigate } from "react-router-dom";
import { useModalContext } from "../contexts/ModalContext";
import Button from "./Button";

function UpgradeCard({ text, element }) {
  const { setModalStatus } = useModalContext();
  const navigate = useNavigate();
  return (
    <div className="p-4 border border-neutral-300 bg-gray-50 rounded-2xl w-full text-center">
      <p className="font-semibold text-3xl text-gray-800">
        Upgrade to Standard
      </p>
      <p className="text-md">
        Hello there!, it seems you've exhausted your limit on your current plan.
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
            navigate("/account/choose-plan");
          }}
          className={"mt-3 rounded-full"}
        />
      </div>
    </div>
  );
}

export default UpgradeCard;
