import React from "react";
import { useUserContext } from "../contexts/UserContext";
import LinkButton from "./LinkButton";

function LoginCard({headerText, subText}) {
    const {user} = useUserContext()
  return (
    user != null &&
    !user && (
      <div className="p-5">
        <div className="p-4 border border-neutral-300 rounded-2xl w-full ">
          <p className="font-bold text-2xl">{headerText}</p>

          <p className="text-sm mt-3">{subText}</p>

          <LinkButton text={"Login"} to={"/auth/login"} className={"mt-3"} />
        </div>
      </div>
    )
  );
}

export default LoginCard;
