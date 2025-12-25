import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/business/schools/CampusesContext";
import { ClassesContextProvider } from "../contexts/business/schools/ClassesContext";
import { SchoolsContextProvider } from "../contexts/business/schools/schoolsContext";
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
