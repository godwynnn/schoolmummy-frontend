import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import toastMessage from "../../utils/toast";
import { POST } from '../../utils/request';
import { useLoadingContext } from "../../contexts/LoadingContext";
import { get_authenticated_user } from "../../utils/auth";
import { useUserContext } from "../../contexts/UserContext";

function VerifyEmail() {
    const { setIsLoading } = useLoadingContext()
    const { user, setUser } = useUserContext();

    const navigate = useNavigate()
    const { state } = useLocation();
    const [verifyEmailForm, setVerifyEmailForm] = useState({
        code: '',
        email: state.email
    })
    const submitVerifyEmailForm = async (e) => {
        setIsLoading(true)
        e.preventDefault();
        let response = await POST({ url: '/auth/verify-email', body: verifyEmailForm })
        if (response.status == 'success') {
            toastMessage('success', 'Email address verified successfully')
            POST({ url: "/auth/token", body: {email:verifyEmailForm.email,password:state.password} })
                .then((response) => {
                    if (response.status == "success") {
                        get_authenticated_user().then((user) => {
                            localStorage.setItem("user", JSON.stringify(user));
                            setUser(() => user)
                        })
                        toastMessage("success", "Logged in successfully");
                        navigate("/");
                    } else if (response.error) {
                        toastMessage("error", response.error);
                    }
                })
                .catch((error) => {
                    setIsLoading(false);
                });
        }
        else if (response.error) {
            toastMessage('error', response.error)

        }
        setIsLoading(false)
    }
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
                        Email verification
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={submitVerifyEmailForm} method="POST" className="space-y-6">
                        <div>
                            Check your email <span className="font-semibold">{state.email}</span>  for 4-digits code sent to you.
                        </div>
                        <div>
                            <Input label={'4-digits code'} id={'code'} type={'text'} name={'code'} required={'1'} placeholder={'Enter 4-digits code'}
                                value={verifyEmailForm.code} onChange={(value) => {
                                    setVerifyEmailForm((current) => ({ ...current, code: value }))
                                }} ></Input>
                        </div>



                        <div>
                            <Button text={'Confirm code'} textColor={'text-white'}
                                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:border-2 focus-visible:border-offset-2 focus-visible:border-indigo-600" />

                        </div>
                    </form>


                </div>
            </div>
        </>
    );
}

export default VerifyEmail;
