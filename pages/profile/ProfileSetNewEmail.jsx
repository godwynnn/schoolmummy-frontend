import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toastMessage from "../../utils/toast";
import Button from "../../components/Button";
import { UseUserContext } from "../../contexts/UserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { POST } from "../../utils/request";

function ProfileSetNewEmail() {
  const { user, setUser } = UseUserContext();
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();
  const { state } = useLocation();
  const [confirmCodeForm, setNewEmailForm] = useState({
    code: state.code,
    email: "",
  });
  const submitNewEmail = (e) => {
    e.preventDefault();
    setIsLoading(true);

    POST({ url: "/auth/email/set", body: confirmCodeForm })
      .then((response) => {
        if (response.status == "success") {
          setUser(() => response.user);
          localStorage.setItem("user", JSON.stringify(response.user));
          toastMessage("success", "Email address changed successfully");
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
            Change email
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            onSubmit={submitNewEmail}
            method="POST"
            className="space-y-6"
          >
           
            <div>
            <Input
                onChange={(value) => {
                  setNewEmailForm((current) => ({
                    ...current,
                    email: value,
                  }));
                }}
                label={"New Email"}
                id={"email"}
                type={"email"}
                name={"email"}
                required={"1"}
              ></Input>
            </div>
            <div>
              <Button text={"Set new email"} className={'w-full'} textColor={"text-white"} />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default ProfileSetNewEmail;
