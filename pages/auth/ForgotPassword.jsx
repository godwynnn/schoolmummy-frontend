import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";

function ForgotPassword() {
  document.title = 'Forgot Password - SchoolMummy'

  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { setIsLoading } = useLoadingContext();

  // useEffect(()=>{
  //     alert(email)
  // },[email])
  const submitRequestCode = (e) => {
    e.preventDefault();
    setIsLoading(true);
    POST({ url: "/auth/code/request", body: { email: email } })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code sent successfully");
          navigate("/auth/confirm-code", {
            state: { email: email, },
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
    <div className="text-center ">

      <h2 className="text-3xl font-semibold tracking-tight text-gray-900">
        Change your password
      </h2>
        <p className="text-sm mt-5">Enter your email address below to verify your account.</p>
    </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-sm mt-5">
        <form
          onSubmit={submitRequestCode}
          action="#"
          method="POST"
          className="space-y-6"
        >
          <div>
            <Input
              onChange={(value) => {
                setEmail(() => value);
              }}
              value={email}
              label={"Email Address"}
              id={"email"}
              type={"email"}
              name={"email"}
              required={"1"}
            ></Input>
          </div>

          <div className="text-center">
            <Button
              text={"Request verificaton code"}
              textColor={"text-white"}
              className={'w-full'}
            />
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-500">
          Remembered your password?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Login
          </Link>
        </p>
      </div>
    </>
  );
}

export default ForgotPassword;
