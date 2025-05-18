import React, { useEffect } from "react";
import { useUserContext } from "../contexts/UserContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import goToDashboard from "../utils/goToDashboard";
import { useNavigate } from "react-router-dom";
import { get_authenticated_user } from "../utils/auth";

function SplashScreen({ Element }) {
  const navigate = useNavigate();
  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  
  useEffect(() => {
    if (!user) navigate("/auth/login");
  }, [user]);
  return user ? (
    Element
  ) : (
    <div className="flex flex-col h-screen items-center w-screen justify-center bg-white p-10">
      <img src="/images/logo-full-h.png" className="w-40 md:w-60" alt="" />
    </div>
  );
}

export default SplashScreen;
