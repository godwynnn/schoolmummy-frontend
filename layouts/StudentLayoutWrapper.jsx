import "react-toastify/dist/ReactToastify.css";
import { ClassroomContextProvider } from "../contexts/business/school/ClassroomsContext";
import { DashboardContextProvider } from "../contexts/business/school/DashboardContext";
import { SchoolsContextProvider } from "../contexts/business/school/schoolsContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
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
