import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useLoadingContext } from "../contexts/LoadingContext";
import Spinner from "../components/Spinner";
import { UseUserContext } from "../contexts/UserContext";

function ProfileLayout() {
  return (
    <div className="h-full bg-white">
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 md:mt-20">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm border p-10 border-neutral-200 rounded-lg">
          <img
            alt="SchoolMummy"
            src="/images/logo-full-h.png"
            className="mx-auto h-10 w-auto"
          />
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}

export default ProfileLayout;
