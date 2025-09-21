import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { StudentsContextProvider } from "../contexts/admin/StudentsContext";
import { CampusesContextProvider } from "../contexts/admin/CampusesContext";
import { TeachersContextProvider } from "../contexts/admin/TeacherSchoolProfilesContext";
import { ClassesContextProvider } from "../contexts/admin/ClassesContext";
import { DashboardContextProvider } from "../contexts/admin/DashboardContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import MainLayout from "./MainLayout";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import { SchoolProfilesContextProvider } from "../contexts/admin/SchoolProfilesContext";

function MainLayoutWrapper() {
  return (
    <>
      <SchoolProfilesContextProvider>
        <StudentsContextProvider>
          <ClassesContextProvider>
            <TeachersContextProvider>
              <TeacherProfilesContextProvider>
                <CampusesContextProvider>
                  <DashboardContextProvider>
                    <InvoicesContextProvider>
                      <PlanContextProvider>
                        <MainLayout />
                      </PlanContextProvider>
                    </InvoicesContextProvider>
                  </DashboardContextProvider>
                </CampusesContextProvider>
              </TeacherProfilesContextProvider>
            </TeachersContextProvider>
          </ClassesContextProvider>
        </StudentsContextProvider>
      </SchoolProfilesContextProvider>
    </>
  );
}

export default MainLayoutWrapper;
