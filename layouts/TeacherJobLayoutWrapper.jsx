import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/teacher/SchoolsContext";
import { InvoicesContextProvider } from "../contexts/teacher/InvoicesContext";
import { StudentsContextProvider } from "../contexts/teacher/StudentsContext";
import { CampusesContextProvider } from "../contexts/teacher/CampusesContext";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import TeacherLayout from "./TeacherLayout";
import { SchoolProfilesContextProvider } from "../contexts/teacher/SchoolProfilesContext";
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
