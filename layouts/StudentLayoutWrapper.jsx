import "react-toastify/dist/ReactToastify.css";
import { DashboardContextProvider } from "../contexts/business/schools/DashboardContext";
import { SchoolsContextProvider } from "../contexts/business/schools/schoolsContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { ClassroomContextProvider } from "../contexts/student/ClassroomsContext";
import { ReportsContextProvider } from "../contexts/student/ReportContext";
import StudentLayout from "./StudentLayout";

export function StudentLayoutWrapper({ rightSidebarComponents }) {
  return (
    <>
      <SchoolsContextProvider>
        <ReportsContextProvider>
          <DashboardContextProvider>
            <ClassroomContextProvider>
            <InvoicesContextProvider>
              <PlanContextProvider>
                <StudentLayout rightSidebarComponent={rightSidebarComponents} />
              </PlanContextProvider>
            </InvoicesContextProvider>
            </ClassroomContextProvider>
          </DashboardContextProvider>
        </ReportsContextProvider>
      </SchoolsContextProvider>
    </>
  );
}
