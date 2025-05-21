import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../utils/request";
import { useUserContext } from "./UserContext";

const PlanContext = createContext();
export const usePlanContext = () => useContext(PlanContext);
export const PlanContextProvider = ({ children }) => {
  const [plan, setPlan] = useState(
    JSON.parse(localStorage.getItem("plan")) || false
  );
  const { user } = useUserContext();
  const getPlan = () => {
    GET({ url: "/account/plan" })
      .then((response) => {
        if (response.status == "success") {
          if (response.plan) {
            setPlan(() => response.plan);
            localStorage.setItem("plan", JSON.stringify(response.plan));
          }
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);
      });
  };

  useEffect(() => {
    if (user) {
      getPlan();
    }
  }, [user]);

  return (
    <PlanContext.Provider value={{ plan, setPlan }}>
      {children}
    </PlanContext.Provider>
  );
};
