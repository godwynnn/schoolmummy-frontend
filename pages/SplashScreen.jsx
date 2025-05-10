import React, { useEffect } from "react";
import { UseUserContext } from "../contexts/UserContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import goToDashboard from "../utils/goToDashboard";
import { useNavigate } from "react-router-dom";
import { get_authenticated_user } from "../utils/auth";

function SplashScreen() {
  const navigate = useNavigate();
  const { user, setUser } = UseUserContext();
  const { setIsLoading } = useLoadingContext();

  useEffect(() => {
    setIsLoading(() => true);
    if (user) {
      if (!user.is_active) navigate("/verify_email");
      else if (user.is_student) navigate("/student/dashboard");
      else if (user.is_teacher) navigate("/teacher/dashboard");
      else if (user.is_admin) navigate("/admin/dashboard");
      else {
        setIsLoading(() => false);
        navigate("auth/choose-profile");
      }
    } else {
      setIsLoading(() => false);

      if (!user) navigate("auth/login");
    }
  }, []);

  return (
    <div className="flex flex-col h-screen items-center w-screen justify-center bg-white p-10">
      <img src="/algoridm/algoridm-logo.png" className="w-40 md:w-60" alt="" />
    </div>
  );
}

export default SplashScreen;
