import React, { useEffect, useState } from "react";
import Input from "../../components/Input";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { POST } from '../../utils/request';
import toastMessage from "../../utils/toast";

function ForgotPassword() {
    const [email, setEmail] = useState('')
    const navigate = useNavigate()
    // useEffect(()=>{
    //     alert(email)
    // },[email])
    const submitRequestCode = (e) => {
        e.preventDefault();
        navigate('/auth/confirm-code',{state:{email:email}})

    //     POST('/api/user/login',{email:email}).
    //     then( ({status,msg})=> {
    //        toastMessage(status,msg)    
    //        navigate('/')
    // }
    // )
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
                        Change your password
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={submitRequestCode} action="#" method="POST" className="space-y-6">
                        <div>
                            Enter your email address below to verify your account.
                        </div>
                        <div>
                            <Input onChange={(value) => {
                                setEmail(()=>value)
                            }} value={email} label={'Email address'} id={'email'} type={'email'} name={'email'} required={'1'} ></Input>
                        </div>

                        <div>
                            <Button text={'Request verificaton code'} textColor={'text-white'}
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
            </div>
        </>
    );
}

export default ForgotPassword;
