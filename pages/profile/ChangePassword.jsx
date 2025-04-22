import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, Navigate, replace, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseUserContext } from "../../contexts/UserContext";
import { UseLoadingContext } from "../../contexts/LoadingContext";

function ChangePassword() {
  const { user, setUser } = UseUserContext();
  const { setIsLoading } = UseLoadingContext();
  const navigate = useNavigate();
  const submitRequestCode = (e) => {
    setIsLoading(true);
    POST({ url: "/auth/code/request", body: { email: user.email } })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code sent successfully");
          navigate("/profile/confirm-code", { state: { email: user.email, url:'/profile/email/set'},replace:true });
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
            Change your password
          </h2>
        </div>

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
      </div>
    </>
  );
}

export default ChangePassword;
