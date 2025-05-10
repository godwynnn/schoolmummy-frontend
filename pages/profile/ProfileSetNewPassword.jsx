import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toastMessage from "../../utils/toast";
import Button from "../../components/Button";
import { UseUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";

function ProfileSetNewPassword() {
  const { user, setUser } = UseUserContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { state } = useLocation();
  const [confirmCodeForm, setNewPasswordForm] = useState({
    code: state.code,
    password: "",
    email: user.email,
  });
  const submitNewPassword = (e) => {
    e.preventDefault();
    setIsLoading(true);

    POST({ url: "/auth/set-password", body: confirmCodeForm })
      .then((response) => {
        if (response.status == "success") {
          setUser(() => response.user);
          localStorage.setItem("user", JSON.stringify(response.user));
          toastMessage("success", "Password changed successfully");
          navigate(-1);
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="/images/lyron_logo.png"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
            Set New Password
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            onSubmit={submitNewPassword}
            method="POST"
            className="space-y-6"
          >
         
            <div>
              <Input
                onChange={(value) => {
                  setNewPasswordForm((current) => ({
                    ...current,
                    password: value,
                  }));
                }}
                label={"New Password"}
                id={"password"}
                type={"password"}
                name={"password"}
                required={"1"}
              ></Input>
            </div>
            <div>
              <Button text={"Set new password"}  className={'w-full'}  textColor={"text-white"} />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default ProfileSetNewPassword;
