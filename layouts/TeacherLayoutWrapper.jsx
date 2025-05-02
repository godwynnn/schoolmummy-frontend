import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/teacher/SchoolsContext";
import { InvoicesContextProvider } from "../contexts/teacher/InvoicesContext";
import { StudentsContextProvider } from "../contexts/teacher/StudentsContext";
import { CampusesContextProvider } from "../contexts/teacher/CampusesContext";
import { TeacherPlanContextProvider } from "../contexts/teacher/TeacherPlanContext";
import TeacherLayout from "./TeacherLayout";
import { SchoolProfilesContextProvider } from "../contexts/teacher/SchoolProfilesContext";

function TeacherLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <TeacherPlanContextProvider>
          <SchoolProfilesContextProvider>
          <SchoolsContextProvider>
            <StudentsContextProvider> 
              <CampusesContextProvider>
             
                <TeacherLayout></TeacherLayout>
            </CampusesContextProvider>
              </StudentsContextProvider>
          </SchoolsContextProvider>
          </SchoolProfilesContextProvider>
        </TeacherPlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default TeacherLayoutWrapper;
