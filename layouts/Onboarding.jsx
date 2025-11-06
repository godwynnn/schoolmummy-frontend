import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavContext } from "../contexts/NavContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";

function Onboarding() {
  const navigate = useNavigate();
  const { user } = useUserContext();
  const { setIsLoading } = useLoadingContext();
  const { navProp, setNavProp } = useNavContext();

  useEffect(() => {
    setIsLoading(() => true);
    if (user == null) {
      // return <SplashScreen />;
    } else if (!user) {
      setIsLoading(() => false);
      navigate("auth/login");
    } else {
      setIsLoading(() => false);
      if (!user.is_active) navigate("/verify_email");
      else {
        if (navProp?.next) {
          navigate(navProp.next);
          setNavProp(() => null);
        }
      }
    }
  }, [user]);

  return user != null ? <Outlet></Outlet> : <SplashScreen />;
}

export default Onboarding;
