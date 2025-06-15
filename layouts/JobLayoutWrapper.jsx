import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import JobLayout from "./JobLayout";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { ApplicationsContextProvider } from "../contexts/job/ApplicationsContext";

function JobLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <ApplicationsContextProvider>
          <TeacherPlanContextProvider>
            <JobLayout />
          </TeacherPlanContextProvider>
        </ApplicationsContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default JobLayoutWrapper;
