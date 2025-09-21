import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { InvoicesContextProvider } from "../contexts/teacher/InvoicesContext";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import TeacherJobLayout from "./TeacherJobLayout";

function TeacherJobLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <TeacherPlanContextProvider>
          <TeacherProfilesContextProvider>
            <TeacherJobLayout />
          </TeacherProfilesContextProvider>
        </TeacherPlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default TeacherJobLayoutWrapper;
