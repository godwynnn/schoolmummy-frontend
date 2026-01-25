import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../contexts/UserContext";
import SplashScreen from "../SplashScreen";
import Landing from "./Landing";

export default function Home() {
  document.title = "Welcome - SchoolMummy";
  const { user } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user == null) return;
    if (user) navigate("/dashboard");
  }, [user]);

  if (user == null) return <SplashScreen />;
  if (!user) return <Landing />;
}
