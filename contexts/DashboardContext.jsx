import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const DashboardContext = createContext();
export const useDashboardContext = () => useContext(DashboardContext);
export const DashboardContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [dashboard, setDashboard] = useState("");

  const getDashboard = async () => {
    let response = await GET({ url: user.is_teacher? "/teacher/dashboard": user.is_admin? "/admin/dashboard":''});
    if (response.status == "success") {
      setDashboard(() => response.dashboard);
    }
  };

  
  useEffect(() => {
    if (user) {
      if(user.is_teacher || user.is_admin) getDashboard();
    }
  }, [user]);

  return (
    <DashboardContext.Provider value={{ dashboard,reload:getDashboard, setDashboard }}>
      {children}
    </DashboardContext.Provider>
  );
};
