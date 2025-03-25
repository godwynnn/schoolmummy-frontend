import React from 'react'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { UseLoadingContext } from '../contexts/LoadingContext'
import Spinner from '../components/Spinner'

function AuthLayout() {
    const {isLoading,setIsLoading} = UseLoadingContext()

    return (
        <div className="h-full bg-white" >
            
            <Outlet></Outlet>
            <ToastContainer />
            <Spinner loading={isLoading} />

        </div>
    )
}

export default AuthLayout