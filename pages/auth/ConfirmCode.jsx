import React, { useState } from "react";
import Input from "../../components/Input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import toastMessage from "../../utils/toast";

function ConfirmCode() {
    const navigate = useNavigate()
    const {state} = useLocation()  
    const [confirmCodeForm, setConfirmCodeForm] = useState({
        code:'',
        email:state.email
    })

    const submitCode = (e) => {
        e.preventDefault();
        navigate('/auth/set-new-password', {state:confirmCodeForm} )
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
                        Email verification
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={submitCode} method="POST" className="space-y-6">
                        <div>
                            Check your email <span className="font-semibold">{state.email}</span>  for 4-digits code sent to you.
                        </div>
                        <div>
                            <Input  onChange={(value) => {
                                setConfirmCodeForm((current)=>({...current,code:value}) )}}

                                label={'4-digits code'} id={'code'} type={'text'} name={'code'} required={'1'} ></Input>
                        </div>

                        <div>
                            <Button text={'Confirm code'} textColor={'text-white'}  />
                               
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

export default ConfirmCode;
