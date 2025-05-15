import React, { useEffect } from "react";
import { useUserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";

function Authenticator({ Element }) {
  const { isLoading, setIsLoading } = useLoadingContext();

  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    setIsLoading(() => true);
    if (!user) {
      navigate("/auth/login");
      setIsLoading(() => false);
    }
    setIsLoading(() => false);
  }, []);
  return Element;
}

export default Authenticator;
