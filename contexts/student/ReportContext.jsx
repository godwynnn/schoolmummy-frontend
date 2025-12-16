import { createContext, useContext, useEffect, useState } from "react";
import { GET } from "../../utils/request";
import { useUserContext } from "../UserContext";

const reportsContext = createContext();
export const useReportsContext = () => useContext(reportsContext);
export const ReportsContextProvider = ({ children }) => {
  const { user } = useUserContext();
  const [reports, setReports] = useState('');

  const getReports = async () => {
    let response = await GET({ url: "/student/reports" });
    if (response.status == "success") {
      console.log(response.reports)
      setReports(() => response.reports);
    }
  };

  useEffect(() => {
    if (user) {
      getReports();
    }
  }, []);

  return (
    <reportsContext.Provider value={{ reports,setReports }}>
      {children}
    </reportsContext.Provider>
  );
};
