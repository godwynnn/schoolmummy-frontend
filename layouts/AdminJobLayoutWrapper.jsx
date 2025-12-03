import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/business/school/CampusesContext";
import { ClassesContextProvider } from "../contexts/business/school/ClassesContext";
import { SchoolsContextProvider } from "../contexts/business/school/schoolsContext";
import AdminJobLayout from "./AdminJobLayout";

function AdminLayoutWrapper() {
  return (
    <>
        <SchoolsContextProvider>
            <ClassesContextProvider>
                <CampusesContextProvider>
                    <AdminJobLayout />
                </CampusesContextProvider>
            </ClassesContextProvider>
        </SchoolsContextProvider>
    </>
  );
}

export default AdminLayoutWrapper;
