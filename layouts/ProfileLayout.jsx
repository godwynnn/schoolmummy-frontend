import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useLoadingContext } from "../contexts/LoadingContext";
import Spinner from "../components/Spinner";
import { UseUserContext } from "../contexts/UserContext";

function ProfileLayout() {
  return (
    <div className="h-full bg-white">
      <div className="p-5">
        <img
          src="/algoridm/algoridm-logo.png"
          className="w-20 md:w-28"
          alt=""
        />
      </div>
      <Outlet></Outlet>
    </div>
  );
}

export default ProfileLayout;
