import React, { useEffect } from "react";
import { UseUserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { useLoadingContext } from "../contexts/LoadingContext";

function Authenticator({ Element }) {
  const { isLoading, setIsLoading } = useLoadingContext();

  const { user } = UseUserContext();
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
