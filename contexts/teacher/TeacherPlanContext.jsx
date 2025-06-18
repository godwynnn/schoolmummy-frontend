import React, { createContext, useContext, useState, useEffect } from "react";
import { GET } from "../../utils/request";

const TeacherPlanContext = createContext();
export const UseTeacherPlanContext = () => useContext(TeacherPlanContext);
export const TeacherPlanContextProvider = ({ children }) => {
  const [plan, setPlan] = useState(null);

  // useEffect(() => {
  //   // if (!plan) {
  //     // const storedPlan = JSON.parse(localStorage.getItem("plan")) || false;
  //     // if (storedPlan) {
  //     //   setPlan(() => storedPlan);
  //     // } else {
  //     GET({ url: "/sms/teacher/plan" })
  //       .then((response) => {
  //         if (response.status == "success") {
  //           if (response.plan) {
  //             setPlan(() => response.plan);
  //             // localStorage.setItem("plan", JSON.stringify(response.plan));
  //           }
  //         } else if (response.error) {
  //           toastMessage("error", response.error);
  //         }
  //       })
  //       .catch((error) => {
  //         toastMessage("error", error);
  //       });
  //     // }
  //   // }
  // }, []);

  return (
    <TeacherPlanContext.Provider value={{ plan, setPlan }}>
      {children}
    </TeacherPlanContext.Provider>
  );
};
