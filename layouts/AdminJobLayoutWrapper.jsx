import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import {SchoolProfilesContextProvider } from "../contexts/admin/SchoolProfilesContext";
import { CampusesContextProvider } from "../contexts/admin/CampusesContext";
import { ClassesContextProvider } from "../contexts/admin/ClassesContext";
import AdminJobLayout from "./AdminJobLayout";

function AdminLayoutWrapper() {
  return (
    <>
        <SchoolProfilesContextProvider>
            <ClassesContextProvider>
                <CampusesContextProvider>
                    <AdminJobLayout />
                </CampusesContextProvider>
            </ClassesContextProvider>
        </SchoolProfilesContextProvider>
    </>
  );
}

export default AdminLayoutWrapper;
