import { TrashIcon } from "@heroicons/react/20/solid";
import { useNavigate } from "react-router-dom";
import { useConfirmContext } from "../contexts/ConfirmDialogContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useModalContext } from "../contexts/ModalContext";
import { useUserContext } from "../contexts/UserContext";
import { DELETE } from "../utils/request";
import toastMessage from "../utils/toast";
import Button from "./Button";
import PersonalInfo from "./PersonalInfo";
import SecurityProfile from "./SecurityProfile";

function PersonalDetails() {
  const { setIsLoading } = useLoadingContext();
  const { setModalStatus } = useModalContext();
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
    <section className="text-sm">
      <PersonalInfo user={user} />
      <SecurityProfile user={user} />
      <div className="flex flex-col gap-3 capitalize mt-5">
        <div className="flex flex-row justify-between items-center border-b border-b-gray-200 pb-2">
          <p className="font-semibold">Account Deletion</p>
        </div>

        <div className="flex flex-wrap p-3">
          <Button
            onClick={() =>
              setConfirmStatus(() => ({
                onAccept: deleteAccount,
                isOpen: true,
                title: "Are you sure you want to delete your account?",
                message: (
                  <div>
                    <p>
                      Your account will be <strong>permanently deleted</strong>{" "}
                      from our system. This action{" "}
                      <strong>cannot be undone</strong>.
                    </p>
                    <p className="mt-2 text-sm text-red-600">
                      All your data, including personal information, posts, and
                      settings, will be <strong>lost permanently</strong>. Make
                      sure you have downloaded anything important before
                      proceeding.
                    </p>
                    <p className="mt-2 text-sm text-red-600">
                      This action is irreversible and final.
                    </p>
                  </div>
                ),
                status: "danger",
              }))
            }
            icon={<TrashIcon width={15} />}
            color="red"
            text={"Delete My Account"}
          />
        </div>
      </div>
    </section>
  );
}

export default PersonalDetails;
