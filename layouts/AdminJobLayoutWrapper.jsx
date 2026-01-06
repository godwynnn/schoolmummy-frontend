import "react-toastify/dist/ReactToastify.css";
import { CampusesContextProvider } from "../contexts/sms/schools/CampusesContext";
import { ClassesContextProvider } from "../contexts/sms/schools/ClassesContext";
import { SchoolsContextProvider } from "../contexts/sms/schools/schoolsContext";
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
