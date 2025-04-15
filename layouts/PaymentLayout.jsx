import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { UseLoadingContext } from "../contexts/LoadingContext";
import Spinner from "../components/Spinner";
import { UseUserContext } from "../contexts/UserContext";

function PaymentLayout() {
  const { isLoading, setIsLoading } = UseLoadingContext();
  const { user } = UseUserContext();
  const navigate = useNavigate();
  // useEffect(() => {
  //   setIsLoading(() => true);
  //   if (user) {
  //     navigate("/");
  //     setIsLoading(() => false);
  //   }
  //   setIsLoading(() => false);
  // }, []);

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

export default PaymentLayout;
