import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";

const AdminPlanContext = createContext();
export const UseAdminPlanContext = () => useContext(AdminPlanContext);
export const AdminPlanContextProvider = ({ children }) => {
  const [plan, setPlan] = useState(false);

  useEffect(() => {
    // if (!plan) {
      // const storedPlan = JSON.parse(localStorage.getItem("plan")) || false;
      // if (storedPlan) {
      //   setPlan(() => storedPlan);
      // } else {
      GET({ url: "/admin/plan" })
        .then((response) => {
          if (response.status == "success") {
            if (response.plan) {
              setPlan(() => response.plan);
              // localStorage.setItem("plan", JSON.stringify(response.plan));
            }
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
      // }
    // }
  }, []);

  return (
    <AdminPlanContext.Provider value={{ plan, setPlan }}>
      {children}
    </AdminPlanContext.Provider>
  );
};
