import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useUserContext } from "../UserContext";

const ApplicationsContext = createContext();
export const UseApplicationsContext = () => useContext(ApplicationsContext);
export const ApplicationsContextProvider = ({ children }) => {
  const [applications, setApplications] = useState(null);
  const [jobs, setJobs] = useState(null);
  const { user } = useUserContext();

  useEffect(() => {
    if (user) {
      GET({ url: "/job/applications" })
        .then((response) => {
          if (response.status == "success") {
            setApplications(() => response.applications);
            setJobs(() => response.jobs);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
      // }
    }
  }, [user]);

  return (
    <ApplicationsContext.Provider
      value={{ applications, jobs, setJobs, setApplications }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
};
