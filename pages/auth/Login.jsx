import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, useNavigate } from "react-router-dom";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useUserContext } from "../../contexts/UserContext";
import { useNavContext } from "../../contexts/NavContext";
import Button from "../../components/Button";
import { useAnonymousUserContext } from "../../contexts/AnonymousUserContext";

function Login() {
  const { setIsLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const { setAnonymousUser } = useAnonymousUserContext();
  document.title = "Login - SchoolMummy";
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);
  const [loginForm, setLoginForm] = useState({
    password: "",
    email: "",
  });
  const navigate = useNavigate();
  const { navProp, setNavProp } = useNavContext();
  const submitLogin = async (e) => {
    setIsLoading(() => true);
    e.preventDefault();
    POST({ url: "/auth/token", body: loginForm })
      .then((response) => {
        setIsLoading(() => false);
        if (response.status == "success") {
          // localStorage.setItem("user", JSON.stringify(response.user));
          setUser(() => response.user);
          GET({ url: "/auth/set-csrf" }).then((response) => {
            if (response.csrftoken)
              localStorage.setItem("csrfToken", response.csrftoken);
          });
          toastMessage("success", "Logged in successfully");
          navigate("/");
          setIsLoading(() => false);
        }
        else if(response.error) toastMessage("error",response.error);
        else if (response.in_active) {
          setAnonymousUser(()=>loginForm)
          navigate("/auth/verify-email",);
        } else if (response.error) {
          // toastMessage("error", response.error);
          // setIsLoading(() => false);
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

      <div className="mt-10 mx-auto w-full md:max-w-sm">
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

          <div className="">
            <Link
              to={"/auth/forgot-password"}
              className="text-teal-900 font-semibold text-sm hover:text-blue-950"
            >
              Forgot password
            </Link>
          </div>
          <div className="flex justify-between flex-wrap">
            <div>
              <Button
                type={"button"}
                onClick={() => navigate("/auth/signup")}
                variant="ghost"
                text={"Create account"}

              />
            </div>
            <div>
              <Button type={"submit"} text={"Sign In"} />
            </div>
          </div>
        </form>
        {/* 
        <p className="mt-10 text-center text-sm/6 text-gray-500">
          Don't have an account?{" "}
          <Link
            to=""
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Sign Up
          </Link>
        </p> */}
      </div>
    </>
  );
}

export default Login;
