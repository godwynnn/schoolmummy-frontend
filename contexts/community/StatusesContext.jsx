import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { useUserContext } from "../UserContext";

const StatusesContext = createContext();
export const UseStatusesContext = () => useContext(StatusesContext);
export const StatusesContextProvider = ({ children }) => {
  const [statuses, setStatuses] = useState(null);
  const { user } = useUserContext();

  useEffect(() => {
    if (user) {
      GET({ url: "/community/user-all-status" })
        .then((response) => {
          if (response.status == "success") {
            if (response.statuses) {
              setStatuses(() => response.statuses);
            }
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    } else {
      GET({ url: "/community/all-status" })
        .then((response) => {
          if (response.status == "success") {
            if (response.statuses) {
              setStatuses(() => response.statuses);
            }
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    }
  }, [user]);

  return (
    <StatusesContext.Provider value={{ statuses, setStatuses }}>
      {children}
    </StatusesContext.Provider>
  );
};
