import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { SchoolsContextProvider } from "../contexts/admin/SchoolsContext";
import { PlanContextProvider } from "../contexts/admin/PlanContext";
import AdminLayout from "./AdminLayout";
import { InvoicesContextProvider } from "../contexts/admin/InvoicesContext";
import { StudentsContextProvider } from "../contexts/admin/StudentsContext";
import { CampusesContextProvider } from "../contexts/admin/CampusesContext";

function AdminLayoutWrapper() {
  return (
    <>
      <InvoicesContextProvider>
        <PlanContextProvider>
          <SchoolsContextProvider>
            <StudentsContextProvider> 
              <CampusesContextProvider>
             
                <AdminLayout></AdminLayout>
            </CampusesContextProvider>
              </StudentsContextProvider>
          </SchoolsContextProvider>
        </PlanContextProvider>
      </InvoicesContextProvider>
    </>
  );
}

export default AdminLayoutWrapper;
