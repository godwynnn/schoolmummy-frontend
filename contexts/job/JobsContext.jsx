import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useUserContext } from "../UserContext";

const JobsContext = createContext();
export const UseJobsContext = () => useContext(JobsContext);
export const JobsContextProvider = ({ children }) => {
  const [jobs, setJobs] = useState(null);
  const { user } = useUserContext()

  useEffect(() => {
    if(user){
      GET({ url: "/job/user/jobs" })
        .then((response) => {
          if (response.status == "success") {
            if (response.jobs) {   
              setJobs(() => response.jobs);
            }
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
    <JobsContext.Provider value={{ jobs, setJobs }}>
      {children}
    </JobsContext.Provider>
  );
};
