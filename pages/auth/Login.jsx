import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import CircularLoading from "../../components/CircularLoading";
import Input from "../../components/Input";
import { useAnonymousUserContext } from "../../contexts/AnonymousUserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { useTokenContext } from "../../contexts/TokenContext";
import { useUserContext } from "../../contexts/UserContext";
import { submitRequest } from "../../utils/submitRequest";

function Login() {
  const { setIsLoading, isLoading } = useLoadingContext();
  const { user, setUser } = useUserContext();
  const { token, setToken } = useTokenContext();
  const { setAnonymousUser } = useAnonymousUserContext();
  const { search } = useLocation();
  const URLObject = new URLSearchParams(search);
  const next = URLObject.get("next");
  document.title = "Login - SchoolMummy";
  useEffect(() => {
    if (user) {
      navigate(next || "/");
    }
  }, [user]);

  const [loginForm, setLoginForm] = useState({
    password: "",
    email: "",
  });
  const navigate = useNavigate();
  const submitLogin = async (e) => {
    e.preventDefault();
    submitRequest({
      url: "/auth/token",
      data: loginForm,
      setIsLoading,
      onSuccess: (response) => {
        if (response.status == "success") {
          if (response.in_active) {
            setAnonymousUser(() => loginForm);
            navigate("/auth/verify-email");
          } else {
            setUser(() => response.user);
            setToken(() => response.tokens);
            submitRequest({
              url: "/auth/set-csrf",
              method: "GET",
              setIsLoading,
              onSuccess: (response) => {
                if (response.csrftoken)
                  localStorage.setItem("csrfToken", response.csrftoken);
              },
            });
            toast.success("Logged in");
            navigate("/");
          }
        } else if (response.error) toast.error(response.error);
        else if (response.error) {
          toast.error(response.error);
        }
      },
      onError: (response) => {
        toast.error(response.error || "An error occured. Try again later");
      },
    });
  };

  console.log(user);

  return user != null ? (
    !user ? (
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
                <Button
                  isLoading={isLoading}
                  disabled={isLoading}
                  type={"submit"}
                  text={"Sign In"}
                />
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
    )
    :
    <CircularLoading />
  ) : (
    <CircularLoading />
  );
}

export default Login;
