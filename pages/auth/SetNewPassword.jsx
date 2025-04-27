import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toastMessage from "../../utils/toast";
import Button from "../../components/Button";

function SetNewPassword() {
    const navigate = useNavigate()
    const {state} = useLocation()  
    const [confirmCodeForm, setNewPasswordForm] = useState({
        code:'',
        password:'',
        email:state.email
    })

    const submitNewPassword = (e) => {
        e.preventDefault();
        // navigate('/auth/set-new-password', {state:} setNewPasswordForm)
        toastMessage('success',confirmCodeForm)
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
                        Change password
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={submitNewPassword} method="POST" className="space-y-6">
                        <div>
                            Enter new password
                        </div>
                        <div>
                            <Input label={'New password'} id={'password'} type={'password'} name={'password'} required={'1'} ></Input>
                        </div>
                        <div>
                            <Button text={'Set new password'} textColor={'text-white'}  />
                               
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

export default SetNewPassword;
