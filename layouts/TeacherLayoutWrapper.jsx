import "react-toastify/dist/ReactToastify.css";
import { ClassroomContextProvider } from "../contexts/business/school/ClassroomsContext";
import { DashboardContextProvider } from "../contexts/business/school/DashboardContext";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { TeacherClassProfilesContextProvider } from "../contexts/teacher/TeacherClassProfilesContext";
import { TeacherSchoolProfilesContextProvider } from "../contexts/teacher/TeacherSchoolProfilesContext";
import TeacherLayout from "./TeacherLayout";

export function TeacherLayoutWrapper({ rightSidebarComponents }) {
  return (
    <>
      <TeacherSchoolProfilesContextProvider>
        <TeacherClassProfilesContextProvider>

        <DashboardContextProvider>
          <ClassroomContextProvider>
            <InvoicesContextProvider>
              <PlanContextProvider>
                <TeacherLayout rightSidebarComponent={rightSidebarComponents} />
              </PlanContextProvider>
            </InvoicesContextProvider>
          </ClassroomContextProvider>
        </DashboardContextProvider>
        </TeacherClassProfilesContextProvider>
      </TeacherSchoolProfilesContextProvider>
    </>
  );
}
