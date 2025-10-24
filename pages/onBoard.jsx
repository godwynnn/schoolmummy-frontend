import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavContext } from "../contexts/NavContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "./SplashScreen";

function OnBoard() {
  const navigate = useNavigate();
  const { user, setUser } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const { navProp, setNavProp } = useNavContext();

  useEffect(() => {
    setIsLoading(() => true);
    if (user == null) {
    } else if (!user) {
      setIsLoading(() => false);
      navigate("auth/login");
    }
    else {
      setIsLoading(() => false);
      if (!user.is_active) navigate("/verify_email");
      else {
        if (navProp?.next) {
          navigate(navProp.next);
          setNavProp(() => null);
        } 
        // else if (user.is_student) navigate("/student/dashboard");
        else navigate("/dashboard");
        // else if (user.is_admin) navigate("/dashboard");
        // else {
        //   setIsLoading(() => false);
        //   navigate("auth/choose-profile");
        // }
      }
    } 
    // else {
    //   setIsLoading(() => false);
    //   if (user != null && !user) {
    //     setIsLoading(() => false);
    //     navigate("/auth/login");
    //   }
    // }
  }, [user]);

  return <SplashScreen />;
}

export default OnBoard;
