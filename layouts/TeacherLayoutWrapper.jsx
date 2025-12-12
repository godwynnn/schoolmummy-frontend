import "react-toastify/dist/ReactToastify.css";
import { ClassroomContextProvider } from "../contexts/business/school/ClassroomsContext";
import { DashboardContextProvider } from "../contexts/business/school/DashboardContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { TeacherSchoolProfilesContextProvider } from "../contexts/teacher/TeacherSchoolProfilesContext";
import TeacherLayout from "./TeacherLayout";

export function TeacherLayoutWrapper({ rightSidebarComponents }) {
  return (
    <>
      <TeacherSchoolProfilesContextProvider>
        <DashboardContextProvider>
          <ClassroomContextProvider>
            <InvoicesContextProvider>
              <PlanContextProvider>
                <TeacherLayout rightSidebarComponent={rightSidebarComponents} />
              </PlanContextProvider>
            </InvoicesContextProvider>
          </ClassroomContextProvider>
        </DashboardContextProvider>
      </TeacherSchoolProfilesContextProvider>
    </>
  );
}
