import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/admin/SchoolsContext";
import AdminLayout from "./AdminLayout";
import { InvoicesContextProvider } from "../contexts/admin/InvoicesContext";
import { StudentsContextProvider } from "../contexts/admin/StudentsContext";
import { CampusesContextProvider } from "../contexts/admin/CampusesContext";
import { AdminPlanContextProvider } from "../contexts/admin/AdminPlanContext";
import { TeachersContextProvider } from "../contexts/admin/TeachersContext";
import { ClassesContextProvider } from "../contexts/admin/ClassesContext";
import { DashboardContextProvider } from "../contexts/admin/DashboardContext";

function AdminLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <AdminPlanContextProvider>
          <SchoolsContextProvider>
            <StudentsContextProvider>
              <ClassesContextProvider>
                <TeachersContextProvider>
                  <CampusesContextProvider>
                    <DashboardContextProvider>
                        <AdminLayout></AdminLayout>
                    </DashboardContextProvider>
                  </CampusesContextProvider>
                </TeachersContextProvider>
              </ClassesContextProvider>
            </StudentsContextProvider>
          </SchoolsContextProvider>
        </AdminPlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default AdminLayoutWrapper;
