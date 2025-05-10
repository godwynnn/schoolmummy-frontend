import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useNavigate } from "react-router-dom";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import Select from "../../components/Select";

function Signup() {
  const { isLoading, setIsLoading } = useLoadingContext();

  const [signupForm, setSignupForm] = useState({
    first_name: "",
    last_name: "",
    password: "",
    email: "",
    gender: "",
  });
  const [gender, setGenders] = useState(["male", "female"]);
  const navigate = useNavigate();
  const submitSignupForm = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    POST({ url: "/auth/signup", body: signupForm })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Account created successfully");
          navigate("/auth/verify-email", { state: signupForm });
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
            className="mx-auto h-10 w-30"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-semibold tracking-tight text-gray-900">
            Create account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={submitSignupForm} method="POST" className="space-y-6">
            <div>
              <Input
                label={"First name"}
                id={"first_name"}
                type={"text"}
                placeholder="Enter first name"
                name={"first_name"}
                required={"1"}
                value={signupForm.first_name}
                onChange={(value) => {
                  setSignupForm((current) => ({
                    ...current,
                    first_name: value,
                  }));
                }}
              ></Input>
            </div>
            <div>
              <Input
                label={"Last name"}
                id={"last_name"}
                type={"text"}
                placeholder="Enter your last name"
                name={"last_name"}
                required={"1"}
                value={signupForm.last_name}
                onChange={(value) => {
                  setSignupForm((current) => ({
                    ...current,
                    last_name: value,
                  }));
                }}
              ></Input>
            </div>
            <div>
              <Input
                label={"Email address"}
                id={"email"}
                type={"email"}
                placeholder={"Enter email address"}
                name={"email"}
                required={"1"}
                value={signupForm.email}
                onChange={(value) => {
                  setSignupForm((current) => ({
                    ...current,
                    email: value,
                  }));
                }}
              ></Input>
            </div>
            <div className="mt-4 ">
              <Select
                label={"Gender *"}
                name={"gender-accepted"}
                id={"gender-accepted"}
                title={"Select gender"}
                options={gender}
                setOptions={setGenders}
                value={signupForm.gender}
                onChange={(value) => {
                  setSignupForm((current) => ({
                    ...current,
                    gender: value,
                  }));
                }}
              ></Select>
            </div>
            <div>
              <Input
                label={"Password"}
                id={"password"}
                type={"password"}
                placeholder={"Enter password"}
                name={"password"}
                required={"1"}
                value={signupForm.password}
                onChange={(value) => {
                  setSignupForm((current) => ({
                    ...current,
                    password: value,
                  }));
                }}
              ></Input>
            </div>
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:border-2 focus-visible:border-offset-2 focus-visible:border-indigo-600"
              >
                Sign up
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-500">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="font-semibold text-indigo-600 hover:text-indigo-500"
            >
              login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Signup;
