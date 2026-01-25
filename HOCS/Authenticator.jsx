import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";
import Onboarding from "./Onboarding";

function Authenticator({ element }) {
  const { setIsLoading } = useLoadingContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { isLoading } = useLoadingContext();
  // setIsLoading(() => true);
  const path = window.location.pathname;
  useEffect(() => {
    if (user == null) setIsLoading(() => true);
    else if (!user) {
      setIsLoading(() => false);
      if (!user.is_active) navigate("/auth/verify-email");
      if (path.includes("/auth/login")) navigate("/auth/login");
      else navigate(`/auth/login?next=${path}`);
    } else {
      setIsLoading(() => false);
    }
  }, [user]);
  return user ? (
    <Onboarding />
  ) : (
    <>
      <Spinner
        loading={isLoading}
        // width={headerWidth}
        className={""}
      />
      <SplashScreen />{" "}
    </>
  );
}

export default Authenticator;
