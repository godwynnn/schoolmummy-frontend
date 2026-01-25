import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext";
import SplashScreen from "../SplashScreen";

export default function Home() {
  document.title = "Welcome - SchoolMummy";
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user == null) return;
    else if (user) navigate("/dashboard");
    else navigate("/home");
  }, [user]);

  if (user == null) return <SplashScreen />;
}
