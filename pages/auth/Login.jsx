import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, useNavigate } from "react-router-dom";
import { POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { get_authenticated_user } from "../../utils/auth";

function Login() {
  const { isLoading, setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  document.title = 'Login - SchoolMummy'
  useEffect(() => {
    if (user) navigate("/");
  }, [user]);
  const [loginForm, setLoginForm] = useState({
    password: "",
    email: "",
  });
  const navigate = useNavigate();
  const submitLogin = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    POST({ url: "/auth/token", body: loginForm })
      .then((response) => {
        if (response.status == "success") {
          get_authenticated_user().then((user) => {
            localStorage.setItem("user", JSON.stringify(user));
            setUser(() => user);
            toastMessage("success", "Logged in successfully");
            navigate("/");
            setIsLoading(() => false);
          });
        } else if (response.in_active) {
          setIsLoading(() => false);
          navigate("/auth/verify-email", { state: loginForm });
        } else if (response.error) {
          toastMessage("error", response.error);
          setIsLoading(() => false);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
        setIsLoading(() => false);
      });
  };

  return (
    <>
      <h2 className="mt-10 text-center text-4xl font-semibold tracking-tight text-gray-900">
        Sign in
      </h2>

      <div className="mt-10 mx-auto w-full max-w-sm">
        <form onSubmit={submitLogin} method="POST" className="space-y-3">
          <div>
            <Input
              label={"Email/ID"}
              id={"email"}
              type={"text"}
              name={"email"}
              required={"1"}
              value={loginForm.email}
              onChange={(value) => {
                setLoginForm((current) => ({
                  ...current,
                  email: value,
                }));
              }}
            ></Input>
          </div>
          <div>
            <Input
              label={"Password"}
              id={"password"}
              type={"password"}
              name={"password"}
              required={"1"}
              value={loginForm.password}
              onChange={(value) => {
                setLoginForm((current) => ({
                  ...current,
                  password: value,
                }));
              }}
            ></Input>
          </div>
          <div className="text-right">
            <Link
              to={"/auth/forgot-password"}
              className="text-blue-900 hover:text-blue-950"
            >
              Forgot password
            </Link>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center cursor-pointer rounded-md bg-indigo-600 md:px-3 px-2 py-1.5 text-sm/6 
                                font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:border-2 focus-visible:border-offset-2 
                                focus-visible:border-indigo-600"
            >
              Sign in
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/auth/signup"
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Sign up
          </Link>
        </p>
      </div>
    </>
  );
}

export default Login;
