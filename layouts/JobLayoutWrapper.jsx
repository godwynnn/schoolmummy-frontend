import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import JobLayout from "./JobLayout";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { ApplicationsContextProvider } from "../contexts/job/ApplicationsContext";
import { PlanContextProvider } from "../contexts/PlanContext";

function JobLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <PlanContextProvider>
          <ApplicationsContextProvider>
            <TeacherPlanContextProvider>
              <JobLayout />
            </TeacherPlanContextProvider>
          </ApplicationsContextProvider>
        </PlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default JobLayoutWrapper;
