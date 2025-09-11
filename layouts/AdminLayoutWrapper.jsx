import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/admin/SchoolsContext";
import AdminLayout from "./AdminLayout";
import { StudentsContextProvider } from "../contexts/admin/StudentsContext";
import { CampusesContextProvider } from "../contexts/admin/CampusesContext";
import { TeachersContextProvider } from "../contexts/admin/TeacherSchoolProfilesContext";
import { ClassesContextProvider } from "../contexts/admin/ClassesContext";
import { DashboardContextProvider } from "../contexts/admin/DashboardContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";

function AdminLayoutWrapper() {
  return (
    <>
        <SchoolsContextProvider>
          <StudentsContextProvider>
            <ClassesContextProvider>
              <TeachersContextProvider>
                <CampusesContextProvider>
                  <DashboardContextProvider>
                    <InvoicesContextProvider>
                    <PlanContextProvider>
                    <AdminLayout></AdminLayout>
                    </PlanContextProvider>
                    </InvoicesContextProvider>
                  </DashboardContextProvider>
                </CampusesContextProvider>
              </TeachersContextProvider>
            </ClassesContextProvider>
          </StudentsContextProvider>
        </SchoolsContextProvider>
    </>
  );
}

export default AdminLayoutWrapper;
