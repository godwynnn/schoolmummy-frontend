import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/business/school//CampusesContext";
import { ClassesContextProvider } from "../contexts/business/school//ClassesContext";
import { SchoolProfilesContextProvider } from "../contexts/business/school//SchoolProfilesContext";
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
