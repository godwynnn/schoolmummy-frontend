import React, { useState } from "react";
import Input from "../components/Input";
import { Link, useNavigate } from "react-router-dom";
import { POST } from "../utils/request";
import toastMessage from "../utils/toast";
import { UseLoadingContext } from "../contexts/LoadingContext";
import { UseUserContext } from "../contexts/UserContext";
import { get_authenticated_user } from "../utils/auth";

function Login() {
    const { isLoading, setIsLoading } = UseLoadingContext();
    const { setUser } = UseUserContext();

    const [loginForm, setLoginForm] = useState({
        password: "",
        email: "",
    });
    const navigate = useNavigate();
    const submitLogin = async (e) => {
        setIsLoading(true);
        e.preventDefault();
        POST({ url: "/auth/token", body: loginForm })
            .then((response) => {
                if (response.status == "success") {
                   get_authenticated_user().then((user)=>{
                    localStorage.setItem("user", JSON.stringify(user));
                    setUser(() => user)
                    console.log('New user')
                    console.log(user)
                    toastMessage("success", "Logged in successfully");
                    navigate("/");
                    })
                } else if (response.error) {
                    toastMessage("error", response.error);
                }
            })
            .catch((error) => {
                setIsLoading(false);
            });
        setIsLoading(false);
    };

    return (
        <>
            <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img
                        alt="Your Company"
                        src="/images/lyron_logo.png"
                        className="mx-auto h-5 w-30"
                    />
                    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                        Sign in to your account
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={submitLogin} method="POST" className="space-y-6">
                        <div>
                            <Input
                                label={"Email"}
                                id={"email"}
                                type={"email"}
                                name={"email"}
                                required={"1"}
                                value={loginForm.email}
                                onChange={(e) => {
                                    setLoginForm((current) => ({
                                        ...current,
                                        email: e.target.value,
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
                                onChange={(e) => {
                                    setLoginForm((current) => ({
                                        ...current,
                                        password: e.target.value,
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
                                className="flex w-full justify-center cursor-pointer rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 
                                font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:border-2 focus-visible:border-offset-2 
                                focus-visible:border-indigo-600"
                            >
                                Sign in
                            </button>
                        </div>
                    </form>

                    <p className="mt-10 text-center text-sm/6 text-gray-500">
                        Not a member?{" "}
                        <Link
                            to="/auth/signup"
                            className="font-semibold text-indigo-600 hover:text-indigo-500"
                        >
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}

export default Login;
