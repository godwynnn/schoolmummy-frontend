import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useLoadingContext } from "../contexts/LoadingContext";
import { useUserContext } from "../contexts/UserContext";
import SplashScreen from "../pages/SplashScreen";
import Onboarding from "./Onboarding";

function Authenticator({ element }) {
  const navigate = useNavigate();

  const { isLoading, setIsLoading } = useLoadingContext();
  const { user } = useUserContext();


  useEffect(() => {
    // Still resolving user (initial load)
    if (user === null) {
      setIsLoading(true);
      return;
    }

    // User not authenticated
    if (!user) {
      setIsLoading(false);
      navigate("/auth/login");
      return;
    }

    // User exists but not verified
    if (!user.is_active) {
      setIsLoading(false);
      navigate("/auth/verify-email");
      return;
    }
    setIsLoading(false);
  }, [user]);

  /* ---------- RENDER ---------- */

  if (isLoading || user === null) {
    return (
      <>
        <Spinner loading />
        <SplashScreen />
      </>
    );
  }

  return <Onboarding element={element} />;
}

export default Authenticator;
