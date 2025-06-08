import React, { useEffect } from "react";
import { useUserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";
import SplashScreen from "../pages/SplashScreen";
import Spinner from "../components/Spinner";

function Authenticator({ element }) {
  const { setIsLoading } = useLoadingContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { isLoading } = useLoadingContext();
  // setIsLoading(() => true);
  const path = window.location.pathname
  useEffect(() => {
    if (user == null) setIsLoading(() => true);
    else if (!user) {
      setIsLoading(() => false);
      if (path.includes('/auth/login'))  navigate('/auth/login');
      else navigate(`/auth/login?next=${path}`);
    } else {
      setIsLoading(() => false);
    }
  }, [user]);
  return user ? (
    element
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
