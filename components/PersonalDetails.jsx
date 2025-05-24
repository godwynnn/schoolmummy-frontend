import React from "react";
import Button from "./Button";
import LinkButton from "./LinkButton";
import { TrashIcon } from "@heroicons/react/20/solid";
import SecurityProfile from "./SecurityProfile";
import { useConfirmContext } from "../contexts/ConfirmDialogContext";
import { useUserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { DELETE } from "../utils/request";
import toastMessage from "../utils/toast";

function PersonalDetails() {
  const { setIsLoading } = useLoadingContext();
  const { setConfirmStatus } = useConfirmContext();
  const { user, setUser } = useUserContext();
  const navigate = useNavigate();
  const deleteAccount = () => {
    setIsLoading(() => true);
    DELETE({
      url: "/auth/user",
    })
      .then((response) => {
        setIsLoading(() => false);
        if (response["status"] == "success") {
          toastMessage("success", "Account removed successfully");
          setUser(() => false);
          localStorage.clear();
          navigate("/auth/login", { replace: true });
        } else if (response["status"] == "error") {
          toastMessage("error", response["error"]);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };
  return (
    <section className="text-xs">
      <div className="p-3 flex flex-col gap-3 capitalize">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
              Personal Information
            </p>
          </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">First Name:</p> <p>{user?.first_name}</p>
        </div>
        <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Last Name:</p> <p>{user?.last_name}</p>
        </div>
        {/* <div className="flex flex-wrap gap-5">
          <p className="font-semibold">Phone Number:</p>
          {user?.phone_number}
        </div> */}
        <LinkButton to={`/account/profile/edit`} text={"Edit Profile"} />
      </div>
      <SecurityProfile user={user} />
      <div className="p-3 flex flex-col gap-3 capitalize mt-5">
          <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
            <p className="font-semibold bg-blue-50 text-sm rounded-md p-1 px-2">
            Account
            </p>
          </div>

        <div className="flex flex-wrap mt-10">
          <Button
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: deleteAccount,
                isOpen: true,
                title: "Are you sure you want to delete your account?",
                message: (
                  <p>
                    Your account will be <strong>deleted</strong> from our system. This action cannot be undone.
                  </p>
                ),
                status: "danger",
              }))
            }
            icon={<TrashIcon width={15} />}
            className={
              "hover:bg-red-500 bg-transparent text-red-500 border-2 border-red-500"
            }
            textColor={"hover:text-white text-red-500"}
            text={"Delete My Account"}
          ></Button>
        </div>
      </div>
    </section>
  );
}

export default PersonalDetails;
