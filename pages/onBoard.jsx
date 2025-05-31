import React, { useEffect } from "react";
import { useUserContext } from "../contexts/UserContext";
import { useLoadingContext } from "../contexts/LoadingContext";
import goToDashboard from "../utils/goToDashboard";
import { useNavigate } from "react-router-dom";
import SplashScreen from "./SplashScreen";

function OnBoard() {
  const navigate = useNavigate();
  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  setIsLoading(() => true);
  useEffect(() => {
    if (user) {
      setIsLoading(() => false);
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
      if (user != null && !user) {
        setIsLoading(() => false);
        navigate("/auth/login");
      }
    }
  }, [user]);

  return (
    <SplashScreen />
  );
}

export default OnBoard;
