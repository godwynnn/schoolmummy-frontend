import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavContext } from "../contexts/NavContext";
import { usePlanContext } from "../contexts/PlanContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";

function Onboarding() {
  const navigate = useNavigate();
  const { user } = useUserContext();
  const { plan } = usePlanContext();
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
      if (!user.has_selected_plan || (plan != null && !plan)) {
        setIsLoading(false);
        navigate("/chooseplan");
        return;
      }

      if (!user.has_taken_onboard_next_step) {
        setIsLoading(false);
        navigate("/welcome");
        return;
      } else {
        if (navProp?.next) {
          navigate(navProp.next);
          setNavProp(() => null);
        }
      }
    }
  }, [user, plan]);

  return user != null ? <Outlet></Outlet> : <SplashScreen />;
}

export default Onboarding;
