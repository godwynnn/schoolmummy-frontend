import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import toastMessage from "../../utils/toast";
import { POST } from "../../utils/request";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { get_authenticated_user } from "../../utils/auth";
import { useUserContext } from "../../contexts/UserContext";

function VerifyEmail() {
    document.title = 'Verify Your Email - SchoolMummy'

  const { setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();

  const navigate = useNavigate();
  const { state } = useLocation();
  const [verifyEmailForm, setVerifyEmailForm] = useState({
    code: "",
    email: state?.email,
  });
  const submitVerifyEmailForm = (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    POST({
      url: "/auth/verify-email",
      body: verifyEmailForm,
    }).then((response) => {
      setIsLoading(() => false);

      if (response.status == "success") {
        toastMessage("success", "Email address verified successfully");
        setIsLoading(() => true);
        POST({
          url: "/auth/token",
          body: { email: verifyEmailForm.email, password: state.password },
        })
          .then((response) => {
            if (response.status == "success") {
              get_authenticated_user().then((user) => {
               setUser(() => user) 
               localStorage.setItem("user", JSON.stringify(user));
                ;
              });
              toastMessage("success", "Logged in successfully");
              setIsLoading(() => false);

              navigate("/");
            } else if (response.error) {
              toastMessage("error", response.error);
            }
            setIsLoading(() => false);
          })
          .catch((error) => {
            setIsLoading(() => false);
          });
      } else if (response.error) {
        toastMessage("error", response.error);
      }
    });
  };

  const resendCode = () => {
    setIsLoading(() => true);
    POST({
      url: "/auth/resend-code",
      body: verifyEmailForm,
    })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code resent successfully");
        } else if (response.error) {
          toastMessage("error", response.error);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        toastMessage("error", error);

        setIsLoading(() => false);
      });
  };
  return (
    <>
      <p className="mt-10 text-center text-4xl font-semibold text-gray-900">
        Email verification
      </p>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
        <form
          onSubmit={submitVerifyEmailForm}
          method="POST"
          className="space-y-6"
        >
          <div>
            Check your email{" "}
            <span className="font-semibold">{state?.email}</span> for 4-digits
            code sent to you.
          </div>
          <div>
            <Input
              label={"4-digits code"}
              id={"code"}
              type={"text"}
              name={"code"}
              required={"1"}
              placeholder={"Enter 4-digits code"}
              value={verifyEmailForm.code}
              onChange={(value) => {
                setVerifyEmailForm((current) => ({
                  ...current,
                  code: value,
                }));
              }}
            ></Input>
          </div>

          <div>
            <Button text={"Confirm code"} textColor={"text-white"} />
          </div>
        </form>
        <div className="mt-5 text-sm">
          <p>
            Didn't receive code?{" "}
            <button
              className="text-blue-500 cursor-pointer"
              onClick={resendCode}
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default VerifyEmail;
