import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/school/CampusesContext";
import { ClassesContextProvider } from "../contexts/school/ClassesContext";
import { SchoolProfilesContextProvider } from "../contexts/school/SchoolProfilesContext";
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
