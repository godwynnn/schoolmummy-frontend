import "react-toastify/dist/ReactToastify.css";
import { InvoicesContextProvider } from "../contexts/InvoicesContext";
import { PlanContextProvider } from "../contexts/PlanContext";
import { CampusesContextProvider } from "../contexts/business/school/CampusesContext";
import { ClassesContextProvider } from "../contexts/business/school/ClassesContext";
import { DashboardContextProvider } from "../contexts/business/school/DashboardContext";
import { TeachersContextProvider } from "../contexts/business/school/TeacherSchoolProfilesContext";
import { SchoolsContextProvider } from "../contexts/business/school/schoolsContext";
import { TeacherProfilesContextProvider } from "../contexts/teacher/TeacherProfiles";
import CBTLayout from "./CBTLayout";


function CBTWrapper() {
  return (
    <>
      <SchoolsContextProvider>
          <ClassesContextProvider>
            <TeachersContextProvider>
              <TeacherProfilesContextProvider>
                <CampusesContextProvider>
                  <DashboardContextProvider>
                    <InvoicesContextProvider>
                      <PlanContextProvider>
                        <CBTLayout />
                      </PlanContextProvider>
                    </InvoicesContextProvider>
                  </DashboardContextProvider>
                </CampusesContextProvider>
              </TeacherProfilesContextProvider>
            </TeachersContextProvider>
          </ClassesContextProvider>
      </SchoolsContextProvider>
    </>
  );
}

export default CBTWrapper;
