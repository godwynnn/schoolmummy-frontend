import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { useUserContext } from "../../../contexts/UserContext";
import { submitRequest } from "../../../utils/submitRequest";

function ProfileSetNewPassword() {
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { state } = useLocation();
  const [newPasswordForm, setNewPasswordForm] = useState({
    code: state.code,
    password: "",
    email: user.email,
  });
  const submitNewPassword = (e) => {
    e.preventDefault();
    submitRequest({
      url: "/auth/set-password",
      method: "POST",
      data: newPasswordForm,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          toast.success("Password changed successfully");
          navigate("/account/profile");
        } else if (response.error) {
          toast.error("error", response.error);
        }
      },
      onError: (response) => {
        toast.error("error", response.error);
      },
    });
  };

  return (
    <>
      <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
        Set New Password
      </h2>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={submitNewPassword} method="POST" className="space-y-6">
          <div>
            <Input
              onChange={(value) => {
                setNewPasswordForm((current) => ({
                  ...current,
                  password: value,
                }));
              }}
              value={newPasswordForm.password}
              label={"New Password"}
              id={"password"}
              type={"password"}
              name={"password"}
              required={"1"}
            ></Input>
          </div>
          <div className="text-center">
            <Button
              text={"Set new password"}
              className={"w-full"}
              textColor={"text-white"}
            />
          </div>
        </form>
      </div>
    </>
  );
}

export default ProfileSetNewPassword;
