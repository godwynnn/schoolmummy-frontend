import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const DashboardContext = createContext();
export const useDashboardContext = () => useContext(DashboardContext);
export const DashboardContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [dashboard, setDashboard] = useState("");

  const getDashboard = async () => {
    GET({ url: "/academy/dashboard" }).then((response) => {
      if (response.status == "success") {
        setDashboard(() => response.dashboard);
      }
    });
  };

  useEffect(() => {
    if (user) {
      getDashboard();
    }
  }, [user]);

  return (
    <DashboardContext.Provider
      value={{ dashboard, reload: getDashboard, setDashboard }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
