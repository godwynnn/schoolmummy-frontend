import { useGoogleLogin } from "@react-oauth/google";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { useAnonymousUserContext } from "../../contexts/AnonymousUserContext";
import { useLoadingContext } from "../../contexts/LoadingContext";
import { usePageLoadingContext } from "../../contexts/PageLoadingContext";
import { useTokenContext } from "../../contexts/TokenContext";
import { useUserContext } from "../../contexts/UserContext";
import { useGoogleOneTapLogin } from "@react-oauth/google";
import { submitRequest } from "../../utils/submitRequest";
import { GoogleLogin } from '@react-oauth/google';

function Login() {
  const { setIsLoading, isLoading } = useLoadingContext();
  const { pageLoading, setPageLoading } = usePageLoadingContext();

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

  // GOOGLE SOCIAL AUTHENTICATION

//   <GoogleLogin 
//   useOneTap
//   onSuccess={tokenResponse => {
//     console.log(tokenResponse);
//   }}
//   onError={() => {
//     console.log('Login Failed');
//   }}
  
// />;

  useGoogleOneTapLogin({
    onSuccess: async credentialResponse => {
      console.log(credentialResponse);
      // console.log(credentialResponse)
      const response = await handleSocialLogin({id_token: credentialResponse.credential})
      console.log(response)
    },
    onError: () => {
      toast.error('Login Failed', {
        theme: "light",

      })
      console.log('Login Failed');
    },
  });

  const handleSocialLogin = async (res) => {
    submitRequest({
      setIsLoading: setPageLoading,
      url: "/auth/verify/social/google-oauth2",
      method: "POST",
      data:  res,
      onSuccess: (response) => {
        if (response.status === "success") {
          setUser(() => response.user);
          console.log(response.user)
          setToken(() => response.tokens);
          submitRequest({
            url: "/auth/set-csrf",
            method: "GET",
            setIsLoading: setPageLoading,

            onSuccess: (response) => {
              if (response.csrftoken) console.log(response.csrftoken);
              localStorage.setItem("csrfToken", response.csrftoken);
            },
          });
          toast.success("Logged in");
          navigate("/");
        } else {
          toast.error("Login Failed", {
            theme: "light",
          });
          console.log("failed");
        }
      },
    });
  };

  const HandleGoogleLogin = useGoogleLogin({
    onError: () => {
      toast.error("Google signin failed");
    },
    onSuccess: async (tokenResponse) => {
      handleSocialLogin({access_token: tokenResponse.access_token});
    },
  });

  return (
    <>
      <h2 className="text-center text-4xl font-semibold tracking-tight text-gray-900">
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
          <div className="flex justify-end">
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

        <div className="mt-5 flex flex-col gap-2">
          <div>
            <button
              type="button"
              onClick={() => HandleGoogleLogin()}
              className="w-full py-2 cursor-pointer px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
            >
              <svg
                className="w-4 h-auto"
                width="46"
                height="47"
                viewBox="0 0 46 47"
                fill="none"
              >
                <path
                  d="M46 24.0287C46 22.09 45.8533 20.68 45.5013 19.2112H23.4694V27.9356H36.4069C36.1429 30.1094 34.7347 33.37 31.5957 35.5731L31.5663 35.8669L38.5191 41.2719L38.9885 41.3306C43.4477 37.2181 46 31.1669 46 24.0287Z"
                  fill="#4285F4"
                />
                <path
                  d="M23.4694 47C29.8061 47 35.1161 44.9144 39.0179 41.3012L31.625 35.5437C29.6301 36.9244 26.9898 37.8937 23.4987 37.8937C17.2793 37.8937 12.0281 33.7812 10.1505 28.1412L9.88649 28.1706L2.61097 33.7812L2.52296 34.0456C6.36608 41.7125 14.287 47 23.4694 47Z"
                  fill="#34A853"
                />
                <path
                  d="M10.1212 28.1413C9.62245 26.6725 9.32908 25.1156 9.32908 23.5C9.32908 21.8844 9.62245 20.3275 10.0918 18.8588V18.5356L2.75765 12.8369L2.52296 12.9544C0.909439 16.1269 0 19.7106 0 23.5C0 27.2894 0.909439 30.8731 2.49362 34.0456L10.1212 28.1413Z"
                  fill="#FBBC05"
                />
                <path
                  d="M23.4694 9.07688C27.8699 9.07688 30.8622 10.9863 32.5344 12.5725L39.1645 6.11C35.0867 2.32063 29.8061 0 23.4694 0C14.287 0 6.36607 5.2875 2.49362 12.9544L10.0918 18.8588C11.9987 13.1894 17.25 9.07688 23.4694 9.07688Z"
                  fill="#EB4335"
                />
              </svg>
              Continue with Google
            </button>
          </div>
          <div>
            <Button
              type={"button"}
              onClick={() => navigate("/auth/signup")}
              variant="outline"
              fullWidth
              text={"Signup with email address"}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
