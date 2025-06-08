import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import JobLayout from "./JobLayout";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { TeacherJobApplicationsContextProvider } from "../contexts/teacher/TeacherJobApplicationsContext";

function JobLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <TeacherJobApplicationsContextProvider>
          <TeacherPlanContextProvider>
            <JobLayout />
          </TeacherPlanContextProvider>
        </TeacherJobApplicationsContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default JobLayoutWrapper;
