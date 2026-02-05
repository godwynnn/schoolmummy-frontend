import { useUserContext } from "../contexts/UserContext";
import Button from "./Button";

function LoginCard({ headerText, subText }) {
  const { user } = useUserContext();
  return (
    user != null &&
    !user && (
      <div className="p-3 border border-neutral-300 rounded-2xl w-full max-w-xs gap-2 flex items-center justify-center bg-gray-100">
        <p className="text-xs">{subText}</p>

        <Button text={"Login"} to={"/auth/login"} fullWidth className={""} />
      </div>
    )
  );
}

export default LoginCard;
