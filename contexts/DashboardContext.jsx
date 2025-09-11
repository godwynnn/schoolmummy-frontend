import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const DashboardContext = createContext();
export const useDashboardContext = () => useContext(DashboardContext);
export const DashboardContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [dashboard, setDashboard] = useState("");

  const getDashboard = async () => {
    GET({
      url: user.is_teacher
        ? "/teacher/dashboard"
        : user.is_admin
        ? "/admin/dashboard"
        : "",
    }).then((response) => {
      if (response.status == "success") {
        setDashboard(() => response.dashboard);
      }
    });
  };


  return (
    <DashboardContext.Provider
      value={{ dashboard, getDashboard, setDashboard }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
