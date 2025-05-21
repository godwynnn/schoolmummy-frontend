import React, { useState } from "react";
import Input from "../../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toastMessage from "../../../utils/toast";
import Button from "../../../components/Button";
import { useUserContext } from "../../../contexts/UserContext";
import { useLoadingContext } from "../../../contexts/LoadingContext";
import { POST } from "../../../utils/request";

function ProfileSetNewEmail() {
  const { user, setUser } = useUserContext();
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

          <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
            Change Email
          </h2>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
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
                placeholder={'Enter New Email Addess'}
              ></Input>
            </div>
            <div className="text-center">
              <Button text={"Set new email"} textColor={"text-white"} />
            </div>
          </form>
        </div>
    
    </>
  );
}

export default ProfileSetNewEmail;
