import React, { useEffect, useState } from "react";
import Input from "../../../components/Input";
import { Link, Navigate, replace, useNavigate } from "react-router-dom";
import Button from "../../../components/Button";
import { POST } from "../../../utils/request";
import toastMessage from "../../../utils/toast";
import { useUserContext } from "../../../contexts/UserContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";

function ChangePassword() {
  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const navigate = useNavigate();
  const submitRequestCode = (e) => {
    setIsLoading(true);
    POST({ url: "/auth/code/request", body: { email: user.email } })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code sent successfully");
          navigate("/account/profile/confirm-code", {
            state: { email: user.email, url: "/account/profile/password/set" },
            replace: true,
          });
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
      <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
        Change your password
      </h2>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="text-center">
          We will send a 4 digit code to your email address{" "}
          <strong> {user.email}</strong>
        </div>

        <div className="text-center flex items-center flex-row justify-center mt-10">
          <Button
            onClick={submitRequestCode}
            text={"Request verificaton code"}
            textColor={"text-white"}
          />
        </div>
      </div>
    </>
  );
}

export default ChangePassword;
