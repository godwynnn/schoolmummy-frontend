import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import JobLayout from "./JobLayout";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";

function JobLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <TeacherPlanContextProvider>
            <JobLayout />
        </TeacherPlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default JobLayoutWrapper;
