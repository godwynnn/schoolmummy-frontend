import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useNavContext } from "../contexts/NavContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";

function Onboarding({element}) {
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useUserContext();
  const { setIsLoading, isLoading } = useLoadingContext();
  const { navProp, setNavProp } = useNavContext();

  useEffect(() => {
    // Still resolving auth state
    if (user === null) {
      setIsLoading(true);
      return;
    }

    // Not authenticated
    if (!user) {
      setIsLoading(false);
      navigate("/auth/login");
      return;
    }

    // Has NOT completed onboarding
    if (!user.has_taken_onboard_next_step) {
      setIsLoading(false);
      navigate("/welcome");
      return;
    }

    // Handle deferred navigation
    if (navProp?.next) {
      navigate(navProp.next);
      setNavProp(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
  }, [user]);

  /* ---------- RENDER ---------- */

  if (isLoading || user === null) {
    return <SplashScreen />;
  }

  return element || <Outlet />;
}

export default Onboarding;
